import type { DevotionLang } from './copy';
import type { Devotional, DevotionDay } from './types';

/*
 * Where the day's chapter is read in French, German, Spanish and Korean.
 * Each is a Protestant Bible on its publisher's own reader or on bible.com
 * (YouVersion), with no ads, opened in a new tab: framing them in the page
 * showed ads and cookie banners or was refused. English keeps the framed
 * NASB and the ESV (Passage.tsx).
 */

// The book's code in the readers' addresses (USFM), by devotional.
const BOOK_CODE: Record<string, string> = { luke: 'LUK' };

const READERS: Record<
  Exclude<DevotionLang, 'en'>,
  (book: string, chapter: number) => string
> = {
  // Louis Segond 1910, the French Bible the site quotes (verses.ts).
  fr: (book, chapter) =>
    `https://www.bible.com/bible/93/${book}.${chapter}.LSG`,
  // The German Bible Society's own reader.
  de: (book, chapter) =>
    `https://www.die-bibel.de/bibel/LU17/${book}.${chapter}`,
  // Reina-Valera 1960, the Bible most Latin American churches read.
  es: (book, chapter) =>
    `https://www.bible.com/bible/149/${book}.${chapter}.RVR1960`,
  // The Korean Bible Society's own reader.
  ko: (book, chapter) =>
    `https://www.bskorea.or.kr/bible/korbibReadpage.php?version=GAE&book=${book.toLowerCase()}&chap=${chapter}`,
};

/** The chapter on the reader for this language. */
export function chapterUrl(
  lang: Exclude<DevotionLang, 'en'>,
  devotional: Devotional,
  chapter: number
) {
  return READERS[lang](BOOK_CODE[devotional.slug] ?? 'LUK', chapter);
}

/** The chapter a reference starts in: "1:26-38" and "Lukas 1,37" are 1. */
export const chapterOf = (reference: string) =>
  Number(reference.match(/(\d+)\s*[:,]/)?.[1] ?? reference.match(/\d+/)?.[0]);

/** A verse reference as each language writes it: German uses a comma. */
export const verseRef = (lang: DevotionLang, reference: string) =>
  lang === 'de' ? reference.replace(':', ',') : reference;

/**
 * What a day reads, with the book: "Luke 15", "Lukas 2,1-20". Korean names a
 * whole chapter with 장: "누가복음 15장".
 */
export function readingOf(
  lang: DevotionLang,
  devotional: Devotional,
  day: DevotionDay
) {
  if (day.passage) return `${devotional.book} ${verseRef(lang, day.passage)}`;
  return lang === 'ko'
    ? `${devotional.book} ${day.chapter}장`
    : `${devotional.book} ${day.chapter}`;
}
