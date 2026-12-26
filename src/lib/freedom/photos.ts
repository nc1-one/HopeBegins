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
    place: {
      en: 'A bangka on still water',
      tl: 'Bangka sa payapang dagat',
      fr: 'Une barque à balancier (bangka) sur une eau calme',
      de: 'Ein Auslegerboot auf stillem Wasser',
      es: 'Una barca de balancines sobre el agua en calma',
      ko: '잔잔한 물 위의 필리핀 전통 배, 방카',
    },
    by: 'Rob Volz',
  },
  overthinking: {
    src: '/images/freedom/overthinking.jpg',
    small: '/images/freedom/overthinking-sm.jpg',
    place: {
      en: 'A kite over Mayon Volcano, Albay',
      tl: 'Saranggola sa tapat ng Bulkang Mayon, Albay',
      fr: 'Un cerf-volant devant le volcan Mayon, Albay',
      de: 'Ein Drachen vor dem Vulkan Mayon, Albay',
      es: 'Una cometa sobre el volcán Mayon, Albay',
      ko: '필리핀 알바이주 마욘 화산 위로 나는 연',
    },
    by: 'Ana Theresa Valles',
  },
  'guilt-and-shame': {
    src: '/images/freedom/guilt-and-shame.jpg',
    small: '/images/freedom/guilt-and-shame-sm.jpg',
    place: {
      en: 'Taal Volcano and Lake, Batangas',
      tl: 'Bulkang Taal at ang lawa, Batangas',
      fr: 'Le volcan Taal et son lac, Batangas',
      de: 'Der Vulkan Taal und sein See, Batangas',
      es: 'El volcán y el lago Taal, Batangas',
      ko: '필리핀 바탕가스주 탈 화산과 호수',
    },
    by: 'Justin Rieta',
  },
  unforgiveness: {
    src: '/images/freedom/unforgiveness.jpg',
    small: '/images/freedom/unforgiveness-sm.jpg',
    place: {
      en: 'A path between rice fields',
      tl: 'Daan sa gitna ng palayan',
      fr: 'Un chemin entre les rizières',
      de: 'Ein Weg zwischen Reisfeldern',
      es: 'Un camino entre arrozales',
      ko: '필리핀 논 사이로 난 길',
    },
    by: 'Acey Ramirez',
  },
  porn: {
    src: '/images/freedom/porn.jpg',
    small: '/images/freedom/porn-sm.jpg',
    place: {
      en: 'Sunrise above the clouds, Davao',
      tl: 'Pagsikat ng araw sa ibabaw ng ulap, Davao',
      fr: 'Lever de soleil au-dessus des nuages, Davao',
      de: 'Sonnenaufgang über den Wolken, Davao',
      es: 'Amanecer sobre las nubes, Davao',
      ko: '필리핀 다바오, 구름 위로 뜨는 해',
    },
    by: 'Dax Dexter Delada',
  },
};
