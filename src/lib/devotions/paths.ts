/**
 * Addresses for the devotionals. Kept apart from the content so the
 * browser-side parts of the pages can use them without loading every day.
 */
export const DEVOTIONS_PATH = '/devotions';

export const devotionalPath = (slug: string) => `${DEVOTIONS_PATH}/${slug}`;

export const dayPath = (slug: string, day: number) =>
  `${devotionalPath(slug)}/${day}`;

/** A day as the list of days shows it. */
export interface DayLink {
  day: number;
  /** What is read: "15" for a chapter, "2:1-20" for part of one. */
  passage: string;
  /** The same with the book, as the page's language writes it: "Luke 15". */
  reading: string;
  title: string;
  /** "December 3", for a series read on set dates. */
  date?: string;
}

/**
 * Where to pick up: the first unread day after the last one read, or else
 * the first unread day anywhere. Undefined once every day is read.
 */
export function nextUnread(links: DayLink[], read: Set<number>) {
  const last = Math.max(0, ...read);
  return (
    links.find((entry) => entry.day > last && !read.has(entry.day)) ??
    links.find((entry) => !read.has(entry.day))
  );
}
