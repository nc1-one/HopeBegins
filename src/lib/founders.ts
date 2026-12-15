import type { Lang } from './i18n';
import foundersPhoto from '@/assets/images/founders/genesis-and-hope.jpg';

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

/**
 * Genesis and Hope together, the photo they sent on 15 December 2026 for
 * the founders sections of the home page and /our-approach.
 */
export const FOUNDERS_PHOTO = foundersPhoto;

const FOUNDERS_ALT: Record<Lang, string> = {
  en: 'Genesis and Hope Alegata',
  tl: 'Genesis at Hope Alegata',
  fr: 'Genesis et Hope Alegata',
  de: 'Genesis und Hope Alegata',
  es: 'Genesis y Hope Alegata',
  ko: 'Genesis Alegata와 Hope Alegata',
};

export const foundersAlt = (lang: Lang) => FOUNDERS_ALT[lang];

/** The "Who runs HopeBegins" section of /our-approach. */
export const FOUNDERS_ANCHOR = 'who-runs-hopebegins';
export const FOUNDERS_PATH = `/our-approach#${FOUNDERS_ANCHOR}`;

/** "How we write and check our pages", the next section of /our-approach. */
export const EDITORIAL_ANCHOR = 'how-we-write';

/**
 * Languages whose feeling and guide pages Hope has reviewed herself. The
 * French, German, Spanish and Korean pages are each written from a reviewed
 * English page (their `pair`) and say exactly that, until Hope reviews them
 * in their own language too.
 */
const REVIEWED: ReadonlySet<Lang> = new Set<Lang>(['en', 'tl']);

export const isReviewed = (lang: Lang) => REVIEWED.has(lang);

/**
 * Whether Hope has read and approved the AI Coach's answers. The founders
 * said on 12 December 2026 that she has not yet. Set it to true once she
 * has, and the coach names her under its first hello.
 */
export const COACH_REVIEWED = false;
