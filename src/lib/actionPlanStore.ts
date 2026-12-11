'use client';

import { useSyncExternalStore } from 'react';
import {
  PLAN_DAYS,
  type Answers,
  type QuestionKey,
  type TimeOfDay,
} from './actionPlan';
import { cleanCheckIns, type CheckIn } from './checkIns';

/**
 * The visitor's plan, saved only in this browser so they can come back to it
 * and tick off their 4 weeks. Nothing here is sent to HopeBegins.
 */
export interface SavedPlan {
  name: string;
  answers: Answers;
  startedAt: string;
  commitments: Record<string, TimeOfDay>;
  /** One entry per day of the plan, true when the tool was done that day. */
  checks: Record<string, boolean[]>;
  /** Mood and worry scores from each check-in, oldest first. */
  history?: CheckInRecord[];
  /** Made at the end of the 4 weeks. Like the rest of the plan, it never leaves this device. */
  hopeCard?: HopeCard;
  /** "My reasons to keep going", written in the plan. */
  reasons?: string[];
  /** What they wrote under each step of the safety plan, by step id. */
  safetyPlan?: Record<string, string>;
}

export const MAX_REASONS = 8;
export const MAX_REASON_LENGTH = 80;
export const MAX_SAFETY_LENGTH = 300;

export interface HopeCard {
  /** The tool that helped most. */
  toolId: string;
  warningSigns: string;
  people: string[];
  madeAt: string;
}

export interface CheckInRecord {
  date: string;
  mood: number;
  anxiety: number;
}

const KEY = 'hopebegins.plan.v1';
const CHANGE_EVENT = 'hopebegins-plan-change';

// Used when the browser blocks storage, so the plan still works for this visit.
let memory: string | null = null;
let storageBlocked = false;

function read(): string | null {
  if (storageBlocked) return memory;
  try {
    return localStorage.getItem(KEY);
  } catch {
    storageBlocked = true;
    return memory;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function write(value: string | null) {
  memory = value;
  try {
    if (value === null) {
      localStorage.removeItem(KEY);
    } else {
      localStorage.setItem(KEY, value);
    }
  } catch {
    storageBlocked = true;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useSavedPlan(): SavedPlan | null {
  const raw = useSyncExternalStore(subscribe, read, () => null);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as SavedPlan;
  } catch {
    return null;
  }
}

export function savePlan(plan: SavedPlan) {
  write(JSON.stringify(plan));
}

/** Changes the saved plan. Returns false when there is no plan to change. */
export function updatePlan(update: (plan: SavedPlan) => SavedPlan): boolean {
  const raw = read();
  if (!raw) return false;
  try {
    savePlan(update(JSON.parse(raw) as SavedPlan));
    return true;
  } catch {
    // Ignore a corrupted entry; the next savePlan replaces it.
    return false;
  }
}

export function clearPlan() {
  write(null);
}

/** Whole days from a date to today; 0 on the day itself. */
export function daysSince(iso: string) {
  const start = new Date(iso);
  start.setHours(0, 0, 0, 0);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((today.getTime() - start.getTime()) / 86_400_000);
}

/** 0-based day of the plan, counted from the day it was made. */
export const dayOfPlan = (startedAt: string) => daysSince(startedAt);

/**
 * Asks the browser not to clear the plan when space runs low or the site
 * goes unvisited. Browsers decide on their own; nothing breaks if they say no.
 */
export function requestPersistentStorage() {
  navigator.storage?.persist?.().catch(() => {});
}

// A backup is a file the visitor keeps. It never passes through HopeBegins.
// Version 2 adds the daily check-ins, and may hold only those when there is
// no plan (made from the check-in page). Version 1 files hold just the plan
// and still restore.
const BACKUP_KIND = 'hopebegins-plan';
const BACKUP_VERSION = 2;
const QUESTION_KEYS: QuestionKey[] = [
  'down',
  'interest',
  'nervous',
  'worry',
  'sleep',
  'weight',
  'support',
  'faith',
  'safety',
];
const TIMES: TimeOfDay[] = ['morning', 'midday', 'evening', 'bedtime'];

export function planBackup(plan: SavedPlan | null, checkIns: CheckIn[]) {
  return JSON.stringify(
    {
      kind: BACKUP_KIND,
      version: BACKUP_VERSION,
      savedAt: new Date().toISOString(),
      ...(plan && { plan }),
      checkIns,
    },
    null,
    2
  );
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/** What a backup file brings back: the plan if it has one, and any check-ins. */
export interface Backup {
  plan: SavedPlan | null;
  checkIns: CheckIn[];
}

/**
 * Reads a backup file, keeping only fields the plan and check-ins
 * understand. Null when it isn't a backup or has nothing to bring back.
 */
export function readBackup(text: string): Backup | null {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return null;
  }
  if (!isRecord(data) || data.kind !== BACKUP_KIND) return null;
  const plan = readPlan(data.plan);
  const checkIns = cleanCheckIns(data.checkIns);
  if (!plan && checkIns.length === 0) return null;
  return { plan, checkIns };
}

function readPlan(plan: unknown): SavedPlan | null {
  if (
    !isRecord(plan) ||
    typeof plan.startedAt !== 'string' ||
    Number.isNaN(Date.parse(plan.startedAt)) ||
    !isRecord(plan.answers)
  ) {
    return null;
  }

  const answers: Answers = {};
  for (const key of QUESTION_KEYS) {
    const value = plan.answers[key];
    if (typeof value === 'string' && value.length <= 20) answers[key] = value;
  }
  const commitments: Record<string, TimeOfDay> = {};
  for (const [id, time] of Object.entries(
    isRecord(plan.commitments) ? plan.commitments : {}
  )) {
    if (TIMES.includes(time as TimeOfDay)) commitments[id] = time as TimeOfDay;
  }
  const checks: Record<string, boolean[]> = {};
  for (const [id, days] of Object.entries(
    isRecord(plan.checks) ? plan.checks : {}
  )) {
    if (Array.isArray(days)) {
      checks[id] = days.slice(0, PLAN_DAYS).map((day) => day === true);
    }
  }
  const history = (Array.isArray(plan.history) ? plan.history : [])
    .filter(
      (entry): entry is CheckInRecord =>
        isRecord(entry) &&
        typeof entry.date === 'string' &&
        typeof entry.mood === 'number' &&
        typeof entry.anxiety === 'number'
    )
    .map(({ date, mood, anxiety }) => ({ date, mood, anxiety }));

  const card = isRecord(plan.hopeCard) ? plan.hopeCard : null;
  const hopeCard: HopeCard | undefined =
    card && typeof card.toolId === 'string'
      ? {
          toolId: card.toolId.slice(0, 40),
          warningSigns:
            typeof card.warningSigns === 'string'
              ? card.warningSigns.slice(0, 300)
              : '',
          people: (Array.isArray(card.people) ? card.people : [])
            .filter((person): person is string => typeof person === 'string')
            .slice(0, 2)
            .map((person) => person.slice(0, 40)),
          madeAt:
            typeof card.madeAt === 'string' ? card.madeAt : plan.startedAt,
        }
      : undefined;

  const reasons = (Array.isArray(plan.reasons) ? plan.reasons : [])
    .filter((reason): reason is string => typeof reason === 'string')
    .slice(0, MAX_REASONS)
    .map((reason) => reason.slice(0, MAX_REASON_LENGTH));
  const safetyPlan: Record<string, string> = {};
  for (const [id, text] of Object.entries(
    isRecord(plan.safetyPlan) ? plan.safetyPlan : {}
  )) {
    if (typeof text === 'string' && id.length <= 40) {
      safetyPlan[id] = text.slice(0, MAX_SAFETY_LENGTH);
    }
  }

  return {
    name: typeof plan.name === 'string' ? plan.name.slice(0, 60) : '',
    answers,
    startedAt: plan.startedAt,
    commitments,
    checks,
    history,
    ...(hopeCard && { hopeCard }),
    ...(reasons.length > 0 && { reasons }),
    ...(Object.keys(safetyPlan).length > 0 && { safetyPlan }),
  };
}

/** Starts a fresh 4 weeks with one tool. Check-ins and the Hope Card stay. */
/**
 * Ticks today for a tool in the 4 weeks, for example when its exercise is
 * finished. Returns false when there is nothing to tick: the tool isn't in
 * the 4 weeks, today is outside them, or it's already ticked.
 */
export function markTodayDone(toolId: string): boolean {
  let ticked = false;
  updatePlan((plan) => {
    const day = dayOfPlan(plan.startedAt);
    if (!plan.commitments[toolId] || day < 0 || day >= PLAN_DAYS) return plan;
    if (plan.checks[toolId]?.[day] === true) return plan;
    const checks = Array.from(
      { length: PLAN_DAYS },
      (_, i) => plan.checks[toolId]?.[i] === true
    );
    checks[day] = true;
    ticked = true;
    return { ...plan, checks: { ...plan.checks, [toolId]: checks } };
  });
  return ticked;
}

export function restartFourWeeks(toolId: string, time: TimeOfDay) {
  updatePlan((plan) => ({
    ...plan,
    startedAt: new Date().toISOString(),
    commitments: { [toolId]: plan.commitments[toolId] ?? time },
    checks: {},
  }));
}
