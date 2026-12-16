/**
 * Freedom: 21-day paths away from something that has been running the
 * show, a few minutes a day. Each day is a short idea, one practice done by
 * tapping, and a line to take into the day. Progress stays on the phone
 * and counts days done, never days in a row, so a missed day or a slip
 * never sends anyone back to the start.
 */

export type FreedomSlug = 'anxiety' | 'overthinking' | 'porn';

/** Hub order: the widest need first. */
export const FREEDOM_SLUGS: FreedomSlug[] = ['anxiety', 'overthinking', 'porn'];

export const FREEDOM_DAYS = 21;

/** The site's guided tools a day can open, plus the urge wave. */
export type FreedomTool =
  | 'breathe'
  | 'ground'
  | 'one-thing'
  | 'worry-time'
  | 'unhook'
  | 'thought-check'
  | 'worry-note'
  | 'urge';

/** What a day asks them to do, always by tapping first. */
export type Practice =
  /** One of the site's guided tools, opened right on the page. */
  | { kind: 'tool'; tool: FreedomTool; prompt: string }
  /**
   * Tap what fits. With `kit`, the picks are kept on the phone and come
   * back in the plan on day 21. With `replies`, tapping an option shows its
   * reply (same order), such as a kinder answer to a thought.
   */
  | {
      kind: 'pick';
      prompt: string;
      options: string[];
      kit?: string;
      replies?: string[];
    }
  /** Pick one small thing to do today, then tick it when it's done. */
  | { kind: 'try'; prompt: string; options: string[] }
  /** Day 21: the plan they built from their picks. */
  | { kind: 'plan'; prompt: string };

export interface FreedomDay {
  title: string;
  /** One or two short paragraphs. */
  idea: string[];
  practice: Practice;
  /** One sentence to take into the day. */
  carry: string;
}

export interface FreedomPath {
  slug: FreedomSlug;
  /** "Freedom from anxiety". */
  name: string;
  /** "Anxiety", on cards and in the menu. */
  short: string;
  /** One line under the name on cards. */
  promise: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  /** Two short paragraphs at the top of the path page. */
  intro: string[];
  /** The button for a hard moment, any day. */
  sos: { label: string; note: string; tool: FreedomTool };
  /** Each use of the SOS button is a win: '{n} urges ridden out'. */
  wins: { one: string; many: string };
  /** The plan's headings on day 21, by kit key, in order. */
  kit: Record<string, string>;
  /** When to get more help than a phone can give. */
  help: { title: string; text: string[] };
  /** Exactly 21. */
  days: FreedomDay[];
}

/** A path as its file holds it: the name and line live in meta.ts. */
export type FreedomPathContent = Omit<
  FreedomPath,
  'name' | 'short' | 'promise'
>;
