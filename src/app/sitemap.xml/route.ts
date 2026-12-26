import { config } from '@/config';
import { HIDDEN_FROM_GOOGLE } from '@/lib/i18n';
import { sitemapEntries } from '@/lib/sitemap';
import { indexXml, SITEMAP_LANGS, XML_HEADERS } from '@/lib/sitemapXml';

/**
 * /sitemap.xml: one sitemap per language, so Search Console reports each
 * language's pages on its own. The address stays the one Google and
 * robots.txt already know. Languages kept out of Google aren't listed; their
 * own files, like /sitemap/fr.xml, stay up for other search engines.
 */
export const dynamic = 'force-static';

export function GET() {
  const entries = sitemapEntries();
  const sitemaps = SITEMAP_LANGS.filter(
    (lang) => !HIDDEN_FROM_GOOGLE.includes(lang)
  ).map((lang) => {
    const dates = entries
      .filter((entry) => entry.lang === lang)
      .map((entry) => String(entry.lastModified ?? ''))
      .sort();
    return {
      url: `${config.BASE_URL}/sitemap/${lang}.xml`,
      lastModified: dates.at(-1) || undefined,
    };
  });
  return new Response(indexXml(sitemaps), { headers: XML_HEADERS });
}
