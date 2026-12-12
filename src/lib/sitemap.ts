import type { MetadataRoute } from 'next';
import { config } from '@/config';
import { feelingPages } from '@/lib/feelingPages';
import { guides } from '@/lib/guidePages';
import { BLOG_PATH, stories, storyPath } from '@/lib/blog';
import { DEVOTIONALS, devotionalPath } from '@/lib/devotions';
import { hreflang } from '@/lib/hreflang';
import { INTL_LANGS, isIntlPage, withLocale, type Lang } from '@/lib/i18n';
import { intlFeelingPages, intlGuides, intlStories } from '@/lib/intl';
import { englishPathOf } from '@/lib/intlRoutes';
import { isTwinReady, TAGLISH_TWINS } from '@/lib/taglishTwins';

// When each page last changed in a way a reader would notice. Bump a date
// when you change that page's content, so Google knows to look again.
//
// Left out on purpose: /get-started and /check-in (app steps with little to
// read) and /privacy and /guidelines (house rules), in every language. They
// stay open to Google through the site's own links; leaving them out keeps
// the sitemap to pages that answer a search.
const UPDATED: Record<string, string> = {
  '': '2026-10-30',
  '/action-plan': '2026-10-30',
  '/prayers': '2026-10-18',
  '/hope-ai': '2026-10-18',
  '/hopecasts': '2026-10-18',
  '/daily-hope': '2026-10-18',
  '/give-hope': '2026-10-18',
  '/our-approach': '2026-10-18',
  '/laro-muna': '2026-10-17',
  '/fliptalk': '2026-11-29',
  '/devotions': '2026-11-30',
  '/tools': '2026-10-30',
  '/help': '2026-10-30',
  '/safety-plan': '2026-12-11',
  [BLOG_PATH]: '2026-10-23',
  '/be-carrier': '2026-10-18',
};
const FEELING_PAGES_UPDATED = '2026-10-30';
const GUIDES_UPDATED = '2026-10-30';
// The devotionals, in English only. Their single days stay out: each is
// one dated reading for someone already following the series, so they are
// noindex too (devotions/[plan]/[day]/page.tsx).
const DEVOTIONS_UPDATED = '2026-11-30';
// The French, German, Spanish and Korean pages went up together.
const INTL_UPDATED = '2026-10-30';

/** A sitemap entry and the language of its page, for the sitemap per language. */
export type SitemapEntry = MetadataRoute.Sitemap[number] & { lang: Lang };

/**
 * Every page that answers a search, in every language, each naming its
 * other languages (hreflang). /sitemap.xml lists one sitemap per language
 * (src/app/sitemap.xml and src/app/sitemap/[file]).
 */
export function sitemapEntries(): SitemapEntry[] {
  const url = (path: string) => `${config.BASE_URL}${path}`;
  // Each page names itself in every language it exists in (hreflang).
  const entry = (
    lang: Lang,
    path: string,
    lastModified: string,
    english = path
  ): SitemapEntry => ({
    lang,
    url: url(path),
    lastModified,
    alternates: {
      languages: Object.fromEntries(
        Object.entries(hreflang(english)).map(([other, otherPath]) => [
          other,
          url(otherPath),
        ])
      ),
    },
  });

  const pages = Object.entries(UPDATED).map(([path, date]) =>
    entry('en', path || '/', date)
  );
  // The Taglish addresses, each listed once the team has written its
  // search lines (see taglishTwins.ts).
  const twinPages = Object.values(TAGLISH_TWINS)
    .filter(isTwinReady)
    .map((twin) => entry('tl', twin.tl, UPDATED[twin.en], twin.en));
  const intlCore = Object.entries(UPDATED)
    .map(([path]) => path || '/')
    .filter((path) => path === '/' || isIntlPage(path))
    .flatMap((path) =>
      INTL_LANGS.map((lang) =>
        entry(lang, withLocale(lang, path), INTL_UPDATED, path)
      )
    );
  const feelings = feelingPages.map((page) =>
    entry(
      page.lang,
      `/${page.slug}`,
      FEELING_PAGES_UPDATED,
      englishPathOf(`/${page.slug}`)
    )
  );
  // A guide written only in Taglish has no other versions to name.
  const guidePages = guides.map((guide) =>
    guide.lang === 'tl' && !guide.pair
      ? {
          lang: guide.lang,
          url: url(`/${guide.slug}`),
          lastModified: GUIDES_UPDATED,
        }
      : entry(
          guide.lang,
          `/${guide.slug}`,
          GUIDES_UPDATED,
          englishPathOf(`/${guide.slug}`)
        )
  );
  const intlPages = [...intlFeelingPages, ...intlGuides].map((page) =>
    entry(
      page.lang,
      withLocale(page.lang as (typeof INTL_LANGS)[number], `/${page.slug}`),
      INTL_UPDATED,
      `/${page.pair}`
    )
  );
  const storyPages = [...stories, ...intlStories].map((story) =>
    entry(
      story.lang,
      storyPath(story),
      story.published,
      englishPathOf(storyPath(story))
    )
  );
  const devotionPages = [
    ...DEVOTIONALS.map((devotional) => devotionalPath(devotional.slug)),
  ].map(
    (path): SitemapEntry => ({
      lang: 'en',
      url: url(path),
      lastModified: DEVOTIONS_UPDATED,
    })
  );
  return [
    ...pages,
    ...twinPages,
    ...intlCore,
    ...feelings,
    ...guidePages,
    ...intlPages,
    ...storyPages,
    ...devotionPages,
  ];
}
