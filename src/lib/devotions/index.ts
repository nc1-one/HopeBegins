import type { Lang } from '../i18n';
import { devotionLang, type DevotionLang } from './copy';
import { LUKE } from './luke';
import { LUKE_DE } from './luke/de';
import { LUKE_ES } from './luke/es';
import { LUKE_FR } from './luke/fr';
import { LUKE_KO } from './luke/ko';
import type { DayLink } from './paths';
import { readingOf } from './reader';
import type { Devotional, DevotionDay } from './types';

export * from './paths';
export { DEVOTION_COPY, devotionLang, type DevotionLang } from './copy';
export { chapterOf, chapterUrl, readingOf, verseRef } from './reader';
export type { Devotional, DevotionDay, DevotionNugget } from './types';

/**
 * The devotionals open now, newest first, in each language. Every language
 * has the same ones at the same addresses: /devotions/luke is
 * /fr/devotions/luke in French.
 */
const BY_LANG: Record<DevotionLang, Devotional[]> = {
  en: [LUKE],
  fr: [LUKE_FR],
  de: [LUKE_DE],
  es: [LUKE_ES],
  ko: [LUKE_KO],
};

/** The English devotionals, which set the addresses for every language. */
export const DEVOTIONALS: Devotional[] = BY_LANG.en;

export const devotionalsIn = (lang: Lang) => BY_LANG[devotionLang(lang)];

export const getDevotional = (slug: string, lang: Lang = 'en') =>
  devotionalsIn(lang).find((devotional) => devotional.slug === slug);

export const getDay = (devotional: Devotional, day: number) =>
  devotional.days.find((entry) => entry.day === day);

/** What a day reads: "15" for a whole chapter, "2:1-20" for part of one. */
export const passageOf = (day: DevotionDay) =>
  day.passage ?? String(day.chapter);

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/**
 * A day of the month as the language writes it: "December 3", "3 décembre"
 * ("1er décembre" on the first), "3. Dezember", "3 de diciembre", "12월 3일".
 */
export function monthDay(month: string, day: number, lang: Lang = 'en') {
  const code = devotionLang(lang);
  const date = new Date(Date.UTC(2026, MONTHS.indexOf(month), day));
  const text = new Intl.DateTimeFormat(code, {
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
  return code === 'fr' && day === 1 ? text.replace(/^1 /, '1er ') : text;
}

/** The month as the language names it: "December", "décembre", "12월". */
export const monthName = (month: string, lang: Lang = 'en') =>
  new Intl.DateTimeFormat(devotionLang(lang), {
    month: 'long',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(2026, MONTHS.indexOf(month), 1)));

/** "December 3", when the devotional is read on set dates. */
export const dateOf = (
  devotional: Devotional,
  day: DevotionDay,
  lang: Lang = 'en'
) => (devotional.month ? monthDay(devotional.month, day.day, lang) : undefined);

/** The days as the list of days needs them, without their content. */
export const dayLinks = (
  devotional: Devotional,
  lang: Lang = 'en'
): DayLink[] =>
  devotional.days.map((day) => ({
    day: day.day,
    passage: passageOf(day),
    reading: readingOf(devotionLang(lang), devotional, day),
    title: day.title,
    date: dateOf(devotional, day, lang),
  }));

/** About how long the reading takes, in minutes. */
export function readingMinutes(devotional: Devotional, day: DevotionDay) {
  const range = day.passage?.match(/:(\d+)-(\d+)$/);
  const verses = range
    ? Number(range[2]) - Number(range[1]) + 1
    : (devotional.verseCounts[day.chapter - 1] ?? 30);
  return Math.max(2, Math.round(verses / 12));
}

/** The chapter, or a verse range in it, on Crossway's free ESV reader. */
export const esvUrl = (devotional: Devotional, passage: string) =>
  `https://www.esv.org/${devotional.esvBook}+${passage}/`;

/**
 * The day's reading on the Lockman Foundation's free NASB reader. A reading
 * that starts after verse 1 opens at its first verse (the reader marks each
 * verse #v1, #v2 …). Verse 1 gets no mark: in the framed reader the mark
 * also scrolls our page down to it, past the day's title.
 */
export const nasbUrl = (devotional: Devotional, day: DevotionDay) => {
  const first = day.passage?.match(/:(\d+)/)?.[1] ?? '1';
  const chapter = `https://bible.lockman.org/nasb2020/${devotional.nasbBook}/${day.chapter}`;
  return first === '1' ? chapter : `${chapter}#v${first}`;
};
