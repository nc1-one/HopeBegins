import type { HelpKind } from '../2027/leaving';

/** The guided tools this page opens: /2027's, plus slow breathing. */
export type Tool = Exclude<HelpKind, 'wave'> | 'breathe';

export interface Heavy {
  id: string;
  /** What they tap: "What feels hardest about it?" */
  label: string;
  /** What the page says back, over the photo. */
  reply: string;
  /** Short and plain, so it can be prayed as it is. */
  prayer: string;
  /** The tool that comes first in the list. */
  tool: Tool;
  /** A story on the blog about the same thing. */
  story: string;
}

export const HEAVY: Heavy[] = [
  {
    id: 'money',
    label: 'Money',
    reply: 'Worrying about money is tiring.',
    prayer:
      'God, I’m worried about money. You know what’s due and what we have. Please provide for us, and help me sleep tonight. Amen.',
    tool: 'worry-time',
    story: 'debt-stress-and-anxiety',
  },
  {
    id: 'work',
    label: 'Work',
    reply: 'Work can take up your whole head.',
    prayer:
      'God, work has been heavy. Show me what to do next, and open the right door for me. Give me strength for tomorrow. Amen.',
    tool: 'one-thing',
    story: 'lost-my-job-what-now',
  },
  {
    id: 'family',
    label: 'Family',
    reply: 'It’s hard when the problem is at home.',
    prayer:
      'God, you see what happens at home. Please keep us safe and bring us peace. Show me who I can talk to. Amen.',
    tool: 'message',
    story: 'eldest-child-breadwinner-pressure',
  },
  {
    id: 'missing',
    label: 'Missing someone',
    reply: 'A new year feels different without them.',
    prayer:
      'God, I miss them. Stay close to me when the house is quiet, and help me get through tomorrow. Amen.',
    tool: 'breathe',
    story: 'grieving-a-grandparent',
  },
  {
    id: 'school',
    label: 'School or exams',
    reply: 'That’s a lot of pressure on one exam.',
    prayer:
      'God, I’m scared to fail. Help me remember what I studied, and keep me calm. Whatever the result is, stay with me. Amen.',
    tool: 'thought-check',
    story: 'failed-board-exam-what-now',
  },
  {
    id: 'health',
    label: 'Health',
    reply: 'Waiting on results is hard.',
    prayer:
      'God, please bring healing. Guide the doctors, and give us peace while we wait. Amen.',
    tool: 'breathe',
    story: 'caregiver-burnout',
  },
  {
    id: 'all',
    label: 'All of it',
    reply: 'That’s a lot to bring into a new year.',
    prayer:
      'God, I’m tired and I don’t know where to start. Help me with just today, and stay with me tonight. Amen.',
    tool: 'one-thing',
    story: 'how-to-get-back-up-again',
  },
];

/**
 * The last choice. It can mean someone is thinking of ending their life, so
 * it opens the crisis line before anything else on the page.
 */
export const NO_FUTURE = 'I can’t see myself in it';

export const TOOLS: Record<Tool, { title: string; text: string }> = {
  breathe: {
    title: 'Slow breathing',
    text: 'For when your chest feels tight.',
  },
  'one-thing': {
    title: 'One small thing',
    text: 'Pick something small enough to do today.',
  },
  'worry-time': {
    title: 'Worry time',
    text: 'Give the worry a time of day, so it isn’t midnight.',
  },
  message: {
    title: 'Text one person',
    text: 'The message is already written. Copy it and send.',
  },
  'thought-check': {
    title: 'Check the thought',
    text: 'For when your head says it will all go wrong.',
  },
  ground: {
    title: '5-4-3-2-1',
    text: 'Look around you and slow your thoughts down.',
  },
  unhook: {
    title: 'Unhook from a thought',
    text: 'For a thought that keeps coming back.',
  },
};

/** The tools everyone sees, whatever they tapped. */
export const FIRST_TOOLS: Tool[] = [
  'breathe',
  'one-thing',
  'message',
  'worry-time',
];

/** Small, cheap and possible in any January. */
export const GOOD_THINGS = [
  'Coffee with a friend',
  'A day off',
  'Breakfast with family',
  'Early walk',
  'Call someone I miss',
  'Sleep in',
  'Cook my favorite ulam',
];
