import type { SitemapEntry } from './sitemap';

/** The sitemap's languages, each with its own file at /sitemap/<lang>.xml. */
export const SITEMAP_LANGS = ['en', 'tl', 'fr', 'de', 'es', 'ko'] as const;

const escapeXml = (text: string) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const dateOf = (value: SitemapEntry['lastModified']) =>
  value instanceof Date ? value.toISOString() : value;

/** A <urlset>, with each page's other languages as xhtml:link. */
export function urlsetXml(entries: SitemapEntry[]) {
  const urls = entries.map((entry) => {
    const alternates = Object.entries(entry.alternates?.languages ?? {})
      .map(
        ([lang, href]) =>
          `<xhtml:link rel="alternate" hreflang="${escapeXml(lang)}" href="${escapeXml(String(href))}" />`
      )
      .join('\n');
    const lastmod = entry.lastModified
      ? `<lastmod>${escapeXml(String(dateOf(entry.lastModified)))}</lastmod>`
      : '';
    return [
      '<url>',
      `<loc>${escapeXml(entry.url)}</loc>`,
      alternates,
      lastmod,
      '</url>',
    ]
      .filter(Boolean)
      .join('\n');
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
}

/** A <sitemapindex> naming each language's sitemap. */
export function indexXml(sitemaps: { url: string; lastModified?: string }[]) {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemaps.map((sitemap) =>
      [
        '<sitemap>',
        `<loc>${escapeXml(sitemap.url)}</loc>`,
        sitemap.lastModified
          ? `<lastmod>${escapeXml(sitemap.lastModified)}</lastmod>`
          : '',
        '</sitemap>',
      ]
        .filter(Boolean)
        .join('\n')
    ),
    '</sitemapindex>',
    '',
  ].join('\n');
}

export const XML_HEADERS = {
  'Content-Type': 'application/xml; charset=utf-8',
  'Cache-Control': 'public, max-age=3600',
};
