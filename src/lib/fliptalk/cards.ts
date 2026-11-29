/**
 * FlipTalk's four decks: what each card is and where it sits. The words
 * for every card, in every language, live in ./lang (one file each), keyed
 * by the ids below, so a missing or extra card is a type error.
 *
 * Each deck has 50 cards in three rounds that go from light to heart to
 * heart: 16 to warm up, 18 to go deeper, 16 heart to heart. Every card can
 * be passed.
 */

export const DECK_IDS = ['all', 'couples', 'singles', 'youth'] as const;
export type DeckId = (typeof DECK_IDS)[number];

export type Round = 1 | 2 | 3;
export const ROUNDS: Round[] = [1, 2, 3];

/**
 * ask: a question to answer. quick: pick one of two, a light one.
 * do: something to do together. word: a Bible passage put in our own
 * words, then a question. pray: a prayer to pray together.
 */
export type Kind = 'ask' | 'quick' | 'do' | 'word' | 'pray';

interface CardShape {
  deck: DeckId;
  round: Round;
  kind: Kind;
  /** It reads differently when someone plays alone (see the lang files). */
  solo?: true;
  /** Always the last card of the deck: the closing prayer. */
  last?: true;
}

export const CARDS = {
  // All In: friends, family, small groups.
  'a1-home-food': { deck: 'all', round: 1, kind: 'ask' },
  'a1-weather': { deck: 'all', round: 1, kind: 'ask' },
  'a1-entrance-song': { deck: 'all', round: 1, kind: 'ask' },
  'a1-smile': { deck: 'all', round: 1, kind: 'ask' },
  'a1-kid-dream': { deck: 'all', round: 1, kind: 'ask' },
  'a1-bible-dinner': { deck: 'all', round: 1, kind: 'ask' },
  'a1-surprise-skill': { deck: 'all', round: 1, kind: 'ask' },
  'a1-best-today': { deck: 'all', round: 1, kind: 'ask' },
  'a1-tradition': { deck: 'all', round: 1, kind: 'ask' },
  'a1-replay-day': { deck: 'all', round: 1, kind: 'ask' },
  'a1-look-forward': { deck: 'all', round: 1, kind: 'ask' },
  'a1-sunrise': { deck: 'all', round: 1, kind: 'quick' },
  'a1-roadtrip': { deck: 'all', round: 1, kind: 'quick' },
  'a1-car-worship': { deck: 'all', round: 1, kind: 'quick' },
  'a1-future-past': { deck: 'all', round: 1, kind: 'quick' },
  'a1-appreciate': { deck: 'all', round: 1, kind: 'do', solo: true },
  'a2-faith-shaper': { deck: 'all', round: 2, kind: 'ask' },
  'a2-hard-lesson': { deck: 'all', round: 2, kind: 'ask' },
  'a2-yourself': { deck: 'all', round: 2, kind: 'ask' },
  'a2-wrong-about': { deck: 'all', round: 2, kind: 'ask' },
  'a2-answered': { deck: 'all', round: 2, kind: 'ask' },
  'a2-outgrown-fear': { deck: 'all', round: 2, kind: 'ask' },
  'a2-more-time': { deck: 'all', round: 2, kind: 'ask' },
  'a2-rested': { deck: 'all', round: 2, kind: 'ask' },
  'a2-stuck': { deck: 'all', round: 2, kind: 'ask' },
  'a2-wonder': { deck: 'all', round: 2, kind: 'ask' },
  'a2-2am': { deck: 'all', round: 2, kind: 'ask' },
  'a2-quiet-pride': { deck: 'all', round: 2, kind: 'ask' },
  'a2-good-friend': { deck: 'all', round: 2, kind: 'ask' },
  'a2-word-rest': { deck: 'all', round: 2, kind: 'word' },
  'a2-word-iron': { deck: 'all', round: 2, kind: 'word' },
  'a2-difference': { deck: 'all', round: 2, kind: 'do', solo: true },
  'a2-thankful': { deck: 'all', round: 2, kind: 'do', solo: true },
  'a2-see-god': { deck: 'all', round: 2, kind: 'do', solo: true },
  'a3-carrying': { deck: 'all', round: 3, kind: 'ask' },
  'a3-close-god': { deck: 'all', round: 3, kind: 'ask' },
  'a3-far-god': { deck: 'all', round: 3, kind: 'ask' },
  'a3-not-in-room': { deck: 'all', round: 3, kind: 'ask' },
  'a3-accept': { deck: 'all', round: 3, kind: 'ask' },
  'a3-cannot-fail': { deck: 'all', round: 3, kind: 'ask' },
  'a3-forgive': { deck: 'all', round: 3, kind: 'ask' },
  'a3-grow': { deck: 'all', round: 3, kind: 'ask' },
  'a3-hope': { deck: 'all', round: 3, kind: 'ask' },
  'a3-support': { deck: 'all', round: 3, kind: 'ask' },
  'a3-word-love': { deck: 'all', round: 3, kind: 'word' },
  'a3-word-mercy': { deck: 'all', round: 3, kind: 'word' },
  'a3-strengths': { deck: 'all', round: 3, kind: 'do', solo: true },
  'a3-remember': { deck: 'all', round: 3, kind: 'do', solo: true },
  'a3-pray-right': { deck: 'all', round: 3, kind: 'pray', solo: true },
  'a3-pray-close': {
    deck: 'all',
    round: 3,
    kind: 'pray',
    solo: true,
    last: true,
  },

  // Just Us: couples, dating, engaged or married. Always two people, so
  // no solo cards. One reads the card to the other, then they swap.
  'c1-first-impression': { deck: 'couples', round: 1, kind: 'ask' },
  'c1-fav-memory': { deck: 'couples', round: 1, kind: 'ask' },
  'c1-little-habit': { deck: 'couples', round: 1, kind: 'ask' },
  'c1-dream-date': { deck: 'couples', round: 1, kind: 'ask' },
  'c1-our-song': { deck: 'couples', round: 1, kind: 'ask' },
  'c1-try-together': { deck: 'couples', round: 1, kind: 'ask' },
  'c1-laugh': { deck: 'couples', round: 1, kind: 'ask' },
  'c1-lazy-day': { deck: 'couples', round: 1, kind: 'ask' },
  'c1-knew': { deck: 'couples', round: 1, kind: 'ask' },
  'c1-cook': { deck: 'couples', round: 1, kind: 'ask' },
  'c1-book-title': { deck: 'couples', round: 1, kind: 'ask' },
  'c1-dinner-out': { deck: 'couples', round: 1, kind: 'quick' },
  'c1-plan-trip': { deck: 'couples', round: 1, kind: 'quick' },
  'c1-notes-gifts': { deck: 'couples', round: 1, kind: 'quick' },
  'c1-talk-cool': { deck: 'couples', round: 1, kind: 'quick' },
  'c1-eyes': { deck: 'couples', round: 1, kind: 'do' },
  'c2-loved': { deck: 'couples', round: 2, kind: 'ask' },
  'c2-safe': { deck: 'couples', round: 2, kind: 'ask' },
  'c2-family-keep': { deck: 'couples', round: 2, kind: 'ask' },
  'c2-hidden-stress': { deck: 'couples', round: 2, kind: 'ask' },
  'c2-hard-day': { deck: 'couples', round: 2, kind: 'ask' },
  'c2-dream': { deck: 'couples', round: 2, kind: 'ask' },
  'c2-heard': { deck: 'couples', round: 2, kind: 'ask' },
  'c2-learned-love': { deck: 'couples', round: 2, kind: 'ask' },
  'c2-god-working': { deck: 'couples', round: 2, kind: 'ask' },
  'c2-good-week': { deck: 'couples', round: 2, kind: 'ask' },
  'c2-unsaid': { deck: 'couples', round: 2, kind: 'ask' },
  'c2-excited': { deck: 'couples', round: 2, kind: 'ask' },
  'c2-pray-more': { deck: 'couples', round: 2, kind: 'ask' },
  'c2-word-patient': { deck: 'couples', round: 2, kind: 'word' },
  'c2-word-cord': { deck: 'couples', round: 2, kind: 'word' },
  'c2-three-things': { deck: 'couples', round: 2, kind: 'do' },
  'c2-thank-god': { deck: 'couples', round: 2, kind: 'do' },
  'c2-feel-close': { deck: 'couples', round: 2, kind: 'do' },
  'c3-future-fear': { deck: 'couples', round: 3, kind: 'ask' },
  'c3-hurt': { deck: 'couples', round: 3, kind: 'ask' },
  'c3-helped-grow': { deck: 'couples', round: 3, kind: 'ask' },
  'c3-love-better': { deck: 'couples', round: 3, kind: 'ask' },
  'c3-alone': { deck: 'couples', round: 3, kind: 'ask' },
  'c3-home-feel': { deck: 'couples', round: 3, kind: 'ask' },
  'c3-see-jesus': { deck: 'couples', round: 3, kind: 'ask' },
  'c3-promise': { deck: 'couples', round: 3, kind: 'ask' },
  'c3-grace': { deck: 'couples', round: 3, kind: 'ask' },
  'c3-understand': { deck: 'couples', round: 3, kind: 'ask' },
  'c3-word-gentle': { deck: 'couples', round: 3, kind: 'word' },
  'c3-word-forgive': { deck: 'couples', round: 3, kind: 'word' },
  'c3-sorry-thanks': { deck: 'couples', round: 3, kind: 'do' },
  'c3-remember': { deck: 'couples', round: 3, kind: 'do' },
  'c3-pray-each': { deck: 'couples', round: 3, kind: 'pray' },
  'c3-pray-close': { deck: 'couples', round: 3, kind: 'pray', last: true },

  // Hustle & Heart: single young professionals.
  's1-monday': { deck: 'singles', round: 1, kind: 'ask' },
  's1-first-job': { deck: 'singles', round: 1, kind: 'ask' },
  's1-comfort-food': { deck: 'singles', round: 1, kind: 'ask' },
  's1-best-advice': { deck: 'singles', round: 1, kind: 'ask' },
  's1-friday': { deck: 'singles', round: 1, kind: 'ask' },
  's1-adult-skill': { deck: 'singles', round: 1, kind: 'ask' },
  's1-weird-job': { deck: 'singles', round: 1, kind: 'ask' },
  's1-any-job': { deck: 'singles', round: 1, kind: 'ask' },
  's1-small-win': { deck: 'singles', round: 1, kind: 'ask' },
  's1-live-abroad': { deck: 'singles', round: 1, kind: 'ask' },
  's1-bucket': { deck: 'singles', round: 1, kind: 'ask' },
  's1-home-cafe': { deck: 'singles', round: 1, kind: 'quick' },
  's1-bird-owl': { deck: 'singles', round: 1, kind: 'quick' },
  's1-promotion': { deck: 'singles', round: 1, kind: 'quick' },
  's1-travel': { deck: 'singles', round: 1, kind: 'quick' },
  's1-compliment': { deck: 'singles', round: 1, kind: 'do', solo: true },
  's2-worth': { deck: 'singles', round: 2, kind: 'ask' },
  's2-success': { deck: 'singles', round: 2, kind: 'ask' },
  's2-single': { deck: 'singles', round: 2, kind: 'ask' },
  's2-lonely': { deck: 'singles', round: 2, kind: 'ask' },
  's2-pressure': { deck: 'singles', round: 2, kind: 'ask' },
  's2-burnout': { deck: 'singles', round: 2, kind: 'ask' },
  's2-god-work': { deck: 'singles', round: 2, kind: 'ask' },
  's2-rest': { deck: 'singles', round: 2, kind: 'ask' },
  's2-advice': { deck: 'singles', round: 2, kind: 'ask' },
  's2-no-money': { deck: 'singles', round: 2, kind: 'ask' },
  's2-friendships': { deck: 'singles', round: 2, kind: 'ask' },
  's2-hope-relationship': { deck: 'singles', round: 2, kind: 'ask' },
  's2-habit': { deck: 'singles', round: 2, kind: 'ask' },
  's2-word-work': { deck: 'singles', round: 2, kind: 'word' },
  's2-word-plans': { deck: 'singles', round: 2, kind: 'word' },
  's2-helps': { deck: 'singles', round: 2, kind: 'do', solo: true },
  's2-proud': { deck: 'singles', round: 2, kind: 'do', solo: true },
  's2-great-friend': { deck: 'singles', round: 2, kind: 'do', solo: true },
  's3-on-hold': { deck: 'singles', round: 3, kind: 'ask' },
  's3-title': { deck: 'singles', round: 3, kind: 'ask' },
  's3-season': { deck: 'singles', round: 3, kind: 'ask' },
  's3-peace': { deck: 'singles', round: 3, kind: 'ask' },
  's3-give-fear': { deck: 'singles', round: 3, kind: 'ask' },
  's3-family-far': { deck: 'singles', round: 3, kind: 'ask' },
  's3-say-no': { deck: 'singles', round: 3, kind: 'ask' },
  's3-serve': { deck: 'singles', round: 3, kind: 'ask' },
  's3-full-life': { deck: 'singles', round: 3, kind: 'ask' },
  's3-keep-going': { deck: 'singles', round: 3, kind: 'ask' },
  's3-word-name': { deck: 'singles', round: 3, kind: 'word' },
  's3-word-first': { deck: 'singles', round: 3, kind: 'word' },
  's3-rest-plan': { deck: 'singles', round: 3, kind: 'do', solo: true },
  's3-god-doing': { deck: 'singles', round: 3, kind: 'do', solo: true },
  's3-pray-work': { deck: 'singles', round: 3, kind: 'pray', solo: true },
  's3-pray-close': {
    deck: 'singles',
    round: 3,
    kind: 'pray',
    solo: true,
    last: true,
  },

  // No Filter: youth and students.
  'y1-random-phone': { deck: 'youth', round: 1, kind: 'ask' },
  'y1-rewatch': { deck: 'youth', round: 1, kind: 'ask' },
  'y1-emoji': { deck: 'youth', round: 1, kind: 'ask' },
  'y1-superpower': { deck: 'youth', round: 1, kind: 'ask' },
  'y1-best-food': { deck: 'youth', round: 1, kind: 'ask' },
  'y1-repeat-song': { deck: 'youth', round: 1, kind: 'ask' },
  'y1-weird-good': { deck: 'youth', round: 1, kind: 'ask' },
  'y1-school-funny': { deck: 'youth', round: 1, kind: 'ask' },
  'y1-text': { deck: 'youth', round: 1, kind: 'ask' },
  'y1-weekend': { deck: 'youth', round: 1, kind: 'ask' },
  'y1-app': { deck: 'youth', round: 1, kind: 'ask' },
  'y1-phone-music': { deck: 'youth', round: 1, kind: 'quick' },
  'y1-famous': { deck: 'youth', round: 1, kind: 'quick' },
  'y1-time-travel': { deck: 'youth', round: 1, kind: 'quick' },
  'y1-worship-game': { deck: 'youth', round: 1, kind: 'quick' },
  'y1-two-truths': { deck: 'youth', round: 1, kind: 'do', solo: true },
  'y2-assume': { deck: 'youth', round: 2, kind: 'ask' },
  'y2-pressure': { deck: 'youth', round: 2, kind: 'ask' },
  'y2-trust': { deck: 'youth', round: 2, kind: 'ask' },
  'y2-left-out': { deck: 'youth', round: 2, kind: 'ask' },
  'y2-social': { deck: 'youth', round: 2, kind: 'ask' },
  'y2-never-asked': { deck: 'youth', round: 2, kind: 'ask' },
  'y2-look-up': { deck: 'youth', round: 2, kind: 'ask' },
  'y2-fail': { deck: 'youth', round: 2, kind: 'ask' },
  'y2-break': { deck: 'youth', round: 2, kind: 'ask' },
  'y2-adults': { deck: 'youth', round: 2, kind: 'ask' },
  'y2-god-real': { deck: 'youth', round: 2, kind: 'ask' },
  'y2-for-god': { deck: 'youth', round: 2, kind: 'ask' },
  'y2-mistake': { deck: 'youth', round: 2, kind: 'ask' },
  'y2-word-young': { deck: 'youth', round: 2, kind: 'word' },
  'y2-word-made': { deck: 'youth', round: 2, kind: 'word' },
  'y2-compliment': { deck: 'youth', round: 2, kind: 'do', solo: true },
  'y2-prayer-need': { deck: 'youth', round: 2, kind: 'do', solo: true },
  'y2-seen-god': { deck: 'youth', round: 2, kind: 'do', solo: true },
  'y3-heavy': { deck: 'youth', round: 3, kind: 'ask' },
  'y3-lonely': { deck: 'youth', round: 3, kind: 'ask' },
  'y3-life-about': { deck: 'youth', round: 3, kind: 'ask' },
  'y3-lie': { deck: 'youth', round: 3, kind: 'ask' },
  'y3-make-right': { deck: 'youth', round: 3, kind: 'ask' },
  'y3-follow': { deck: 'youth', round: 3, kind: 'ask' },
  'y3-younger': { deck: 'youth', round: 3, kind: 'ask' },
  'y3-trust': { deck: 'youth', round: 3, kind: 'ask' },
  'y3-step': { deck: 'youth', round: 3, kind: 'ask' },
  'y3-back': { deck: 'youth', round: 3, kind: 'ask' },
  'y3-word-friend': { deck: 'youth', round: 3, kind: 'word' },
  'y3-word-worry': { deck: 'youth', round: 3, kind: 'word' },
  'y3-differently': { deck: 'youth', round: 3, kind: 'do', solo: true },
  'y3-blessing': { deck: 'youth', round: 3, kind: 'do', solo: true },
  'y3-pray-pairs': { deck: 'youth', round: 3, kind: 'pray', solo: true },
  'y3-pray-close': {
    deck: 'youth',
    round: 3,
    kind: 'pray',
    solo: true,
    last: true,
  },
} as const satisfies Record<string, CardShape>;

export type CardId = keyof typeof CARDS;
type SoloOf<K extends CardId> = (typeof CARDS)[K] extends { solo: true }
  ? K
  : never;
/** The cards that read differently when someone plays alone. */
export type SoloCardId = { [K in CardId]: SoloOf<K> }[CardId];

/** Just Us is for two people, so it has no solo play. */
export const hasSolo = (deck: DeckId) => deck !== 'couples';
