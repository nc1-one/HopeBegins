import { LUKE } from './luke';
import type { DayLink } from './paths';
import type { Devotional, DevotionDay } from './types';

export * from './paths';
export type { Devotional, DevotionDay, DevotionNugget } from './types';

/** The devotionals open now, newest first. */
export const DEVOTIONALS: Devotional[] = [LUKE];

export const getDevotional = (slug: string) =>
  DEVOTIONALS.find((devotional) => devotional.slug === slug);

export const getDay = (devotional: Devotional, day: number) =>
  devotional.days.find((entry) => entry.day === day);

/** What a day reads: "15" for a whole chapter, "2:1-20" for part of one. */
export const passageOf = (day: DevotionDay) =>
  day.passage ?? String(day.chapter);

/** "December 3", when the devotional is read on set dates. */
export const dateOf = (devotional: Devotional, day: DevotionDay) =>
  devotional.month && `${devotional.month} ${day.day}`;

/** The days as the list of days needs them, without their content. */
export const dayLinks = (devotional: Devotional): DayLink[] =>
  devotional.days.map((day) => ({
    day: day.day,
    passage: passageOf(day),
    title: day.title,
    date: dateOf(devotional, day),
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
