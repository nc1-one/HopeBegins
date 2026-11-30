/**
 * A devotional: a book of the Bible read a little each day, with a few
 * thoughts and a prayer for each reading.
 *
 * The passage itself is never stored here. The ESV and the NASB may not be
 * copied in full (a whole book is past what Crossway and the Lockman
 * Foundation allow without written permission), so each day links to the
 * publisher's own free reader, and everything written here is our own words.
 * Name verses by reference ("1:26-38") and say what they say in plain words;
 * never type a translation's wording.
 */

export interface DevotionNugget {
  /** One short line: the thing to learn. */
  title: string;
  /** Where it is in the chapter, as chapter:verses ("1:26-38"). */
  verses: string;
  body: string;
}

export interface DevotionDay {
  /** 1, 2, 3 … the day of the plan. */
  day: number;
  /** The chapter read that day. */
  chapter: number;
  /** Only part of the chapter, as chapter:verses ("2:1-20"). */
  passage?: string;
  /** A short, warm title for the day. */
  title: string;
  /** What happens in the chapter, in two or three sentences of our own. */
  summary: string;
  /** The verse to hold on to, as a reference ("Luke 1:37"). */
  keyVerse: string;
  /** Exactly three things to learn from the passage. */
  nuggets: [DevotionNugget, DevotionNugget, DevotionNugget];
  /** Two or three short paragraphs, personal. */
  reflection: string[];
  /** Three questions to live it out. */
  questions: string[];
  /** A prayer to pray, in the first person. */
  prayer: string;
}

export interface Devotional {
  /** Its address under /devotions ("luke"). */
  slug: string;
  /** The book, as the readers name it ("Luke"). */
  book: string;
  /** The book in the readers' links ("Luke", "luke"). */
  esvBook: string;
  nasbBook: string;
  title: string;
  /** One line for lists and link previews. */
  tagline: string;
  /** A short paragraph on the devotional's own page. */
  intro: string[];
  /** Its link preview picture, 1200 × 630, under public/og. */
  image: { url: string; alt: string };
  /** When it went online, yyyy-MM-dd, for search engines. */
  published: string;
  /** Search lines. */
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  /** Verses in each chapter, first chapter first, for the reading time. */
  verseCounts: number[];
  /** A series read on set dates: Day 1 is the 1st of this month. */
  month?: string;
  /** Said under the last day once it is marked read. */
  closing: string;
  days: DevotionDay[];
}
