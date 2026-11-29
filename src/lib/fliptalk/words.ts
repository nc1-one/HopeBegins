import type { CardId, DeckId, Kind, Round, SoloCardId } from './cards';

/** How a card felt, from heavy (1) to loved it (5). */
export type Feeling = 1 | 2 | 3 | 4 | 5;
export const FEELINGS: Feeling[] = [1, 2, 3, 4, 5];

/** What the recap says, by how the deck went (see ./recap). */
export type Reading = 'bright' | 'rising' | 'mixed' | 'heavy';

/** Everything FlipTalk says in one language: the screens and the cards. */
export interface LangPack {
  ui: FlipWords;
  /** Every card's words, as read aloud to the group (or the couple). */
  cards: Record<CardId, string>;
  /** The same cards when someone plays alone, for those that change. */
  solo: Record<SoloCardId, string>;
}

export interface FlipWords {
  /** The page heading, with a full stop like the other tools. */
  title: string;
  subtitle: string;
  pickDeck: string;
  decks: Record<DeckId, { name: string; text: string }>;
  cardCount: (n: number) => string;
  who: string;
  group: string;
  solo: string;
  soloHint: string;
  /** On Just Us while "Just me" is picked. */
  forTwo: string;
  resume: (deck: string, n: number, total: number) => string;
  howTitle: string;
  how: string[];
  rounds: Record<Round, string>;
  kinds: Record<Exclude<Kind, 'ask'>, string>;
  /** Just Us: one reads the card to the other, then they swap. */
  couplesTip: string;
  feelAsk: string;
  feelings: Record<Feeling, string>;
  pass: string;
  back: string;
  progress: (i: number, n: number) => string;
  roundDone: (name: string) => string;
  upNext: (name: string) => string;
  keepGoing: string;
  endNow: string;
  change: string;
  note: string;
  soloNote: string;
  youthNote: string;
  help: string;
  shareTitle: string;
  shareText: string;
  share: string;
  copied: string;
  sharedNote: string;
  recapTitle: string;
  recapCount: (felt: number, passed: number) => string;
  private: string;
  chartTitle: string;
  chartHint: string;
  /** For screen readers: one card on the chart. */
  chartPoint: (n: number, feeling: string) => string;
  /** Opens the list of every card and how it felt. */
  everyCard: string;
  mostLabel: string;
  bestLabel: string;
  hardestLabel: string;
  roundsTitle: string;
  noneFelt: string;
  readings: Record<Reading, { title: string; text: string }>;
  closeTitle: string;
  invite: string;
  inviteText: string;
  prayer: string;
  askPrayer: string;
  askPrayerText: string;
  again: string;
  otherDeck: string;
  save: string;
}
