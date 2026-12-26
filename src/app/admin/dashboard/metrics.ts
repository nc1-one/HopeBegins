import { TAGLISH_TO_ENGLISH } from '@/lib/intlRoutes.generated';
import { FREEDOM_META, freedomKey } from '@/lib/freedom/meta';
import { FREEDOM_SLUGS, type FreedomSlug } from '@/lib/freedom/types';

/*
 * Every number on the dashboard and in the PDF report, defined once, from
 * the site's anonymous counts (analyticsService says how each is recorded).
 * Each works on one language's counts or on every language's, with the
 * language already taken out of the names (clickLanguages).
 */

export type Totals = Record<string, number>;

export const count = (t: Totals, name: string) => t[name] ?? 0;

export const sumWhere = (t: Totals, test: (name: string) => boolean) =>
  Object.entries(t).reduce(
    (total, [name, n]) => (test(name) ? total + n : total),
    0
  );

export const startingWith = (t: Totals, prefix: string) =>
  sumWhere(t, (name) => name.startsWith(prefix));

/**
 * A count recorded first on its own, then with a detail on the end:
 * "plan_tool_add", later "plan_tool_add_breathe".
 */
export const withDetails = (t: Totals, base: string) =>
  count(t, base) + startingWith(t, `${base}_`);

export const percent = (part: number, whole: number) =>
  whole ? `${Math.round((part / whole) * 100)}%` : '–';

/** A share, or "2 of 5" while there are too few for a percentage to mean much. */
export const share = (part: number, whole: number) =>
  whole >= 10 ? percent(part, whole) : whole ? `${part} of ${whole}` : '–';

/** The calming tools, by the name their counts use. */
export const TOOLS = [
  { kind: 'breathe', label: 'Slow breathing' },
  { kind: 'ground', label: '5-4-3-2-1 grounding' },
  { kind: 'one-thing', label: 'One small thing' },
  { kind: 'worry-time', label: 'Worry time' },
  { kind: 'unhook', label: 'Unhook from a heavy thought' },
  { kind: 'thought-check', label: 'Thought check' },
  { kind: 'reasons', label: 'Reasons to keep going' },
  { kind: 'urge', label: 'Ride the wave (urges)' },
] as const;

export const GAMES = [
  { kind: 'game', label: 'Find the pair' },
  { kind: 'kite', label: 'Saranggola (the kite game)' },
  { kind: 'mission', label: 'The trip' },
  { kind: 'talk', label: 'FlipTalk (talk cards)' },
] as const;

/** Where a tool was opened, as its counts end ("tool_breathe_start_menu"). */
export const TOOL_SOURCES = [
  { source: 'feeling', label: 'A feeling page' },
  { source: 'menu', label: '"Calm down now" in the menu' },
  { source: 'home', label: 'Home page, returning visitors' },
  { source: 'plan', label: 'The plan' },
  { source: 'checkin', label: 'The daily check-in' },
  { source: 'page', label: 'Tools page and game pages' },
  { source: 'freedom', label: 'Freedom, the 21-day paths' },
  { source: '2027', label: 'The 2027 page (New Year ads)' },
  { source: 'hopeful2027', label: 'The Hopeful 2027 page (New Year ads)' },
] as const;

/**
 * A tool's count from one place, or from everywhere when source is left
 * out, including the first days before tools noted where they were used.
 */
export const toolCount = (
  t: Totals,
  kind: string,
  step: 'start' | 'done' | 'stop' | 'checked' | 'short' | 'later' | 'add',
  source?: string
) =>
  source
    ? count(t, `tool_${kind}_${step}_${source}`)
    : withDetails(t, `tool_${kind}_${step}`);

const allTools = (t: Totals, step: 'start' | 'done', source?: string) =>
  TOOLS.reduce((sum, tool) => sum + toolCount(t, tool.kind, step, source), 0);

export interface Metric {
  label: string;
  /** What it counts, in a line, when the label isn't enough. */
  help?: string;
  value: (t: Totals) => number;
  /** Languages whose pages have it; elsewhere it shows as –, not 0. */
  onlyIn?: readonly string[];
}

/** The numbers the dashboard leads with, and the rows of By language. */
export const METRICS = {
  visits: {
    label: 'Visits',
    help: 'One per visit (a browser session), counted since 31 October 2026.',
    value: (t) => startingWith(t, 'country_'),
  },
  pagesViewed: {
    label: 'Pages viewed',
    help: 'Each page counts once per visit.',
    value: (t) => startingWith(t, 'visit_'),
  },
  homeVisits: {
    label: 'Home page visits',
    value: (t) => count(t, 'visit_home'),
  },
  feelingVisits: {
    label: 'Feeling page visits',
    help: 'Pages people find by searching how they feel.',
    value: (t) => startingWith(t, 'visit_feeling_'),
  },
  storyReads: {
    label: 'Blog stories read',
    value: (t) => startingWith(t, 'visit_story_'),
  },
  thatsMe: {
    label: 'Tapped "That\'s me"',
    help: 'The old "Not okay today?" button. The home page now shows the feelings straight away, so taps count under each feeling.',
    value: (t) => count(t, 'looking_for_hope'),
  },
  toolsStarted: {
    label: 'Calming tools started',
    value: (t) => allTools(t, 'start'),
  },
  toolsFinished: {
    label: 'Calming tools finished',
    value: (t) => allTools(t, 'done'),
  },
  gamesPlayed: {
    label: 'Games played',
    value: (t) =>
      GAMES.reduce((sum, game) => sum + toolCount(t, game.kind, 'start'), 0),
  },
  checkins: {
    label: 'Daily check-ins done',
    value: (t) => count(t, 'checkin_done'),
  },
  crisisTaps: {
    label: 'Crisis line taps',
    help: 'Calls started from the crisis button in the header, a crisis card or the Help page.',
    value: (t) =>
      count(t, 'header_crisis_call') +
      count(t, 'crisis_call') +
      count(t, 'help_call'),
  },
  helpVisits: {
    label: 'Help page visits',
    value: (t) => count(t, 'visit_help'),
  },
  ecoach: {
    label: 'E-coach taps',
    help: 'English and Taglish pages only. Includes "Talk to an e-coach now" in the next-step block on feeling pages.',
    value: (t) =>
      startingWith(t, 'ecoach_') + startingWith(t, 'next_step_person_'),
    onlyIn: ['en', 'tl', 'before'],
  },
  warRoom: {
    label: 'Opened Prayer War Room',
    value: (t) => count(t, 'war_room'),
  },
  planStarted: {
    label: 'Plan check-ins started',
    help: 'The 9 questions that make a plan.',
    value: (t) => count(t, 'plan_start'),
  },
  plansMade: {
    label: 'Plans made',
    value: (t) => count(t, 'plan_done'),
  },
  plansEmailed: {
    label: 'Plans emailed',
    value: (t) => count(t, 'plan_email'),
  },
  checkInEmails: {
    label: 'Asked for check-in emails',
    value: (t) => count(t, 'plan_check_in'),
  },
  daysTicked: {
    label: 'Plan days ticked',
    help: '"Done today" or a day on the 4-week grid.',
    value: (t) =>
      withDetails(t, 'plan_today_done') + startingWith(t, 'plan_grid_tick_'),
  },
  weeklyCheckIns: {
    label: 'Weekly check-ins',
    help: 'Took the plan check-in again.',
    value: (t) => count(t, 'plan_check_in_again'),
  },
  fourWeeks: {
    label: 'Reached the end of 4 weeks',
    value: (t) => count(t, 'plan_finish_start'),
  },
  hopeCards: {
    label: 'Hope Cards made',
    value: (t) => count(t, 'plan_hope_card_made'),
  },
  monthly: {
    label: 'Monthly check-ins',
    value: (t) => count(t, 'plan_monthly_start'),
  },
  neededHelp: {
    label: 'Needed more help at a monthly check-in',
    help: 'Results "coming back" and "safety".',
    value: (t) =>
      count(t, 'plan_monthly_result_returning') +
      count(t, 'plan_monthly_result_safety'),
  },
} satisfies Record<string, Metric>;

export type MetricId = keyof typeof METRICS;

/** Whether pages in this language ('all' for every one) link to the e-coach. */
export const hasEcoach = (language: string) =>
  language === 'all' || METRICS.ecoach.onlyIn.includes(language);

export interface Rate {
  label: string;
  part: (t: Totals) => number;
  whole: (t: Totals) => number;
}

/** Shares that compare languages fairly, whatever their size. */
export const RATES = {
  thatsMe: {
    label: 'Home page visits that tapped "That\'s me"',
    part: METRICS.thatsMe.value,
    whole: METRICS.homeVisits.value,
  },
  toolsFinished: {
    label: 'Calming tools finished, of those started',
    part: METRICS.toolsFinished.value,
    whole: METRICS.toolsStarted.value,
  },
  plansMade: {
    label: 'Plan check-ins that ended with a plan',
    part: METRICS.plansMade.value,
    whole: METRICS.planStarted.value,
  },
} satisfies Record<string, Rate>;

/** Pages whose visits counted under another name before a rename. */
const OLD_NAMES: Record<string, string> = {
  // FlipTalk was called Kwentuhan until 2026-11-29.
  fliptalk: 'kwentuhan',
};

/** The site's pages, by the name their visits count under. */
export const PAGES: { label: string; value: (t: Totals) => number }[] = [
  ['home', 'Home'],
  ['tools', 'Tools'],
  ['check_in', 'Daily check-in'],
  ['action_plan', 'Plan'],
  ['get_started', 'Five steps (get started)'],
  ['help', 'Help'],
  ['safety_plan', 'Safety plan'],
  ['prayers', 'Prayers'],
  ['hope_ai', 'Hope AI'],
  ['daily_hope', 'Daily Hope'],
  ['hopecasts', 'HopeCasts'],
  ['laro_muna', 'Laro muna (games)'],
  ['fliptalk', 'FlipTalk (talk cards)'],
  ['devotions', 'Devotions'],
  ['devotions_luke', 'Luke, one chapter a day'],
  ['devotions_luke_day', 'Luke, the days’ readings'],
  ['freedom', 'Freedom (the 21-day paths)'],
  ['freedom_anxiety', 'Freedom from anxiety'],
  ['freedom_overthinking', 'Freedom from overthinking'],
  ['freedom_guilt_and_shame', 'Freedom from guilt and shame'],
  ['freedom_unforgiveness', 'Freedom from unforgiveness'],
  ['freedom_porn', 'Freedom from porn'],
  ['our_approach', 'Our approach'],
  ['give_hope', 'Give Hope'],
  ['2027', 'The 2027 page (New Year ads)'],
  ['hopeful2027', 'The Hopeful 2027 page (New Year ads)'],
].map(([page, label]) => ({
  label,
  value: (t) =>
    // A devotional's days each count on their own ("…_day_3").
    (page.endsWith('_day')
      ? withDetails(t, `visit_${page}`)
      : count(t, `visit_${page}`)) +
    (OLD_NAMES[page] ? count(t, `visit_${OLD_NAMES[page]}`) : 0),
}));

PAGES.push(
  {
    label: 'Blog',
    // Counted as hope_unfiltered before the blog was renamed.
    value: (t) => count(t, 'visit_blog') + count(t, 'visit_hope_unfiltered'),
  },
  { label: 'Blog stories, all together', value: METRICS.storyReads.value },
  { label: 'Feeling pages, all together', value: METRICS.feelingVisits.value },
  {
    label: '2027 page, December torn off',
    value: (t) => count(t, '2027_torn'),
  },
  {
    label: '2027 page, January calendars made',
    value: (t) => count(t, '2027_made'),
  },
  {
    label: '2027 page, taps on Save',
    value: (t) => count(t, '2027_saved'),
  },
  {
    label: '2027 page, taps on Share',
    value: (t) => count(t, '2027_shared'),
  },
  {
    label: '2027 page, days crossed off',
    value: (t) => count(t, '2027_day'),
  },
  {
    label: '2027 page, taps to Prayer War Room',
    value: (t) => startingWith(t, 'war_room_2027_'),
  },
  {
    label: 'Hopeful 2027 page, tapped what feels hardest',
    value: (t) => count(t, 'hopeful2027_tapped'),
  },
  {
    label: 'Hopeful 2027 page, prayers copied',
    value: (t) => count(t, 'hopeful2027_copied'),
  },
  {
    label: 'Hopeful 2027 page, taps to Prayer War Room',
    value: (t) => count(t, 'war_room_hopeful2027'),
  },
  {
    label: 'Hopeful 2027 page, January pictures saved',
    value: (t) => count(t, 'hopeful2027_saved'),
  },
  {
    label: 'Luke, days marked read',
    value: (t) => withDetails(t, 'devotion_luke_read'),
  },
  ...FREEDOM_SLUGS.flatMap((slug) => {
    const key = freedomKey(slug);
    const name = FREEDOM_META.en[slug].name;
    return [
      {
        label: `${name}, days done`,
        value: (t: Totals) => withDetails(t, `${key}_day`),
      },
      {
        label: `${name}, daily check-ins`,
        value: (t: Totals) => count(t, `${key}_checkin`),
      },
      {
        label: `${name}, missions done`,
        value: (t: Totals) => count(t, `${key}_mission`),
      },
      {
        label: `${name}, hard moments ridden out`,
        value: (t: Totals) => count(t, `${key}_win`),
      },
    ];
  })
);

/**
 * A Freedom word of hope (days 7, 14 and 21): how many finished that day,
 * how many saw the word of hope (once per visit, half of it on screen),
 * and how many tapped through to ask for prayer. Views count from
 * 2026-12-16.
 */
export const freedomHope = (t: Totals, slug: FreedomSlug, day: number) => {
  const key = freedomKey(slug);
  return {
    finished: count(t, `${key}_day_${day}`),
    views: count(t, `${key}_hope_${day}`),
    prayed: count(t, `${key}_pray_${day}`),
  };
};

/**
 * One devotional day: its views (once per visit), how often it was
 * marked read, and taps on its Prayer War Room card. Each day has counted
 * on its own since 2026-11-30; the few counts from before that went to the
 * devotional as a whole.
 */
export const devotionDay = (t: Totals, slug: string, day: number) => ({
  views: count(t, `visit_devotions_${slug}_day_${day}`),
  read: count(t, `devotion_${slug}_read_${day}`),
  warRoom: count(t, `devotion_${slug}_war_room_${day}`),
});

/**
 * Counts per page, by the page's English address: Taglish and other
 * languages count under it, and so do Taglish addresses from before that.
 */
export function bySlug(t: Totals, prefix: string) {
  const counts: Record<string, number> = {};
  for (const [name, n] of Object.entries(t)) {
    if (!name.startsWith(prefix)) continue;
    const slug = name.slice(prefix.length);
    const english = TAGLISH_TO_ENGLISH[slug] ?? slug;
    counts[english] = (counts[english] ?? 0) + n;
  }
  return counts;
}

/**
 * The three next steps at the end of a feeling page, by the name their taps
 * count under: "next_step_person_burnout" and so on, with the page's
 * English address.
 */
export const NEXT_STEPS = ['person', 'prayer', 'plan'] as const;

export interface FeelingNextSteps {
  /** The page's English address. */
  slug: string;
  visits: number;
  person: number;
  prayer: number;
  plan: number;
  /** The three together. */
  taps: number;
}

/**
 * Each feeling page's visits and taps on its next steps, most visited
 * first. The pages given show even with no counts yet; any other page with
 * counts shows too.
 */
export function feelingNextSteps(
  t: Totals,
  pages: readonly string[]
): FeelingNextSteps[] {
  const visits = bySlug(t, 'visit_feeling_');
  const [person, prayer, plan] = NEXT_STEPS.map((step) =>
    bySlug(t, `next_step_${step}_`)
  );
  const slugs = new Set([
    ...pages,
    ...[visits, person, prayer, plan].flatMap((counts) => Object.keys(counts)),
  ]);
  return [...slugs]
    .map((slug) => {
      const row = {
        slug,
        visits: visits[slug] ?? 0,
        person: person[slug] ?? 0,
        prayer: prayer[slug] ?? 0,
        plan: plan[slug] ?? 0,
      };
      return { ...row, taps: row.person + row.prayer + row.plan };
    })
    .sort((a, b) => b.visits - a.visits);
}

/** "stop-overthinking-at-night" as "Stop overthinking at night". */
export const slugLabel = (slug: string) =>
  slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, ' ');
