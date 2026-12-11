import type { Lang } from '@/lib/i18n';
import type { GuideCopy, Said } from './types';

export type { GuideCopy, Said };

/*
 * Each language's words load on their own, when the chat first opens in
 * that language, so a page never carries all six.
 */
const LOADERS: Record<Lang, () => Promise<GuideCopy>> = {
  en: () => import('./en').then((module) => module.en),
  tl: () => import('./tl').then((module) => module.tl),
  fr: () => import('./fr').then((module) => module.fr),
  de: () => import('./de').then((module) => module.de),
  es: () => import('./es').then((module) => module.es),
  ko: () => import('./ko').then((module) => module.ko),
};

const loaded = new Map<Lang, Promise<GuideCopy>>();

/** The chat's words in a language, loaded once and kept for the visit. */
export function guideCopy(lang: Lang): Promise<GuideCopy> {
  let copy = loaded.get(lang);
  if (!copy) {
    copy = LOADERS[lang]();
    loaded.set(lang, copy);
  }
  return copy;
}

/** A place's lines before and after what Hope shows there. */
export const splitSaid = (said: Said) =>
  Array.isArray(said) ? { say: said, then: [] } : said;
