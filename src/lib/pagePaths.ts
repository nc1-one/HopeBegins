import { englishPathOf } from './intlRoutes';
import { FEELING_PAGE_LANGS, GUIDE_SLUGS } from './intlRoutes.generated';

/*
 * The English and Taglish feeling pages' and guides' addresses, for the
 * code on every page (which pages are calm, which get the crisis band,
 * which visits are counted). Read from intlRoutes.generated.ts, so the
 * pages' text stays on the server.
 */

/** Every English and Taglish feeling page's address, like /pagod-na-ako. */
export const feelingPaths = Object.keys(FEELING_PAGE_LANGS).map(
  (slug) => `/${slug}`
);

const feelingLangs = new Map(Object.entries(FEELING_PAGE_LANGS));

/** An English or Taglish feeling page's language, by its slug. */
export const feelingPageLang = (slug: string) => feelingLangs.get(slug);

/** Every English and Taglish guide's address. */
export const guidePaths = GUIDE_SLUGS.map((slug) => `/${slug}`);

const feelingAndGuidePaths = new Set([...feelingPaths, ...guidePaths]);

/** A feeling page or guide, in any language: /ko/i-feel-lost too. */
export const isFeelingOrGuidePage = (pathname: string | null) =>
  pathname !== null && feelingAndGuidePaths.has(englishPathOf(pathname));
