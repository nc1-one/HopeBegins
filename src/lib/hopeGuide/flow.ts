import type { VerseKey } from '@/lib/blog/verses';
import { englishPathOf } from '@/lib/intlRoutes';
import type { Lang } from '@/lib/i18n';

/*
 * Hope, your AI Coach on HopeBegins: a chat made of rules. Each feeling
 * follows the same arc, the way a coach would: name it, rate how heavy it
 * is, take one small step together right in the chat, rate it again, then
 * leave with a plan of HopeBegins steps and someone else's story. Common
 * worries ("Am I depressed?", "Is anxiety a lack of faith?") get a short,
 * honest answer and the same kind of steps. Longer talks go to Hope AI (the
 * Bonfire chat at /hope-ai). Thoughts of suicide or someone hurting them
 * always come first: the crisis lines, then a real person.
 *
 * This file is the map. The words are in copy/, one file per language.
 * What someone types is matched in understand.ts, on their own device,
 * and never sent anywhere.
 */

/** Every place in the conversation. */
export const NODES = [
  // Starting and asking again
  'hello',
  'helloNight',
  'greet',
  'feelings',
  'moreFeelings',
  'checkBack',
  'better',
  // How someone feels: each asks how heavy it is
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
  // The coaching arc after a feeling (built from the feeling and rating)
  'quickStep',
  'doBreathe',
  'doGround',
  'doOneThing',
  'doMessage',
  'afterRate',
  'compare',
  'plan',
  // Safety first
  'hopeless',
  'burden',
  'hopelessSafe',
  'crisis',
  'helpNow',
  'danger',
  // What's behind it
  'why',
  'school',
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
  // Common worries
  'concerns',
  'concernsMore',
  'cNormal',
  'cDepressed',
  'cHelp',
  'cOverthinking',
  'cCalm',
  'cPanic',
  'cFaith',
  'cTell',
  'cBadDay',
  'cSleep',
  'cMotivation',
  'cCompare',
  'cFar',
  'cFailure',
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

/** How heavy a feeling is, before and after a step. */
export const RATINGS = ['light', 'heavy', 'veryHeavy', 'tooMuch'] as const;
export type Rating = (typeof RATINGS)[number];
/** After a step started from a worry, with no rating before it. */
export const FELT = ['calmer', 'same', 'worse'] as const;
export type Felt = (typeof FELT)[number];

/** The feelings that follow the coaching arc. */
export const ARC_FEELINGS = [
  'anxious',
  'low',
  'tired',
  'alone',
  'sleep',
  'stressed',
  'lost',
  'angry',
] as const;
export type ArcFeeling = (typeof ARC_FEELINGS)[number];
export const isArcFeeling = (node: NodeId): node is ArcFeeling =>
  (ARC_FEELINGS as readonly string[]).includes(node);

/** A step done together, right in the chat. */
export type QuickStep = 'breathe' | 'ground' | 'oneThing' | 'message';
export const DO_NODE: Record<QuickStep, NodeId> = {
  breathe: 'doBreathe',
  ground: 'doGround',
  oneThing: 'doOneThing',
  message: 'doMessage',
};

/**
 * What someone can tap. Most lead to the place of the same name; a few
 * carry an answer after the colon: a rating ("quickStep:heavy"), how they
 * feel after a step ("compare:calmer"), or another way to say the same
 * thing ("crisis:yes" is "Yes, I have").
 */
export type Chip =
  | Exclude<
      NodeId,
      | 'hello'
      | 'helloNight'
      | 'greet'
      | 'checkBack'
      | 'sharing'
      | 'thanks'
      | 'fallback'
      | 'crisis'
      | 'quickStep'
      | 'afterRate'
      | 'compare'
      | 'plan'
    >
  | `quickStep:${Exclude<Rating, 'tooMuch'>}`
  | 'hopeless:tooMuch'
  | `compare:${Exclude<Rating, 'tooMuch'> | Felt}`
  | 'crisis:yes'
  | 'helpNow:skip'
  | 'hopelessSafe:safe'
  | 'handoff:else'
  | 'feelings:tell'
  | 'feelings:same'
  | 'plan:skip';

/** The chips with words of their own; ratings and "how do you feel" use shared ones. */
export type LabeledChip = Exclude<
  Chip,
  | `quickStep:${string}`
  | 'hopeless:tooMuch'
  | `compare:${string}`
  | 'doBreathe'
  | 'doGround'
  | 'doOneThing'
  | 'doMessage'
>;

export const chipTarget = (chip: Chip) => chip.split(':')[0] as NodeId;
export const chipAnswer = (chip: Chip) =>
  chip.split(':')[1] as Rating | Felt | undefined;

const RATE: Chip[] = [
  'quickStep:light',
  'quickStep:heavy',
  'quickStep:veryHeavy',
  'hopeless:tooMuch',
];
export const RATE_AGAIN: Chip[] = [
  'compare:light',
  'compare:heavy',
  'compare:veryHeavy',
  'hopeless:tooMuch',
];
export const FELT_AGAIN: Chip[] = [
  'compare:calmer',
  'compare:same',
  'compare:worse',
];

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
 * One step of a plan: where it goes on HopeBegins. "person" is an e-coach
 * in English and Taglish and the free lines in the visitor's country
 * elsewhere. The words ("Tonight: give your worries 15 minutes") are in
 * the copy.
 */
export const STEPS = {
  calm: 'anxietyPage',
  panicGuide: 'panicPage',
  thoughtCheck: 'tools',
  worryTime: 'tools',
  worryNote: 'sleepPage',
  oneThing: 'tiredPage',
  breatheTired: 'tiredPage',
  messageOne: 'alonePage',
  plan: 'plan',
  checkIn: 'checkIn',
  dailyHope: 'dailyHope',
  anxietyVerses: 'anxietyVerses',
  downVerses: 'downVerses',
  prayer: 'prayers',
  person: 'person',
  hopecasts: 'hopecasts',
  devotions: 'devotions',
  burnout: 'burnoutPage',
  lostPage: 'lostPage',
  depressedPage: 'depressedPage',
  games: 'games',
  getStarted: 'getStarted',
  helplines: 'help',
  fliptalk: 'fliptalk',
  friendGuide: 'friendGuide',
} satisfies Record<string, CardId | 'person'>;
export type StepId = keyof typeof STEPS;

export const stepFits = (id: StepId, lang: Lang) => {
  const target: CardId | 'person' = STEPS[id];
  return target === 'person' || cardFits(target, lang);
};

/**
 * Real stories from the blog, by their English address. Every one has a
 * Taglish twin and a version adapted for France, Germany, Latin America
 * and Korea, so the link always opens it in the page's language.
 */
export const STORIES = {
  overthinking: 'stop-overthinking-at-night',
  panic: 'first-panic-attack-jeepney',
  farFromHome: 'ofw-loneliness-homesick',
  newCity: 'lonely-in-a-new-city',
  failedExam: 'failed-board-exam-what-now',
  thesis: 'college-stress-thesis',
  lostJob: 'lost-my-job-what-now',
  nightShift: 'tired-of-my-job-night-shift',
  breadwinner: 'eldest-child-breadwinner-pressure',
  breakup: 'how-to-move-on-after-a-breakup',
  grief: 'grieving-a-grandparent',
  noMotivation: 'no-motivation-for-anything',
  comparing: 'stop-comparing-yourself-social-media',
  debt: 'debt-stress-and-anxiety',
  godFar: 'when-god-feels-far',
  prayWords: 'how-to-pray-when-you-cant-find-the-words',
  givingUp: 'when-you-feel-like-giving-up',
  startOver: 'how-to-start-over-in-life',
  socialAnxiety: 'social-anxiety-small-steps',
} as const;
export type StoryId = keyof typeof STORIES;

/** Each feeling's step to do together, its plan and a story like theirs. */
export const ARC: Record<
  ArcFeeling,
  { quick: QuickStep; steps: StepId[]; story: StoryId }
> = {
  anxious: {
    quick: 'breathe',
    steps: ['calm', 'thoughtCheck', 'worryTime', 'plan', 'checkIn'],
    story: 'socialAnxiety',
  },
  low: {
    quick: 'oneThing',
    steps: ['oneThing', 'messageOne', 'depressedPage', 'plan', 'checkIn'],
    story: 'noMotivation',
  },
  tired: {
    quick: 'breathe',
    steps: ['breatheTired', 'oneThing', 'hopecasts', 'plan', 'prayer'],
    story: 'nightShift',
  },
  alone: {
    quick: 'message',
    steps: ['messageOne', 'person', 'prayer', 'fliptalk', 'checkIn'],
    story: 'newCity',
  },
  sleep: {
    quick: 'breathe',
    steps: ['worryNote', 'worryTime', 'hopecasts', 'checkIn'],
    story: 'overthinking',
  },
  stressed: {
    quick: 'breathe',
    steps: ['burnout', 'oneThing', 'plan', 'checkIn'],
    story: 'breadwinner',
  },
  lost: {
    quick: 'oneThing',
    steps: ['lostPage', 'oneThing', 'plan', 'getStarted'],
    story: 'startOver',
  },
  angry: {
    quick: 'breathe',
    steps: ['thoughtCheck', 'games', 'prayer', 'plan'],
    story: 'breadwinner',
  },
};

/**
 * Something Hope shows besides words: the crisis lines, a way to a person
 * or to Hope AI, a verse, a prayer, or a step done right in the chat.
 */
export type Show =
  | 'crisis'
  | 'crisisNote'
  | 'person'
  | 'handoff'
  | 'verse'
  | 'prayer'
  | QuickStep;

export interface GuideNode {
  /** Pages that help here, in order. */
  cards?: CardId[];
  /** A numbered plan of HopeBegins steps. */
  steps?: StepId[];
  /** Someone else's story, from the blog. */
  story?: StoryId;
  show?: Show;
  /** A step Hope offers to do together now, as the first choice. */
  offer?: QuickStep;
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
  'concerns',
  'faq',
  'helpNow',
];

// After a plan: what's behind it, a verse, a longer talk, a person.
const NEXT: Chip[] = ['why', 'verse', 'handoff', 'person', 'feelings'];
// After a cause: talking it through comes first.
const TALK: Chip[] = ['handoff', 'verse', 'person', 'feelings'];
// After an answer to a worry.
const WORRY: Chip[] = ['concerns', 'handoff', 'person', 'feelings:tell'];
// After an answer to a question.
const ASK: Chip[] = ['faq', 'concerns', 'feelings:tell'];

/**
 * The places with fixed choices. quickStep, afterRate, compare and plan
 * are built from the feeling and rating (see coachTurn in HopeGuide.tsx),
 * so their choices here are a fallback.
 */
export const FLOW: Record<NodeId, GuideNode> = {
  hello: { choices: START },
  helloNight: { choices: START },
  greet: { choices: START },
  feelings: { choices: START.filter((choice) => choice !== 'helpNow') },
  moreFeelings: {
    choices: ['lost', 'angry', 'unsure', 'concerns', 'handoff'],
  },
  checkBack: {
    choices: ['better', 'feelings:same', 'concerns', 'handoff'],
  },
  better: { steps: ['checkIn', 'dailyHope'], choices: ['concerns', 'faq'] },

  anxious: { verse: 'php-4-6-7', choices: RATE },
  low: { verse: 'psa-34-18', choices: RATE },
  tired: { verse: 'mat-11-28-30', choices: RATE },
  alone: { verse: 'isa-41-10', choices: RATE },
  sleep: { verse: 'mat-6-34', choices: RATE },
  stressed: { verse: 'isa-40-31', choices: RATE },
  lost: { verse: 'lam-3-22-23', choices: RATE },
  angry: { verse: 'jhn-14-27', choices: RATE },
  unsure: {
    cards: ['checkIn'],
    verse: '1pe-5-7',
    choices: ['anxious', 'low', 'tired', 'alone', 'angry', 'handoff'],
  },
  okay: {
    steps: ['checkIn', 'dailyHope', 'devotions', 'prayer'],
    verse: 'lam-3-22-23',
    choices: ['friend', 'faqGive', 'concerns', 'verse'],
  },

  quickStep: { choices: ['plan:skip'] },
  doBreathe: { show: 'breathe', choices: [] },
  doGround: { show: 'ground', choices: [] },
  doOneThing: { show: 'oneThing', choices: [] },
  doMessage: { show: 'message', choices: [] },
  afterRate: { choices: FELT_AGAIN },
  compare: { choices: NEXT },
  plan: { choices: NEXT },

  // Asking directly about suicide doesn't put the idea in someone's head
  // (WHO, Preventing suicide: a global imperative, 2014). Every answer
  // leads to help.
  hopeless: {
    verse: 'heb-6-19',
    choices: ['crisis:yes', 'hopelessSafe', 'helpNow:skip'],
  },
  burden: {
    verse: 'psa-34-18',
    choices: ['crisis:yes', 'hopelessSafe', 'helpNow:skip'],
  },
  hopelessSafe: {
    steps: ['getStarted', 'person', 'plan', 'prayer'],
    story: 'givingUp',
    verse: 'heb-6-19',
    choices: ['why', 'verse', 'handoff', 'concerns'],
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
      'school',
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
  school: {
    steps: ['oneThing', 'worryTime', 'plan'],
    story: 'thesis',
    verse: 'isa-40-31',
    choices: TALK,
  },
  work: {
    steps: ['burnout', 'oneThing', 'plan'],
    story: 'nightShift',
    verse: 'mat-11-28-30',
    choices: TALK,
  },
  family: {
    steps: ['prayer', 'messageOne', 'person'],
    story: 'breadwinner',
    verse: 'psa-46-1',
    choices: TALK,
  },
  heart: {
    steps: ['prayer', 'oneThing', 'messageOne'],
    story: 'breakup',
    verse: 'psa-147-3',
    choices: TALK,
  },
  money: {
    steps: ['plan', 'worryTime', 'prayer'],
    story: 'debt',
    verse: 'mat-6-34',
    choices: TALK,
  },
  health: {
    steps: ['worryTime', 'calm', 'person'],
    verse: 'isa-41-10',
    choices: TALK,
  },
  grief: {
    steps: ['prayer', 'person', 'hopecasts'],
    story: 'grief',
    verse: 'psa-34-18',
    choices: TALK,
  },
  faith: {
    steps: ['devotions', 'getStarted', 'prayer'],
    story: 'godFar',
    verse: 'psa-42-11',
    choices: TALK,
  },

  verse: { show: 'verse', choices: ['prayNow', 'handoff', 'feelings'] },
  prayNow: {
    show: 'prayer',
    steps: ['prayer', 'getStarted'],
    story: 'prayWords',
    choices: ['handoff', 'feelings'],
  },

  handoff: { show: 'handoff', choices: ['person', 'feelings'] },
  sharing: { show: 'handoff', choices: ['person', 'feelings'] },
  person: { show: 'person', choices: ['handoff', 'feelings'] },

  concerns: {
    choices: [
      'cNormal',
      'cDepressed',
      'cHelp',
      'cOverthinking',
      'cCalm',
      'cPanic',
      'cFaith',
      'concernsMore',
    ],
  },
  concernsMore: {
    choices: [
      'burden',
      'cTell',
      'cBadDay',
      'cSleep',
      'cMotivation',
      'cCompare',
      'cFar',
      'cFailure',
    ],
  },
  cNormal: {
    steps: ['checkIn', 'person', 'plan'],
    verse: 'psa-34-18',
    choices: WORRY,
  },
  cDepressed: {
    steps: ['depressedPage', 'person', 'checkIn', 'plan'],
    verse: 'psa-42-11',
    choices: WORRY,
  },
  cHelp: {
    show: 'crisisNote',
    steps: ['helplines', 'person', 'plan'],
    choices: WORRY,
  },
  cOverthinking: {
    offer: 'breathe',
    steps: ['worryTime', 'thoughtCheck', 'worryNote', 'games'],
    story: 'overthinking',
    verse: 'php-4-6-7',
    choices: WORRY,
  },
  cCalm: {
    offer: 'breathe',
    steps: ['calm', 'games', 'checkIn'],
    verse: 'jhn-14-27',
    choices: WORRY,
  },
  cPanic: {
    offer: 'ground',
    steps: ['panicGuide', 'calm', 'person'],
    story: 'panic',
    verse: 'psa-56-3',
    choices: WORRY,
  },
  cFaith: {
    steps: ['devotions', 'getStarted', 'prayer', 'person'],
    story: 'godFar',
    verse: 'psa-34-18',
    choices: ['verse', ...WORRY],
  },
  cTell: {
    offer: 'message',
    steps: ['messageOne', 'fliptalk', 'person'],
    verse: 'gal-5-13',
    choices: WORRY,
  },
  cBadDay: {
    offer: 'oneThing',
    steps: ['calm', 'oneThing', 'messageOne', 'checkIn', 'prayer'],
    verse: 'lam-3-22-23',
    choices: WORRY,
  },
  cSleep: {
    offer: 'breathe',
    steps: ['worryNote', 'hopecasts', 'checkIn'],
    story: 'overthinking',
    verse: 'mat-6-34',
    choices: WORRY,
  },
  cMotivation: {
    offer: 'oneThing',
    steps: ['oneThing', 'plan', 'checkIn'],
    story: 'noMotivation',
    verse: 'isa-40-31',
    choices: WORRY,
  },
  cCompare: {
    steps: ['thoughtCheck', 'devotions', 'checkIn'],
    story: 'comparing',
    verse: 'psa-46-1',
    choices: WORRY,
  },
  cFar: {
    offer: 'message',
    steps: ['messageOne', 'prayer', 'hopecasts', 'checkIn'],
    story: 'farFromHome',
    verse: 'isa-41-10',
    choices: WORRY,
  },
  cFailure: {
    offer: 'oneThing',
    steps: ['oneThing', 'plan', 'getStarted'],
    story: 'failedExam',
    verse: '2co-4-8-9',
    choices: WORRY,
  },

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

  thanks: { choices: ['feelings:tell', 'concerns', 'faq'] },
  fallback: { choices: ['handoff', 'feelings:tell', 'concerns', 'faq'] },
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
