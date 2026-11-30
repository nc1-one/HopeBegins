import type { VerseKey } from '@/lib/blog/verses';
import { englishPathOf } from '@/lib/intlRoutes';
import type { Lang } from '@/lib/i18n';

/*
 * Hope, the HopeBegins guide: a chat made of rules, with no AI behind it.
 * It asks how someone feels, points them to the page or tool that fits,
 * answers the common questions, and passes longer talks to Hope AI (the
 * Bonfire chat at /hope-ai). Thoughts of suicide or someone hurting them
 * always come first: the crisis lines, then a real person.
 *
 * This file is the map: what Hope says next after each choice. The words
 * are in copy/, one file per language. What someone types is matched in
 * understand.ts, on their own device, and never sent anywhere.
 */

/** Every place in the conversation. */
export const NODES = [
  // Starting and asking again
  'hello',
  'greet',
  'feelings',
  'moreFeelings',
  'checkBack',
  'better',
  // How someone feels
  'anxious',
  'low',
  'tired',
  'alone',
  'sleep',
  'stressed',
  'lost',
  'angry',
  'unsure',
  'okay',
  // Safety first
  'hopeless',
  'hopelessSafe',
  'crisis',
  'helpNow',
  'danger',
  // What's behind it
  'why',
  'work',
  'family',
  'heart',
  'money',
  'health',
  'grief',
  'faith',
  // Faith
  'verse',
  'prayNow',
  // Someone to talk to
  'handoff',
  'sharing',
  'person',
  // Questions about HopeBegins
  'faq',
  'faqMore',
  'faqWhat',
  'faqFree',
  'faqPrivate',
  'faqAccount',
  'faqAi',
  'faqPray',
  'faqFaith',
  'faqTherapy',
  'friend',
  'faqGive',
  'faqDailyHope',
  'faqPlan',
  'faqCheckIn',
  'faqTour',
  'faqLanguages',
  // Small talk
  'thanks',
  'fallback',
] as const;
export type NodeId = (typeof NODES)[number];

/**
 * A choice is the place it leads to, or that place with a different label
 * where the same place is reached by another answer ("crisis:yes" is "Yes,
 * I have" after Hope asks about thoughts of suicide).
 */
export const VARIANTS = [
  'crisis:yes',
  'helpNow:skip',
  'hopelessSafe:safe',
  'handoff:else',
  'feelings:tell',
  'feelings:same',
] as const;
export type ChoiceKey = NodeId | (typeof VARIANTS)[number];

/** The choices someone can tap. The rest are reached only by typing or by Hope. */
export type Chip = Exclude<
  ChoiceKey,
  'hello' | 'greet' | 'checkBack' | 'sharing' | 'thanks' | 'fallback' | 'crisis'
>;

export const choiceTarget = (choice: Chip) => choice.split(':')[0] as NodeId;

/** The pages Hope can point to, by their English address. */
export const CARDS = {
  anxietyPage: { href: '/how-to-calm-anxiety' },
  panicPage: { href: '/panic-attack-what-to-do' },
  anxietyVerses: { href: '/bible-verses-for-anxiety' },
  depressedPage: { href: '/i-feel-depressed' },
  downVerses: { href: '/bible-verses-when-you-feel-down' },
  tiredPage: { href: '/tired-of-everything' },
  alonePage: { href: '/i-feel-alone' },
  sleepPage: { href: '/cant-sleep-overthinking' },
  burnoutPage: { href: '/burnout' },
  lostPage: { href: '/i-feel-lost' },
  getStarted: { href: '/get-started' },
  tools: { href: '/tools' },
  plan: { href: '/action-plan' },
  checkIn: { href: '/check-in' },
  prayers: { href: '/prayers' },
  dailyHope: { href: '/daily-hope' },
  hopecasts: { href: '/hopecasts' },
  // The devotionals are in English, so only English and Taglish get them.
  devotions: { href: '/devotions', langs: ['en', 'tl'] },
  stories: { href: '/blog' },
  games: { href: '/laro-muna' },
  fliptalk: { href: '/fliptalk' },
  friendGuide: { href: '/what-to-say-to-a-depressed-friend' },
  give: { href: '/give-hope' },
  volunteer: { href: '/give-hope#time' },
  approach: { href: '/our-approach' },
  privacy: { href: '/privacy' },
  help: { href: '/help' },
} satisfies Record<string, { href: string; langs?: Lang[] }>;
export type CardId = keyof typeof CARDS;

export const cardFits = (id: CardId, lang: Lang) => {
  const card: { href: string; langs?: Lang[] } = CARDS[id];
  return !card.langs || card.langs.includes(lang);
};

/**
 * Something Hope shows besides words: the crisis lines, a way to a real
 * person, the way to Hope AI, a verse or a short prayer.
 */
export type Show =
  | 'crisis'
  | 'crisisNote'
  | 'person'
  | 'handoff'
  | 'verse'
  | 'prayer';

export interface GuideNode {
  /** Pages that help here, in order. */
  cards?: CardId[];
  show?: Show;
  /** What someone can tap next. */
  choices: Chip[];
  /** The verse "A Bible verse for this" shows after this point. */
  verse?: VerseKey;
}

const START: Chip[] = [
  'anxious',
  'low',
  'tired',
  'alone',
  'sleep',
  'stressed',
  'hopeless',
  'okay',
  'moreFeelings',
  'faq',
  'helpNow',
];

// After a feeling: what's behind it, a verse, a longer talk, a person.
const NEXT: Chip[] = ['why', 'verse', 'handoff', 'person', 'feelings'];
// After a cause: talking it through comes first.
const TALK: Chip[] = ['handoff', 'verse', 'person', 'feelings'];
// After an answer to a question.
const ASK: Chip[] = ['faq', 'feelings:tell'];

export const FLOW: Record<NodeId, GuideNode> = {
  hello: { choices: START },
  greet: { choices: START },
  feelings: { choices: START.filter((choice) => choice !== 'helpNow') },
  moreFeelings: {
    choices: ['lost', 'angry', 'unsure', 'handoff', 'feelings'],
  },
  checkBack: {
    choices: ['better', 'feelings:same', 'handoff', 'faq'],
  },
  better: { cards: ['checkIn'], choices: ['faq', 'feelings'] },

  anxious: {
    cards: ['anxietyPage', 'panicPage', 'anxietyVerses'],
    verse: 'php-4-6-7',
    choices: NEXT,
  },
  low: {
    cards: ['depressedPage', 'downVerses', 'checkIn'],
    verse: 'psa-34-18',
    choices: NEXT,
  },
  tired: {
    cards: ['tiredPage', 'tools', 'hopecasts'],
    verse: 'mat-11-28-30',
    choices: NEXT,
  },
  alone: {
    cards: ['alonePage', 'prayers'],
    show: 'person',
    verse: 'isa-41-10',
    choices: ['why', 'verse', 'handoff', 'feelings'],
  },
  sleep: {
    cards: ['sleepPage', 'tools', 'hopecasts'],
    verse: 'mat-6-34',
    choices: NEXT,
  },
  stressed: {
    cards: ['burnoutPage', 'plan', 'tools'],
    verse: 'isa-40-31',
    choices: NEXT,
  },
  lost: {
    cards: ['lostPage', 'plan', 'getStarted'],
    verse: 'lam-3-22-23',
    choices: NEXT,
  },
  angry: { cards: ['tools'], verse: 'jhn-14-27', choices: NEXT },
  unsure: {
    cards: ['checkIn'],
    verse: '1pe-5-7',
    choices: ['anxious', 'low', 'tired', 'alone', 'angry', 'handoff'],
  },
  okay: {
    cards: ['checkIn', 'dailyHope', 'devotions'],
    verse: 'lam-3-22-23',
    choices: ['friend', 'faqGive', 'verse', 'faq'],
  },

  // Asking directly about suicide doesn't put the idea in someone's head
  // (WHO, Preventing suicide: a global imperative, 2014). Every answer
  // leads to help.
  hopeless: {
    verse: 'heb-6-19',
    choices: ['crisis:yes', 'hopelessSafe', 'helpNow:skip'],
  },
  hopelessSafe: {
    cards: ['getStarted', 'plan'],
    verse: 'heb-6-19',
    choices: ['person', 'handoff', 'why', 'verse'],
  },
  // No Hope AI here: it can't help in an emergency. People first.
  crisis: {
    show: 'crisis',
    verse: 'psa-34-18',
    choices: ['hopelessSafe:safe', 'prayNow'],
  },
  helpNow: {
    show: 'crisis',
    verse: 'psa-46-1',
    choices: ['hopelessSafe:safe', 'feelings'],
  },
  danger: {
    show: 'crisis',
    verse: 'psa-46-1',
    choices: ['hopelessSafe:safe', 'prayNow'],
  },

  why: {
    choices: [
      'work',
      'family',
      'heart',
      'money',
      'health',
      'grief',
      'faith',
      'danger',
      'handoff:else',
    ],
  },
  work: {
    cards: ['burnoutPage', 'plan'],
    verse: 'isa-40-31',
    choices: TALK,
  },
  family: { cards: ['prayers'], verse: 'psa-46-1', choices: TALK },
  heart: {
    cards: ['stories', 'prayers'],
    verse: 'psa-147-3',
    choices: TALK,
  },
  money: { cards: ['plan', 'tools'], verse: 'mat-6-34', choices: TALK },
  health: { cards: ['tools'], verse: 'isa-41-10', choices: TALK },
  grief: {
    cards: ['prayers', 'stories'],
    verse: 'psa-34-18',
    choices: TALK,
  },
  faith: {
    cards: ['devotions', 'getStarted', 'prayers'],
    verse: 'psa-42-11',
    choices: TALK,
  },

  verse: { show: 'verse', choices: ['prayNow', 'handoff', 'feelings'] },
  prayNow: {
    show: 'prayer',
    cards: ['prayers', 'getStarted'],
    choices: ['handoff', 'feelings'],
  },

  handoff: { show: 'handoff', choices: ['person', 'feelings'] },
  sharing: { show: 'handoff', choices: ['person', 'feelings'] },
  person: { show: 'person', choices: ['handoff', 'feelings'] },

  faq: {
    choices: [
      'faqWhat',
      'faqFree',
      'faqPrivate',
      'person',
      'faqAi',
      'faqPray',
      'faqFaith',
      'faqMore',
    ],
  },
  faqMore: {
    choices: [
      'faqAccount',
      'faqTherapy',
      'friend',
      'faqGive',
      'faqDailyHope',
      'faqPlan',
      'faqCheckIn',
      'faqTour',
      'faqLanguages',
    ],
  },
  faqWhat: { cards: ['approach'], choices: ASK },
  faqFree: { cards: ['tools', 'give'], choices: ASK },
  faqPrivate: { cards: ['privacy'], choices: ASK },
  faqAccount: { cards: ['tools', 'plan'], choices: ASK },
  faqAi: { show: 'handoff', choices: ['person', ...ASK] },
  faqPray: { cards: ['prayers', 'getStarted'], choices: ['prayNow', ...ASK] },
  faqFaith: { cards: ['approach', 'devotions'], choices: ASK },
  faqTherapy: { cards: ['help', 'approach'], choices: ['person', ...ASK] },
  friend: {
    show: 'crisisNote',
    cards: ['friendGuide', 'fliptalk', 'prayers'],
    choices: ASK,
  },
  faqGive: { cards: ['give', 'volunteer'], choices: ASK },
  faqDailyHope: { cards: ['dailyHope'], choices: ASK },
  faqPlan: { cards: ['plan'], choices: ASK },
  faqCheckIn: { cards: ['checkIn'], choices: ASK },
  faqTour: {
    cards: ['tools', 'games', 'fliptalk', 'hopecasts', 'devotions', 'stories'],
    choices: ASK,
  },
  faqLanguages: { choices: ASK },

  thanks: { choices: ['feelings:tell', 'faq'] },
  fallback: { choices: ['handoff', 'feelings:tell', 'faq'] },
};

/**
 * Pages where Hope's button stays out of the way: forms, sign-in, the
 * games and the plan's questions, and /hope-ai, which is the chat itself.
 * By English address, so /fr/prayers counts as /prayers.
 */
const HIDDEN = [
  '/admin',
  '/carrier',
  '/login',
  '/forgot-password',
  '/reset-password',
  '/check-in',
  '/prayers',
  '/daily-hope',
  '/give-hope',
  '/be-carrier',
  '/hope-ai',
  '/action-plan',
  '/get-started',
  '/laro-muna',
  '/fliptalk',
];

export const guideHiddenOn = (pathname: string) => {
  const english = englishPathOf(pathname);
  return HIDDEN.some(
    (path) => english === path || english.startsWith(`${path}/`)
  );
};
