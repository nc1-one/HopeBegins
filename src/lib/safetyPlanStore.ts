'use client';

import { useSyncExternalStore } from 'react';
import {
  MAX_REASONS,
  MAX_REASON_LENGTH,
  MAX_SAFETY_LENGTH,
  savePlan,
  updatePlan,
  useSavedPlan,
  type SavedPlan,
} from './actionPlanStore';

/**
 * The safety plan and "My reasons to keep going", for anyone, with or
 * without the 4-week plan. With a plan, they are the plan's own fields, so
 * /safety-plan, the plan's safety section and the Hope Card show the same
 * words. Without one, they are kept here on their own, and a plan made or
 * restored later takes them over (savePlanKeepingSafetyPlan). Like the
 * plan, nothing here is sent to HopeBegins.
 */
export interface SafetyNotes {
  /** What they wrote under each step of the safety plan, by step id. */
  steps: Record<string, string>;
  reasons: string[];
}

const KEY = 'hopebegins.safety.v1';
const CHANGE_EVENT = 'hopebegins-safety-change';

// Used when the browser blocks storage, so the notes still work this visit.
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

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/** The notes kept without a plan, keeping only what fits. */
function parse(raw: string | null): SafetyNotes {
  let data: unknown = null;
  try {
    data = raw ? JSON.parse(raw) : null;
  } catch {
    // A corrupted entry reads as empty; the next change replaces it.
  }
  const steps: Record<string, string> = {};
  if (isRecord(data) && isRecord(data.steps)) {
    for (const [id, text] of Object.entries(data.steps)) {
      if (typeof text === 'string') {
        steps[id] = text.slice(0, MAX_SAFETY_LENGTH);
      }
    }
  }
  const reasons = (
    isRecord(data) && Array.isArray(data.reasons) ? data.reasons : []
  )
    .filter((reason): reason is string => typeof reason === 'string')
    .slice(0, MAX_REASONS)
    .map((reason) => reason.slice(0, MAX_REASON_LENGTH));
  return { steps, reasons };
}

const own = () => parse(read());

function saveOwn(notes: SafetyNotes) {
  const empty =
    notes.reasons.length === 0 && Object.values(notes.steps).every((s) => !s);
  write(empty ? null : JSON.stringify(notes));
}

/** The safety plan and reasons: the plan's when there is one. */
export function useSafetyNotes(): SafetyNotes {
  const plan = useSavedPlan();
  const raw = useSyncExternalStore(subscribe, read, () => null);
  if (plan) {
    return { steps: plan.safetyPlan ?? {}, reasons: plan.reasons ?? [] };
  }
  return parse(raw);
}

/** Saves what they wrote under one step, in the plan if there is one. */
export function setSafetyStep(id: string, text: string) {
  const saved = updatePlan((plan) => ({
    ...plan,
    safetyPlan: { ...plan.safetyPlan, [id]: text },
  }));
  if (saved) return;
  const notes = own();
  saveOwn({ ...notes, steps: { ...notes.steps, [id]: text } });
}

/** Saves the list of reasons, in the plan if there is one. */
export function setReasons(reasons: string[]) {
  const next = reasons.slice(0, MAX_REASONS);
  if (updatePlan((plan) => ({ ...plan, reasons: next }))) return;
  saveOwn({ ...own(), reasons: next });
}

/**
 * Saves a new or restored plan with what was written on /safety-plan
 * before there was a plan, so the plan's safety section and Hope Card show
 * it too. Anything the plan already has stays as it is. The notes then live
 * only in the plan.
 */
export function savePlanKeepingSafetyPlan(plan: SavedPlan) {
  const notes = own();
  const steps = { ...notes.steps, ...plan.safetyPlan };
  const reasons = plan.reasons?.length ? plan.reasons : notes.reasons;
  savePlan({
    ...plan,
    ...(Object.keys(steps).length > 0 && { safetyPlan: steps }),
    ...(reasons.length > 0 && { reasons }),
  });
  if (read() !== null) write(null);
}
