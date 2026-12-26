import type { FeelingLang } from './feelingPages';

type Both = Record<FeelingLang, string>;

/*
 * Kept apart from thoughts.ts, so the worry note on a feeling page doesn't
 * download every thinking trap. thoughts.ts re-exports it.
 */

/** Worries people tap instead of typing, for worry time and the worry note. */
export const WORRY_TOPICS: Both[] = [
  {
    en: 'Money and bills',
    tl: 'Pera at bayarin',
    fr: 'L’argent et les factures',
    de: 'Geld und Rechnungen',
    es: 'Dinero y cuentas',
    ko: '돈과 생활비',
  },
  {
    en: 'Family',
    tl: 'Pamilya',
    fr: 'La famille',
    de: 'Familie',
    es: 'Familia',
    ko: '가족',
  },
  {
    en: 'Work or school',
    tl: 'Trabaho o school',
    fr: 'Le travail ou les études',
    de: 'Arbeit oder Schule',
    es: 'Trabajo o estudios',
    ko: '직장이나 학교',
  },
  {
    en: 'My health',
    tl: 'Kalusugan ko',
    fr: 'Ma santé',
    de: 'Meine Gesundheit',
    es: 'Mi salud',
    ko: '내 건강',
  },
  {
    en: 'A relationship',
    tl: 'Isang relasyon',
    fr: 'Une relation',
    de: 'Eine Beziehung',
    es: 'Una relación',
    ko: '인간관계',
  },
  {
    en: 'The future',
    tl: 'Ang hinaharap',
    fr: 'L’avenir',
    de: 'Die Zukunft',
    es: 'El futuro',
    ko: '미래',
  },
];
