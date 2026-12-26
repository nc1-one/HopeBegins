import { BRAND_LINE, brandName } from './brand';
import { DEVOTIONS_PATH } from './devotions/paths';
import { FOUNDERS_PATH, GENESIS_NAME, HOPE_NAME, LEGAL_NAME } from './founders';
import { isIntlLang, LANG_INFO, LANGS, type Lang } from './i18n';
/**
 * What Google reads about HopeBegins beyond the words on the page: who runs
 * the site, what it is called, and what each page is. Only true facts go
 * here; a "reviewedBy" or "lastReviewed" is added to a page only once the
 * review has really happened.
 */

const SITE = 'https://hopebegins.today';
const ORG_ID = `${SITE}/#organization`;
const SITE_ID = `${SITE}/#website`;
const GENESIS_ID = `${SITE}/our-approach#genesis-alegata`;
const HOPE_ID = `${SITE}/our-approach#hope-alegata`;

/** Hope, as a page names its reviewer: whole, so the page stands alone. */
const hopePerson = {
  '@type': 'Person',
  '@id': HOPE_ID,
  name: HOPE_NAME,
  url: `${SITE}${FOUNDERS_PATH}`,
  jobTitle: 'Co-founder',
  hasCredential: [
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'license',
      name: 'Registered Psychometrician (RPm)',
      recognizedBy: {
        '@type': 'GovernmentOrganization',
        name: 'Professional Regulation Commission (Philippines)',
      },
    },
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'certification',
      name: 'Certified CBT coach',
    },
  ],
  worksFor: { '@id': ORG_ID },
};

const DESCRIPTION =
  'Free mental health support for anyone who feels anxious, low or alone: calming tools, a personal plan, someone to talk to, and the free helplines where they live. Started in the Philippines; now in English, Taglish, French, German, Spanish and Korean.';

export const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: 'HopeBegins',
      alternateName: 'Hope Begins',
      legalName: LEGAL_NAME,
      founder: [{ '@id': GENESIS_ID }, { '@id': HOPE_ID }],
      url: SITE,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE}/icons/icon-512.png`,
        width: 512,
        height: 512,
      },
      description: DESCRIPTION,
      slogan: BRAND_LINE.en,
      email: 'connect@hopebegins.today',
      // Where it started, and the countries its languages are written for.
      areaServed: [
        'Philippines',
        'France',
        'Belgium',
        'Switzerland',
        'Canada',
        'Germany',
        'Austria',
        'Mexico',
        'Colombia',
        'Argentina',
        'Chile',
        'Peru',
        'South Korea',
      ].map((name) => ({ '@type': 'Country', name })),
      knowsLanguage: ['en', 'tl', 'fr', 'de', 'es', 'ko'],
      sameAs: [
        'https://www.facebook.com/hopebeginstoday',
        'https://www.instagram.com/hopebeginstoday',
        'https://www.linkedin.com/company/hopebeginstoday/',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': SITE_ID,
      name: 'HopeBegins',
      // The short name stays the name, as Google shows it above results;
      // the full one, and how people may type it, tie to this site too.
      alternateName: [brandName(), 'Hope Begins', 'hopebegins.today'],
      url: SITE,
      description: DESCRIPTION,
      inLanguage: LANGS.map((lang) => LANG_INFO[lang].htmlLang),
      publisher: { '@id': ORG_ID },
    },
    {
      '@type': 'Person',
      '@id': GENESIS_ID,
      name: GENESIS_NAME,
      url: `${SITE}${FOUNDERS_PATH}`,
      jobTitle: 'Co-founder',
      worksFor: { '@id': ORG_ID },
    },
    hopePerson,
  ],
};

/** A page above this one in the trail: its short name and address. */
export interface Crumb {
  name: string;
  path: string;
}

/** Home › the pages in `trail` › this page, as search results show it. */
/** The home page in a language: /fr for French, the site's own for the rest. */
const homeOf = (lang?: Lang) => (isIntlLang(lang) ? `${SITE}/${lang}` : SITE);

const breadcrumbList = (
  url: string,
  trail: Crumb[],
  crumb: string,
  /** The home page the trail starts from: /fr for a French page. */
  home = SITE
) => ({
  '@type': 'BreadcrumbList',
  '@id': `${url}#breadcrumb`,
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'HopeBegins', item: home },
    ...trail.map((above, index) => ({
      '@type': 'ListItem',
      position: index + 2,
      name: above.name,
      item: `${SITE}${above.path}`,
    })),
    {
      '@type': 'ListItem',
      position: trail.length + 2,
      name: crumb,
      item: url,
    },
  ],
});

/** One page of the site, with the trail back to the home page. */
export function webPageJsonLd({
  path,
  name,
  description,
  lang,
  image,
  crumb,
  trail = [],
  faq,
  reviewed = false,
  translationOf,
  about = false,
}: {
  path: string;
  name: string;
  description: string;
  lang: Lang;
  image?: string;
  /** The page's short name in the trail: Home › crumb. */
  crumb: string;
  /** Pages between the home page and this one: Home › trail › crumb. */
  trail?: Crumb[];
  /** Questions the page answers in full, word for word. */
  faq?: { q: string; a: string }[];
  /** Hope really reviewed this page, and the page says so. */
  reviewed?: boolean;
  /**
   * The English page this one was written from, for the French, German,
   * Spanish and Korean pages: it is the one Hope reviewed.
   */
  translationOf?: string;
  /** The page about HopeBegins and the people who run it. */
  about?: boolean;
}) {
  const url = `${SITE}${path}`;
  const home = homeOf(lang);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': about ? 'AboutPage' : 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: LANG_INFO[lang].htmlLang,
        isPartOf: { '@id': SITE_ID },
        ...(about && {
          about: { '@id': ORG_ID },
          mainEntity: { '@id': ORG_ID },
        }),
        ...(translationOf && {
          translationOfWork: { '@id': `${SITE}${translationOf}#webpage` },
        }),
        ...(reviewed && { reviewedBy: hopePerson }),
        ...(image && {
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: `${SITE}${image}`,
            width: 1200,
            height: 630,
          },
        }),
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      breadcrumbList(url, trail, crumb, home),
      ...(faq?.length
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${url}#faq`,
              mainEntity: faq.map((item) => ({
                '@type': 'Question',
                name: item.q,
                acceptedAnswer: { '@type': 'Answer', text: item.a },
              })),
            },
          ]
        : []),
    ],
  };
}

// The blog has a list page in each language; each is its own Blog.
const blogId = (path: string) => `${SITE}${path}#blog`;

const faqPage = (url: string, faq: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  mainEntity: faq.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
});

/** The blog and the stories it lists. */
export function blogJsonLd({
  path,
  name,
  description,
  image,
  posts,
  lang,
}: {
  path: string;
  name: string;
  description: string;
  image: string;
  posts: { path: string; title: string }[];
  /** Set when the list is in one language only. */
  lang?: Lang;
}) {
  const url = `${SITE}${path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': blogId(path),
        url,
        name,
        description,
        inLanguage: lang
          ? LANG_INFO[lang].htmlLang
          : [LANG_INFO.en.htmlLang, LANG_INFO.tl.htmlLang],
        isPartOf: { '@id': SITE_ID },
        publisher: { '@id': ORG_ID },
        image: { '@type': 'ImageObject', url: `${SITE}${image}` },
        blogPost: posts.map((post) => ({
          '@type': 'BlogPosting',
          '@id': `${SITE}${post.path}#article`,
          url: `${SITE}${post.path}`,
          headline: post.title,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'HopeBegins',
            item: homeOf(lang),
          },
          { '@type': 'ListItem', position: 2, name, item: url },
        ],
      },
    ],
  };
}

/** One blog story, its place in the blog, and its questions. */
export function storyJsonLd({
  path,
  blogPath,
  blogName,
  headline,
  description,
  lang,
  image,
  published,
  keywords,
  section,
  wordCount,
  faq,
}: {
  path: string;
  blogPath: string;
  blogName: string;
  headline: string;
  description: string;
  lang: Lang;
  image: { url: string; width: number; height: number };
  /** yyyy-MM-dd */
  published: string;
  keywords: string[];
  section: string;
  wordCount: number;
  faq: { q: string; a: string }[];
}) {
  const url = `${SITE}${path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        url,
        mainEntityOfPage: url,
        headline,
        description,
        inLanguage: LANG_INFO[lang].htmlLang,
        image: {
          '@type': 'ImageObject',
          url: `${SITE}${image.url}`,
          width: image.width,
          height: image.height,
        },
        datePublished: published,
        dateModified: published,
        // Each story is a composite of several people's experiences, written
        // by HopeBegins, as its byline says.
        author: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
        isPartOf: { '@id': blogId(blogPath) },
        articleSection: section,
        keywords: keywords.join(', '),
        wordCount,
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'HopeBegins',
            item: homeOf(lang),
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: blogName,
            item: `${SITE}${blogPath}`,
          },
          { '@type': 'ListItem', position: 3, name: headline, item: url },
        ],
      },
      ...(faq.length ? [faqPage(url, faq)] : []),
    ],
  };
}

/**
 * One day of a devotional: an article HopeBegins wrote, the given day of a
 * series, under Devotions › the series in the trail.
 */
export function devotionDayJsonLd({
  path,
  headline,
  description,
  image,
  published,
  day,
  series,
  crumb,
  lang = 'en',
  devotions = { name: 'Devotions', path: DEVOTIONS_PATH },
}: {
  path: string;
  headline: string;
  description: string;
  image: string;
  /** yyyy-MM-dd */
  published: string;
  day: number;
  /** The devotional the day belongs to. */
  series: Crumb;
  /** The day's short name in the trail. */
  crumb: string;
  lang?: Lang;
  /** The devotions page in the day's language, for the trail. */
  devotions?: Crumb;
}) {
  const url = `${SITE}${path}`;
  const seriesUrl = `${SITE}${series.path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        url,
        mainEntityOfPage: url,
        headline,
        description,
        inLanguage: LANG_INFO[lang].htmlLang,
        image: {
          '@type': 'ImageObject',
          url: `${SITE}${image}`,
          width: 1200,
          height: 630,
        },
        datePublished: published,
        dateModified: published,
        // As the page says: the thoughts, questions and prayers are ours.
        author: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
        isPartOf: {
          '@type': 'CreativeWorkSeries',
          '@id': `${seriesUrl}#series`,
          name: series.name,
          url: seriesUrl,
        },
        position: day,
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      breadcrumbList(url, [devotions, series], crumb, homeOf(lang)),
    ],
  };
}

/** Writes structured data into the page, safely escaped. */
export const jsonLdHtml = (data: object) => ({
  __html: JSON.stringify(data).replace(/</g, '\\u003c'),
});
