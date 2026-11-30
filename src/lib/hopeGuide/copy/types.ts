import type { CardId, Chip, NodeId } from '../flow';

/** What Hope says at a place: lines, then (after a verse, the crisis lines or a prayer) more lines. */
export type Said = string[] | { say: string[]; then: string[] };

export interface GuideCopy {
  ui: {
    /** On the round button. */
    launcher: string;
    launcherLabel: string;
    title: string;
    subtitle: string;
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
  };
  nodes: Record<NodeId, Said>;
  choices: Record<Chip, string>;
  cards: Record<CardId, { title: string; note: string }>;
}
