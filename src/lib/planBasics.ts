import type { FeelingLang } from './feelingPages';

/**
 * The small, shared pieces of the plan: the e-coach and War Room links, how
 * long the plan runs, and the reminder times. Kept apart from actionPlan.ts
 * (the questions and the rules), so the links and buttons on every page don't
 * download the whole plan. actionPlan.ts re-exports all of it.
 */

// May Himala Everyday's Facebook page. Phones open the Messenger app through
// m.me; computers open the page's chat on facebook.com, where most people are
// already signed in (m.me on a computer lands on a separate messenger.com login).
export const ECOACH_PAGE_ID = '352008124672499';
export const ECOACH_APP_URL = `https://m.me/${ECOACH_PAGE_ID}`;
export const ECOACH_WEB_URL = `https://www.facebook.com/messages/t/${ECOACH_PAGE_ID}`;
export const WAR_ROOM_URL = 'https://warroom.hopebegins.today';

/** How long the habit tracker runs. */
export const PLAN_DAYS = 28;

export type TimeOfDay = 'morning' | 'midday' | 'evening' | 'bedtime';

export const TIME_LABELS: Record<FeelingLang, Record<TimeOfDay, string>> = {
  en: {
    morning: 'Every morning',
    midday: 'Every afternoon',
    evening: 'Every evening',
    bedtime: 'Before bed',
  },
  tl: {
    morning: 'Tuwing umaga',
    midday: 'Tuwing hapon',
    evening: 'Tuwing gabi',
    bedtime: 'Bago matulog',
  },
  fr: {
    morning: 'Chaque matin',
    midday: 'Chaque après-midi',
    evening: 'Chaque soir',
    bedtime: 'Avant de dormir',
  },
  de: {
    morning: 'Jeden Morgen',
    midday: 'Jeden Nachmittag',
    evening: 'Jeden Abend',
    bedtime: 'Vor dem Schlafengehen',
  },
  es: {
    morning: 'Cada mañana',
    midday: 'Cada tarde',
    evening: 'Cada noche',
    bedtime: 'Antes de dormir',
  },
  ko: {
    morning: '매일 아침',
    midday: '매일 오후',
    evening: '매일 저녁',
    bedtime: '자기 전에',
  },
};
