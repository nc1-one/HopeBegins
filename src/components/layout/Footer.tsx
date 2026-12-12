import { FooterContent } from './FooterContent';
import { footerFeelings } from './footerFeelings';

/*
 * Kept short on purpose: a few main links, then every feeling page in one
 * quiet row. Those links are on every page so search engines keep finding
 * them; the sitemap lists everything else.
 *
 * The text follows the page's language, so it lives in FooterContent, in
 * the browser. The feeling pages, in every language, stay on the server:
 * only their addresses and short labels are passed on.
 */
export function Footer() {
  return <FooterContent {...footerFeelings()} />;
}
