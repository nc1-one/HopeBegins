import type { Lang } from '@/lib/i18n';
import { ANXIETY_EN } from './en/anxiety';
import { GUILT_AND_SHAME_EN } from './en/guilt-and-shame';
import { OVERTHINKING_EN } from './en/overthinking';
import { PORN_EN } from './en/porn';
import { UNFORGIVENESS_EN } from './en/unforgiveness';
import { ANXIETY_TL } from './tl/anxiety';
import { GUILT_AND_SHAME_TL } from './tl/guilt-and-shame';
import { OVERTHINKING_TL } from './tl/overthinking';
import { PORN_TL } from './tl/porn';
import { UNFORGIVENESS_TL } from './tl/unforgiveness';
import { ANXIETY_FR } from './fr/anxiety';
import { GUILT_AND_SHAME_FR } from './fr/guilt-and-shame';
import { OVERTHINKING_FR } from './fr/overthinking';
import { PORN_FR } from './fr/porn';
import { UNFORGIVENESS_FR } from './fr/unforgiveness';
import { ANXIETY_DE } from './de/anxiety';
import { GUILT_AND_SHAME_DE } from './de/guilt-and-shame';
import { OVERTHINKING_DE } from './de/overthinking';
import { PORN_DE } from './de/porn';
import { UNFORGIVENESS_DE } from './de/unforgiveness';
import { ANXIETY_ES } from './es/anxiety';
import { GUILT_AND_SHAME_ES } from './es/guilt-and-shame';
import { OVERTHINKING_ES } from './es/overthinking';
import { PORN_ES } from './es/porn';
import { UNFORGIVENESS_ES } from './es/unforgiveness';
import { ANXIETY_KO } from './ko/anxiety';
import { GUILT_AND_SHAME_KO } from './ko/guilt-and-shame';
import { OVERTHINKING_KO } from './ko/overthinking';
import { PORN_KO } from './ko/porn';
import { UNFORGIVENESS_KO } from './ko/unforgiveness';
import { freedomLang, type FreedomLang } from './copy';
import { faithSet, type FaithSet } from './faith';
import { FREEDOM_META } from './meta';
import type { FreedomPath, FreedomPathContent, FreedomSlug } from './types';

export * from './types';
export { FREEDOM_COPY, freedomLang, type FreedomLang } from './copy';

export * from './meta';

/**
 * Every path in every language. English and Taglish share one address and
 * follow the visitor's choice; French, German, Spanish and Korean have
 * their own (/fr/freedom/anxiety). The four were adapted to each country
 * from the English days, with the same days, practices and options in the
 * same order, since progress on a phone is saved by position. A path
 * missing in a language would show in English.
 */
const PATHS: Record<
  FreedomLang,
  Partial<Record<FreedomSlug, FreedomPathContent>>
> = {
  fr: {
    anxiety: ANXIETY_FR,
    overthinking: OVERTHINKING_FR,
    'guilt-and-shame': GUILT_AND_SHAME_FR,
    unforgiveness: UNFORGIVENESS_FR,
    porn: PORN_FR,
  },
  de: {
    anxiety: ANXIETY_DE,
    overthinking: OVERTHINKING_DE,
    'guilt-and-shame': GUILT_AND_SHAME_DE,
    unforgiveness: UNFORGIVENESS_DE,
    porn: PORN_DE,
  },
  es: {
    anxiety: ANXIETY_ES,
    overthinking: OVERTHINKING_ES,
    'guilt-and-shame': GUILT_AND_SHAME_ES,
    unforgiveness: UNFORGIVENESS_ES,
    porn: PORN_ES,
  },
  ko: {
    anxiety: ANXIETY_KO,
    overthinking: OVERTHINKING_KO,
    'guilt-and-shame': GUILT_AND_SHAME_KO,
    unforgiveness: UNFORGIVENESS_KO,
    porn: PORN_KO,
  },
  en: {
    anxiety: ANXIETY_EN,
    overthinking: OVERTHINKING_EN,
    'guilt-and-shame': GUILT_AND_SHAME_EN,
    unforgiveness: UNFORGIVENESS_EN,
    porn: PORN_EN,
  },
  tl: {
    anxiety: ANXIETY_TL,
    overthinking: OVERTHINKING_TL,
    'guilt-and-shame': GUILT_AND_SHAME_TL,
    unforgiveness: UNFORGIVENESS_TL,
    porn: PORN_TL,
  },
};

/** A path in a language, with its name and line from the shared list. */
export function getFreedomPath(
  slug: FreedomSlug,
  lang: Lang = 'en'
): FreedomPath {
  const fl = freedomLang(lang);
  const own = PATHS[fl][slug];
  // A path not translated yet shows in English, name and all.
  const content = own ?? (PATHS.en[slug] as FreedomPathContent);
  return { ...content, ...FREEDOM_META[own ? fl : 'en'][slug] };
}

export { kitDay, kitPicks } from './kit';

/** One language of a path, as its page hands it to the browser. */
export interface FreedomPathText {
  path: FreedomPath;
  /** The words of hope on days 7, 14 and 21. */
  faith: FaithSet;
}

/**
 * A path in the languages its page can show: the page's own language at
 * /fr, /de, /es and /ko, English and Taglish at the shared address. Built
 * on the server, so a phone downloads those days only, never all 30
 * paths.
 */
export const freedomPathText = (
  slug: FreedomSlug,
  langs: FreedomLang[]
): Partial<Record<FreedomLang, FreedomPathText>> =>
  Object.fromEntries(
    langs.map((lang) => [
      lang,
      { path: getFreedomPath(slug, lang), faith: faithSet(lang, slug) },
    ])
  );
