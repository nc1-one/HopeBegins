import type { Lang } from './i18n';

/**
 * Who runs HopeBegins, as the site and Google name them. Only true facts,
 * as the founders gave them on 11 December 2026: Genesis and Hope Alegata,
 * a married couple, run HopeBegins through HopeBegins Today Inc.
 * (SEC-registered). Genesis comes from tech and builds HopeBegins.
 * Hope is a registered psychometrician (RPm) and a
 * certified CBT coach, and reviewed the feeling and guide pages.
 */
export const LEGAL_NAME = 'HopeBegins Today Inc.';

export const GENESIS_NAME = 'Genesis Alegata';
export const HOPE_NAME = 'Hope Alegata';

/** The "Who runs HopeBegins" section of /our-approach. */
export const FOUNDERS_ANCHOR = 'who-runs-hopebegins';
export const FOUNDERS_PATH = `/our-approach#${FOUNDERS_ANCHOR}`;

/**
 * Languages whose feeling and guide pages Hope has reviewed. The French,
 * German, Spanish and Korean pages say "reviewed by" only once Hope has
 * reviewed them too.
 */
const REVIEWED: ReadonlySet<Lang> = new Set<Lang>(['en', 'tl']);

export const isReviewed = (lang: Lang) => REVIEWED.has(lang);
