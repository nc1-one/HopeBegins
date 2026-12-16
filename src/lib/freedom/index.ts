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
import { freedomLang, type FreedomLang } from './copy';
import { FREEDOM_META } from './meta';
import type { FreedomPath, FreedomPathContent, FreedomSlug } from './types';

export * from './types';
export { FREEDOM_COPY, freedomLang, type FreedomLang } from './copy';

export * from './meta';

/**
 * English and Taglish for now; French, German, Spanish and Korean follow
 * once the founders have reviewed the English days. Both languages share
 * one address and follow the visitor's choice; a path missing in Taglish
 * would show in English.
 */
const PATHS: Record<
  FreedomLang,
  Partial<Record<FreedomSlug, FreedomPathContent>>
> = {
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

/**
 * The option texts picked into one kit key, across every day, in day
 * order: the plan on day 21.
 */
export function kitPicks(
  path: FreedomPath,
  picks: Record<number, number[]>,
  key: string
) {
  const items: string[] = [];
  path.days.forEach((day, index) => {
    const practice = day.practice;
    if (practice.kind !== 'pick' || practice.kit !== key) return;
    for (const position of picks[index + 1] ?? []) {
      const text = practice.options[position];
      if (text && !items.includes(text)) items.push(text);
    }
  });
  return items;
}

/** The first day that fills a kit key, to send them back to it. */
export const kitDay = (path: FreedomPath, key: string) =>
  path.days.findIndex(
    (day) => day.practice.kind === 'pick' && day.practice.kit === key
  ) + 1;
