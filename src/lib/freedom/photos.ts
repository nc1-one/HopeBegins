import type { FreedomLang } from './copy';
import type { FreedomSlug } from './types';

/**
 * One real place per path, from Pexels (free licence), cropped to 3:2. The
 * photo fills in one piece per day done. `src` is 1200 wide for the path's
 * own page; `small` is 600 wide for cards.
 */
export const FREEDOM_PHOTOS: Record<
  FreedomSlug,
  {
    src: string;
    small: string;
    place: Record<FreedomLang, string>;
    by: string;
  }
> = {
  anxiety: {
    src: '/images/freedom/anxiety.jpg',
    small: '/images/freedom/anxiety-sm.jpg',
    place: { en: 'A bangka on still water', tl: 'Bangka sa payapang dagat' },
    by: 'Rob Volz',
  },
  overthinking: {
    src: '/images/freedom/overthinking.jpg',
    small: '/images/freedom/overthinking-sm.jpg',
    place: {
      en: 'A kite over Mayon Volcano, Albay',
      tl: 'Saranggola sa tapat ng Bulkang Mayon, Albay',
    },
    by: 'Ana Theresa Valles',
  },
  'guilt-and-shame': {
    src: '/images/freedom/guilt-and-shame.jpg',
    small: '/images/freedom/guilt-and-shame-sm.jpg',
    place: {
      en: 'Taal Volcano and Lake, Batangas',
      tl: 'Bulkang Taal at ang lawa, Batangas',
    },
    by: 'Justin Rieta',
  },
  unforgiveness: {
    src: '/images/freedom/unforgiveness.jpg',
    small: '/images/freedom/unforgiveness-sm.jpg',
    place: {
      en: 'A path between rice fields',
      tl: 'Daan sa gitna ng palayan',
    },
    by: 'Acey Ramirez',
  },
  porn: {
    src: '/images/freedom/porn.jpg',
    small: '/images/freedom/porn-sm.jpg',
    place: {
      en: 'Sunrise above the clouds, Davao',
      tl: 'Pagsikat ng araw sa ibabaw ng ulap, Davao',
    },
    by: 'Dax Dexter Delada',
  },
};
