import type { MetadataRoute } from 'next';
import { config } from '@/config';
import { feelingPages } from '@/lib/feelingPages';
import { guides } from '@/lib/guidePages';
import { BLOG_PATH, stories, storyPath } from '@/lib/blog';
import { DEVOTIONALS, DEVOTIONS_PATH, devotionalPath } from '@/lib/devotions';
import { hreflang } from '@/lib/hreflang';
import { FREEDOM_PATH, freedomPathOf } from '@/lib/freedom/meta';
import { FREEDOM_SLUGS } from '@/lib/freedom/types';
import { INTL_LANGS, isIntlPage, withLocale, type Lang } from '@/lib/i18n';
import { intlFeelingPages, intlGuides, intlStories } from '@/lib/intl';
import { englishPathOf } from '@/lib/intlRoutes';
import { isTwinReady, TAGLISH_TWINS } from '@/lib/taglishTwins';

// When each page last changed in a way a reader would notice. Bump a date
// when you change that page's content, so Google knows to look again.
//
// Left out on purpose: /2027 and /hopeful2027 (only for the New Year ads, and noindex),
// /get-started and /check-in (app steps with little to read) and /privacy
// and /guidelines (house rules), in every language. The rest stay open to
// Google through the site's own links; leaving them out keeps the sitemap
// to pages that answer a search.
const FREEDOM_UPDATED = '2026-12-16';
const UPDATED: Record<string, string> = {
  '': '2026-12-15',
  '/action-plan': '2026-12-11',
  '/prayers': '2026-12-11',
  '/hope-ai': '2026-10-18',
  '/hopecasts': '2026-12-26',
  '/daily-hope': '2026-10-18',
  '/give-hope': '2026-12-15',
  '/our-approach': '2026-12-15',
  '/laro-muna': '2026-10-17',
  '/fliptalk': '2026-11-29',
  '/devotions': '2026-11-30',
  // Freedom, the 21-day paths, in English (Taglish on the same address).
  // French, German, Spanish and Korean follow under /xx (intlCore below).
  [FREEDOM_PATH]: FREEDOM_UPDATED,
  ...Object.fromEntries(
    FREEDOM_SLUGS.map((slug) => [freedomPathOf(slug), FREEDOM_UPDATED])
  ),
  '/tools': '2026-12-12',
  '/help': '2026-10-30',
  '/safety-plan': '2026-12-11',
  [BLOG_PATH]: '2026-12-15',
  '/be-carrier': '2026-10-18',
};
const FEELING_PAGES_UPDATED = '2026-12-15';
const GUIDES_UPDATED = '2026-12-12';
// The devotionals. Their single days stay out: each is one dated reading
// for someone already following the series, so they are noindex too
// (devotions/DevotionViews.tsx). French, German, Spanish and Korean came
// later.
const DEVOTIONS_UPDATED = '2026-11-30';
const INTL_DEVOTIONS_UPDATED = '2026-12-16';
// The French, German, Spanish and Korean pages went up together. A core
// page in those languages shares its layout with the English one, so it
// takes whichever date is later; their feeling pages and guides last
// changed with the English ones.
const INTL_UPDATED = '2026-10-30';
const INTL_PAGES_UPDATED = '2026-12-15';
// Pages with little to read in French, German, Spanish or Korean yet (the
// podcast is in English and Filipino, and the others are mostly a button),
// kept out of those sitemaps so search engines spend their time on the
// pages that answer a search. They stay open through the site's links.
const INTL_THIN = new Set([
  '/hopecasts',
  '/hope-ai',
  '/laro-muna',
  '/daily-hope',
]);
const later = (a: string, b: string) => (a > b ? a : b);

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
    .map(([path, date]) => [path || '/', date] as const)
    .filter(
      ([path]) =>
        (path === '/' ||
          isIntlPage(path) ||
          path.startsWith(`${FREEDOM_PATH}/`)) &&
        !INTL_THIN.has(path)
    )
    .flatMap(([path, date]) =>
      INTL_LANGS.map((lang) =>
        entry(
          lang,
          withLocale(lang, path),
          path === DEVOTIONS_PATH
            ? INTL_DEVOTIONS_UPDATED
            : later(INTL_UPDATED, date),
          path
        )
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
      INTL_PAGES_UPDATED,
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
  const devotionPages = DEVOTIONALS.map((devotional) =>
    devotionalPath(devotional.slug)
  ).flatMap((path) => [
    entry('en', path, DEVOTIONS_UPDATED),
    ...INTL_LANGS.map((lang) =>
      entry(lang, withLocale(lang, path), INTL_DEVOTIONS_UPDATED, path)
    ),
  ]);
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
