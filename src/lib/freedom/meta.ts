import { isIntlLang, withLocale, type Lang } from '@/lib/i18n';
import { META_DE } from './de/meta';
import { META_ES } from './es/meta';
import { META_FR } from './fr/meta';
import { META_KO } from './ko/meta';
import type { FreedomSlug } from './types';

/*
 * What other pages need to show a path (its address, name and one line)
 * without loading its 21 days. The path pages take their names from here
 * too, so a card and its page always agree.
 */

export const FREEDOM_PATH = '/freedom';
export const freedomPathOf = (slug: FreedomSlug) => `${FREEDOM_PATH}/${slug}`;

/**
 * A link to Freedom from a page in a language. French, German, Spanish and
 * Korean have their own addresses (/fr/freedom/anxiety). English and
 * Taglish share one, so from a Taglish page the link carries ?lang=tl and
 * the path opens in Taglish (FreedomCards.tsx).
 */
export function freedomHref(lang: Lang, slug?: FreedomSlug) {
  const path = slug ? freedomPathOf(slug) : FREEDOM_PATH;
  if (isIntlLang(lang)) return withLocale(lang, path);
  return `${path}${lang === 'tl' ? '?lang=tl' : ''}`;
}

/** A path's name in counts: freedom_guilt_and_shame_day_3. */
export const freedomKey = (slug: FreedomSlug) =>
  `freedom_${slug.replace(/-/g, '_')}`;

export const isFreedomSlug = (slug: string): slug is FreedomSlug =>
  Object.hasOwn(FREEDOM_META.en, slug);

export interface FreedomMeta {
  /** "Freedom from anxiety": the page heading and card title. */
  name: string;
  /** "Anxiety": for tight spaces. */
  short: string;
  /** One line under the name on cards. */
  promise: string;
}

export const FREEDOM_META: Record<Lang, Record<FreedomSlug, FreedomMeta>> = {
  fr: META_FR,
  de: META_DE,
  es: META_ES,
  ko: META_KO,
  en: {
    anxiety: {
      name: 'Freedom from anxiety',
      short: 'Anxiety',
      promise:
        'What to do when your chest goes tight, and how to get back to what anxiety made you skip.',
    },
    overthinking: {
      name: 'Freedom from overthinking',
      short: 'Overthinking',
      promise:
        'Catch the loops that replay at 2 a.m., and get out of them faster.',
    },
    'guilt-and-shame': {
      name: 'Freedom from guilt and shame',
      short: 'Guilt and shame',
      promise:
        'Make right what you can, and stop treating yourself as a verdict.',
    },
    unforgiveness: {
      name: 'Freedom from unforgiveness',
      short: 'Unforgiveness',
      promise:
        'Put down an old hurt for your own peace, at your own pace, and keep your boundaries.',
    },
    porn: {
      name: 'Freedom from porn',
      short: 'Porn',
      promise:
        'Loosen a habit you want to leave. A slip never sends you back to day 1.',
    },
  },
  tl: {
    anxiety: {
      name: 'Lumaya sa anxiety',
      short: 'Anxiety',
      promise:
        'Ang gagawin kapag sumisikip ang dibdib mo, at paano bumalik sa mga iniwasan mo dahil sa anxiety.',
    },
    overthinking: {
      name: 'Lumaya sa overthinking',
      short: 'Overthinking',
      promise:
        'Mahuli ang mga loop na umuulit nang alas-dos ng madaling-araw, at makalabas dito nang mas mabilis.',
    },
    'guilt-and-shame': {
      name: 'Lumaya sa guilt at hiya',
      short: 'Guilt at hiya',
      promise:
        'Ayusin ang kaya mong ayusin, at tigilan ang paghatol sa sarili.',
    },
    unforgiveness: {
      name: 'Lumaya sa sama ng loob',
      short: 'Sama ng loob',
      promise:
        'Bitawan ang lumang sakit para sa kapayapaan mo, sa sarili mong bilis, nang buo ang boundaries mo.',
    },
    porn: {
      name: 'Lumaya sa porn',
      short: 'Porn',
      promise:
        'Luwagan ang kapit ng habit na gusto mo nang iwan. Hindi ka ibabalik ng isang slip sa day 1.',
    },
  },
};

/** Which path a feeling page leads to, by its English address. */
export const FEELING_TO_FREEDOM: Record<string, FreedomSlug> = {
  'how-to-calm-anxiety': 'anxiety',
  'panic-attack-what-to-do': 'anxiety',
  'cant-sleep-overthinking': 'overthinking',
};
