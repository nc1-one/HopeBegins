import { config } from '@/config';
import { sitemapEntries } from '@/lib/sitemap';
import { indexXml, SITEMAP_LANGS, XML_HEADERS } from '@/lib/sitemapXml';

/**
 * /sitemap.xml: one sitemap per language, so Search Console reports each
 * language's pages on its own. The address stays the one Google and
 * robots.txt already know.
 */
export const dynamic = 'force-static';

export function GET() {
  const entries = sitemapEntries();
  const sitemaps = SITEMAP_LANGS.map((lang) => {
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
