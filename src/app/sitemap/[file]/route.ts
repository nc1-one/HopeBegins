import { sitemapEntries } from '@/lib/sitemap';
import { SITEMAP_LANGS, urlsetXml, XML_HEADERS } from '@/lib/sitemapXml';

/** /sitemap/en.xml, /sitemap/tl.xml and so on: one language's pages. */
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return SITEMAP_LANGS.map((lang) => ({ file: `${lang}.xml` }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> }
) {
  const { file } = await params;
  const lang = file.replace(/\.xml$/, '');
  const entries = sitemapEntries().filter((entry) => entry.lang === lang);
  return new Response(urlsetXml(entries), { headers: XML_HEADERS });
}
