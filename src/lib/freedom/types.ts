/**
 * Freedom: 21-day paths away from something that has been running the
 * show, a few minutes a day. Each day is a scene from one person's story,
 * a short idea, one practice done by tapping, one mission for the day, and
 * a line to take into it. A daily check-in ("I'm porn-free today") marks
 * the calendar. Progress stays on the phone and counts what was done,
 * never days in a row, so a missed day or a slip never takes anything away.
 */

export type FreedomSlug =
  | 'anxiety'
  | 'overthinking'
  | 'guilt-and-shame'
  | 'unforgiveness'
  | 'porn';

/** Hub order: the widest need first. */
export const FREEDOM_SLUGS: FreedomSlug[] = [
  'anxiety',
  'overthinking',
  'guilt-and-shame',
  'unforgiveness',
  'porn',
];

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
  | 'message'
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
  /**
   * Today's scene in the hero's story, 40 to 80 words, present tense: what
   * happens to them, and how they use today's idea or mission.
   */
  story: string;
  /** The one idea for today, plain and practical: 1 or 2 short paragraphs. */
  idea: string[];
  practice: Practice;
  /** One concrete thing to do today, off the phone, starting with a verb. */
  mission: string;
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
  /**
   * The person whose 21 days the story follows. Made up from what many
   * people go through; the page says so.
   */
  hero: { name: string; intro: string };
  /**
   * The daily check-in, any day: "Porn-free today?". Each yes marks the
   * calendar and adds to a total that never goes down; a hard day is
   * kept on the phone only, and answered kindly.
   */
  marker: {
    ask: string;
    yes: string;
    hard: string;
    yesReply: string;
    hardReply: string;
    /** '{n} porn-free day' and '{n} porn-free days'. */
    count: { one: string; many: string };
  };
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
