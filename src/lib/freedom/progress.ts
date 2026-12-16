'use client';

import { useCallback, useMemo, useSyncExternalStore } from 'react';
import { analyticsService } from '@/services/analyticsService';
import { localDay } from '@/lib/toolNotes';
import { FREEDOM_DAYS, type FreedomSlug } from './types';

/**
 * A Freedom path's progress, on this phone only: which days are done, the
 * options tapped on each day (by position, so they read the same in
 * English and Taglish), and the hard moments ridden out. The site counts
 * that a day was done or a hard moment was ridden out, never what was
 * picked.
 *
 * Days done, never days in a row: nothing is ever taken away. One new day
 * opens each calendar day, so the 21 days are lived, not read.
 */
export interface FreedomProgress {
  done: number[];
  /** The calendar day (YYYY-MM-DD) of the last day done. */
  last?: string;
  /** Option positions tapped, by day. */
  picks: Record<number, number[]>;
  /** Hard moments ridden out with the path's SOS tool. */
  wins: number;
}

const EMPTY: FreedomProgress = { done: [], picks: {}, wins: 0 };
const keyFor = (slug: FreedomSlug) => `hopebegins.freedom.${slug}`;
const memory = new Map<string, string>();
const listeners = new Set<() => void>();

function read(slug: FreedomSlug): string | null {
  try {
    const saved = localStorage.getItem(keyFor(slug));
    if (saved !== null) return saved;
  } catch {
    // Storage blocked: use this visit's memory.
  }
  return memory.get(keyFor(slug)) ?? null;
}

const isDay = (day: unknown): day is number =>
  Number.isInteger(day) && (day as number) >= 1 && (day as number) <= 21;

export function parseProgress(raw: string | null): FreedomProgress {
  try {
    const value = JSON.parse(raw ?? 'null') as Partial<FreedomProgress> | null;
    if (!value || typeof value !== 'object') return EMPTY;
    const picks: Record<number, number[]> = {};
    for (const [day, list] of Object.entries(value.picks ?? {})) {
      if (isDay(Number(day)) && Array.isArray(list))
        picks[Number(day)] = list.filter((n) => Number.isInteger(n));
    }
    return {
      done: Array.isArray(value.done) ? value.done.filter(isDay) : [],
      last: typeof value.last === 'string' ? value.last : undefined,
      picks,
      wins:
        Number.isInteger(value.wins) && (value.wins as number) > 0
          ? (value.wins as number)
          : 0,
    };
  } catch {
    return EMPTY;
  }
}

function write(slug: FreedomSlug, progress: FreedomProgress) {
  const value = JSON.stringify(progress);
  memory.set(keyFor(slug), value);
  try {
    localStorage.setItem(keyFor(slug), value);
  } catch {
    // Storage blocked: it is remembered until the tab closes.
  }
  listeners.forEach((change) => change());
}

function subscribe(change: () => void) {
  listeners.add(change);
  window.addEventListener('storage', change);
  return () => {
    listeners.delete(change);
    window.removeEventListener('storage', change);
  };
}

/** The first day not done yet, or undefined once all 21 are done. */
export const nextDay = (progress: FreedomProgress) =>
  Array.from({ length: FREEDOM_DAYS }, (_, i) => i + 1).find(
    (day) => !progress.done.includes(day)
  );

/** Whether today's new day is still open (one new day per calendar day). */
export const openToday = (progress: FreedomProgress, today = localDay()) =>
  progress.last !== today;

export function useFreedomProgress(slug: FreedomSlug) {
  const raw = useSyncExternalStore(
    subscribe,
    () => read(slug),
    () => null
  );
  const progress = useMemo(() => parseProgress(raw), [raw]);
  const started = raw !== null;

  const markDone = useCallback(
    (day: number) => {
      const current = parseProgress(read(slug));
      if (current.done.includes(day)) return;
      write(slug, {
        ...current,
        done: [...current.done, day].sort((a, b) => a - b),
        last: localDay(),
      });
      analyticsService.recordClick(`freedom_${slug}_day_${day}`);
    },
    [slug]
  );

  const setPicks = useCallback(
    (day: number, picks: number[]) => {
      const current = parseProgress(read(slug));
      write(slug, { ...current, picks: { ...current.picks, [day]: picks } });
    },
    [slug]
  );

  const addWin = useCallback(() => {
    const current = parseProgress(read(slug));
    write(slug, { ...current, wins: current.wins + 1 });
    analyticsService.recordClick(`freedom_${slug}_win`);
  }, [slug]);

  /** Clears this path on this phone, after they confirm on the page. */
  const reset = useCallback(() => {
    memory.delete(keyFor(slug));
    try {
      localStorage.removeItem(keyFor(slug));
    } catch {
      // Storage blocked: memory is already cleared.
    }
    listeners.forEach((change) => change());
  }, [slug]);

  return { progress, started, markDone, setPicks, addWin, reset };
}
