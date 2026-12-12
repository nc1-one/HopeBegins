import type {
  CardId,
  Felt,
  LabeledChip,
  NodeId,
  QuickStep,
  Rating,
  StepId,
  StoryId,
} from '../flow';

/** What Hope says at a place: lines, then (after a verse, the crisis lines or a prayer) more lines. */
export type Said = string[] | { say: string[]; then: string[] };

export interface GuideCopy {
  ui: {
    title: string;
    subtitle: string;
    /** Under the first hello: Hope is an AI, not a person, and not for emergencies. */
    disclosure: string;
    /**
     * Under the disclosure, once COACH_REVIEWED is on (founders.ts): who
     * reviewed the answers. Outside English and Taglish, that the answers
     * are written from the English ones she reviewed.
     */
    reviewed: string;
    close: string;
    restart: string;
    inputLabel: string;
    placeholder: string;
    send: string;
    typing: string;
    /** Screen readers hear who said each line. */
    you: string;
    hope: string;
    /** Under the box: what someone types stays on their device. */
    stays: string;
    handoffButton: string;
    handoffNote: string;
    /** An e-coach in English and Taglish; the help page's free lines in the others. */
    personButton: string;
    personNote: string;
    crisisTitle: string;
    /** The Bible the verses come from, by name. */
    bible: string;
    prayerTitle: string;
    prayer: string;
    /** Over a plan: "Your next steps on HopeBegins". */
    stepsTitle: string;
    /** Over a story link: "Someone's story". */
    storyLabel: string;
    /** Before and after a step, on the card that compares them. */
    before: string;
    now: string;
    /** "How do you feel now?" after a step started from a worry. */
    afterFelt: string;
    /** What the visitor "says" when a step ends: "Done", "Not now". */
    done: string;
    notNow: string;
    stop: string;
  };
  /** How heavy it is, as chips. */
  ratings: Record<Rating, string>;
  /** How they feel after a step, as chips. */
  felt: Record<Felt, string>;
  /** Hope's first line after a rating. */
  rated: Record<Exclude<Rating, 'tooMuch'>, string>;
  /** Hope's invitation to the step done together. */
  invite: Record<QuickStep, string>;
  /** The chip that starts the step done together. */
  start: Record<QuickStep, string>;
  /**
   * Hope's words after the second rating, by which way it went; "steady"
   * is a little before and a little after.
   */
  reaction: Record<'better' | 'steady' | 'same' | 'worse', string[]>;
  breathe: {
    in: string;
    out: string;
    round: (round: number, rounds: number) => string;
    finished: string;
  };
  /** 5-4-3-2-1, one step at a time. */
  ground: [string, string, string, string, string];
  groundFinished: string;
  oneThing: {
    /** Small things to pick from. */
    options: string[];
    /** After picking: go do it now. */
    go: string;
    didIt: string;
  };
  message: {
    /** Messages to copy and send. */
    templates: string[];
    copy: string;
    copied: string;
    sent: string;
  };
  nodes: Record<NodeId, Said>;
  choices: Record<LabeledChip, string>;
  cards: Record<CardId, { title: string; note: string }>;
  /** A plan step: when, then what. */
  steps: Record<StepId, { when: string; text: string }>;
  /** What each story is about, as a link. */
  stories: Record<StoryId, string>;
}
