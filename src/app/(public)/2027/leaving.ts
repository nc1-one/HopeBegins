import type { ToolKind } from '@/components/tools/ToolExercise';

/** A guided tool this page can open: the site's own, plus the urge wave. */
export type HelpKind =
  | Extract<
      ToolKind,
      | 'thought-check'
      | 'unhook'
      | 'ground'
      | 'worry-time'
      | 'message'
      | 'one-thing'
    >
  | 'wave';

/** A photo, and the part to keep when it is cropped (percent from left, top). */
export interface Photo {
  src: string;
  at: [number, number];
}
export const sitePhoto = (id: string, x = 50, y = 50): Photo => ({
  src: `/assets/images/photos/${id}.jpg`,
  at: [x, y],
});

export interface Leaving {
  id: string;
  /** What gets crossed out. Short enough for one line on a small phone. */
  text: string;
  /** Finishes "2027 is the year I …". */
  year: string;
  photo: Photo;
  /** Three things to do instead, small enough to start tonight. */
  instead: [string, string, string];
  help: HelpKind;
}

export const LEAVING: Leaving[] = [
  {
    id: 'scrolling',
    text: 'Scrolling till 2 a.m.',
    year: 'sleep',
    photo: sitePhoto('sleep-morning-rest', 45, 45),
    instead: [
      'Charge my phone across the room',
      'Stop at 11, even mid-video',
      'Read two pages instead',
    ],
    help: 'wave',
  },
  {
    id: 'yes',
    text: 'Saying yes to everyone',
    year: 'say no',
    photo: sitePhoto('tired-hammock-beach', 80, 62),
    instead: [
      'Say “Let me check first”',
      'Keep one evening for myself',
      'Say no once a week',
    ],
    help: 'thought-check',
  },
  {
    id: 'profile',
    text: 'Checking their profile',
    year: 'move on',
    photo: sitePhoto('morning-baguio', 50, 66),
    instead: [
      'Mute them today',
      'Text a friend instead',
      'Archive our old chat',
    ],
    help: 'wave',
  },
  {
    id: 'comparing',
    text: 'Comparing my life to theirs',
    year: 'log off',
    photo: sitePhoto('alone-garden-bench', 60, 30),
    instead: [
      'Mute three accounts',
      'Write down one good thing a night',
      'Say congrats, then log off',
    ],
    help: 'unhook',
  },
  {
    id: 'family',
    text: 'Being too busy for family',
    year: 'come home early',
    photo: sitePhoto('care-lola', 50, 30),
    instead: [
      'Call home every Sunday',
      'Eat with them once a week',
      'Keep my phone off the table',
    ],
    help: 'one-thing',
  },
  {
    id: 'money',
    text: 'Worrying about money at night',
    year: 'save first',
    photo: sitePhoto('morning-pandesal', 55, 60),
    instead: [
      'Worry at 5 p.m., not at midnight',
      'List what’s due every Sunday',
      'Set aside ₱20 a day',
    ],
    help: 'worry-time',
  },
  {
    id: 'blaming',
    text: 'Blaming myself for everything',
    year: 'go easy on me',
    photo: sitePhoto('sleep-morning-cat', 45, 45),
    instead: [
      'Ask what I’d tell a friend',
      'Write one thing I did right',
      'Say sorry once, not ten times',
    ],
    help: 'thought-check',
  },
  {
    id: 'fine',
    text: 'Pretending I’m fine',
    year: 'ask for help',
    photo: sitePhoto('talk-friends-lake', 60, 45),
    instead: [
      'Tell one person the truth',
      'Say “I’m tired” out loud',
      'Ask for help with one thing',
    ],
    help: 'message',
  },
];

/** What someone typed themselves. It never leaves their phone. */
export const ownLeaving = (text: string): Leaving => ({
  id: 'own',
  text,
  year: 'start fresh',
  photo: sitePhoto('hope-sunrise', 40, 80),
  instead: [
    'Ask a friend to check on me',
    'Start with ten minutes a day',
    'Mark each day I did it',
  ],
  help: 'one-thing',
});

export const MAX_PICKS = 3;
export const OWN_LENGTH = 28;

export const HELP: Record<HelpKind, { title: string; text: string }> = {
  wave: {
    title: 'Ride out the urge',
    text: 'For the moment you want to check it again.',
  },
  'thought-check': {
    title: 'Check the thought',
    text: 'For when your head says it’s all on you.',
  },
  unhook: {
    title: 'Unhook from a thought',
    text: 'For when everyone else looks ahead of you.',
  },
  ground: {
    title: '5-4-3-2-1',
    text: 'Gets you out of the argument and back in the room.',
  },
  'worry-time': {
    title: 'Worry time',
    text: 'Give the worry a time of day, so it isn’t midnight.',
  },
  message: {
    title: 'Text one person',
    text: 'The message is already written. Copy it and send.',
  },
  'one-thing': {
    title: 'One small thing',
    text: 'Pick something small enough to do today.',
  },
};

/*
 * "What are you leaving in 2026?" can also be answered by someone who is
 * thinking of ending their life. The site's own crisis check looks for the
 * usual words; these are the answers that only worry us as an answer to
 * this question. Showing the crisis line to someone who meant something
 * else costs little.
 */
const LEAVING_LIFE =
  /\b(my|this|the)\s+(life|world|body)\b|^\s*(life|living|existing|breathing|everyone|everybody|everything|me|myself|all of it)\s*$/i;

export async function needsCrisisLine(text: string) {
  if (LEAVING_LIFE.test(text)) return true;
  const { understand } = await import('@/lib/hopeGuide/understand');
  const answer = understand(text);
  return answer === 'crisis' || answer === 'danger';
}
