import type { Lang } from '@/lib/i18n';
import type { FreedomSlug } from './types';

/*
 * What other pages need to show a path (its address, name and one line)
 * without loading its 21 days. The path pages take their names from here
 * too, so a card and its page always agree.
 */

export const FREEDOM_PATH = '/freedom';
export const freedomPathOf = (slug: FreedomSlug) => `${FREEDOM_PATH}/${slug}`;

/**
 * A link to Freedom from a page in a language: from a Taglish page it
 * carries ?lang=tl, so the path opens in Taglish (FreedomCards.tsx).
 */
export const freedomHref = (lang: Lang, slug?: FreedomSlug) =>
  `${slug ? freedomPathOf(slug) : FREEDOM_PATH}${lang === 'tl' ? '?lang=tl' : ''}`;

/** A path's name in counts: freedom_guilt_and_shame_day_3. */
export const freedomKey = (slug: FreedomSlug) =>
  `freedom_${slug.replace(/-/g, '_')}`;

/** Whether the paths exist in a language yet (English and Taglish). */
export const hasFreedom = (lang: Lang): lang is 'en' | 'tl' =>
  lang === 'en' || lang === 'tl';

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

export const FREEDOM_META: Record<
  'en' | 'tl',
  Record<FreedomSlug, FreedomMeta>
> = {
  en: {
    anxiety: {
      name: 'Freedom from anxiety',
      short: 'Anxiety',
      promise:
        'Calm your body, check your worries and face what you avoid, a few minutes a day.',
    },
    overthinking: {
      name: 'Freedom from overthinking',
      short: 'Overthinking',
      promise:
        'Step out of the loops in your head, a few minutes a day for 21 days.',
    },
    'guilt-and-shame': {
      name: 'Freedom from guilt and shame',
      short: 'Guilt and shame',
      promise:
        "Own what's yours, make right what you can, and stop treating yourself as a verdict.",
    },
    unforgiveness: {
      name: 'Freedom from unforgiveness',
      short: 'Unforgiveness',
      promise:
        'Set down an old hurt for your own peace, at your pace, with boundaries that keep you safe.',
    },
    porn: {
      name: 'Freedom from porn',
      short: 'Porn',
      promise:
        'Ease the grip of a habit you want to leave, with small daily steps and no resets.',
    },
  },
  tl: {
    anxiety: {
      name: 'Lumaya sa anxiety',
      short: 'Anxiety',
      promise:
        'Pakalmahin ang katawan, suriin ang worries, harapin ang iniiwasan. Ilang minuto kada araw.',
    },
    overthinking: {
      name: 'Lumaya sa overthinking',
      short: 'Overthinking',
      promise:
        'Lumabas sa mga loop sa isip mo, ilang minuto lang kada araw sa loob ng 21 araw.',
    },
    'guilt-and-shame': {
      name: 'Lumaya sa guilt at hiya',
      short: 'Guilt at hiya',
      promise:
        'Panindigan ang sa iyo, ayusin ang kaya mo, at tigilan ang paghatol sa sarili.',
    },
    unforgiveness: {
      name: 'Lumaya sa sama ng loob',
      short: 'Sama ng loob',
      promise:
        'Bitawan ang lumang sakit para sa sarili mong kapayapaan, sa sarili mong bilis.',
    },
    porn: {
      name: 'Lumaya sa porn',
      short: 'Porn',
      promise:
        'Luwagan ang kapit ng habit na gusto mo nang iwan. Maliliit na hakbang, walang reset.',
    },
  },
};

/** Which path a feeling page leads to, by its English address. */
export const FEELING_TO_FREEDOM: Record<string, FreedomSlug> = {
  'how-to-calm-anxiety': 'anxiety',
  'panic-attack-what-to-do': 'anxiety',
  'cant-sleep-overthinking': 'overthinking',
};
