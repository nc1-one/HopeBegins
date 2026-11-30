'use client';

import { useCallback, useMemo, useSyncExternalStore } from 'react';
import { analyticsService } from '@/services/analyticsService';

/**
 * Which days of a devotional someone has marked read, on this device only.
 * Just the day numbers: no dates, so there is no streak to break and no
 * "behind". Kept in memory as well, for browsers that block storage.
 */
const keyFor = (slug: string) => `hopebegins.devotions.${slug}`;
const memory = new Map<string, string>();
const listeners = new Set<() => void>();

function read(slug: string): string | null {
  try {
    const saved = localStorage.getItem(keyFor(slug));
    if (saved !== null) return saved;
  } catch {
    // Storage blocked: use this visit's memory.
  }
  return memory.get(keyFor(slug)) ?? null;
}

function parse(raw: string | null): number[] {
  try {
    const value: unknown = JSON.parse(raw ?? '[]');
    return Array.isArray(value)
      ? value.filter((day): day is number => Number.isInteger(day))
      : [];
  } catch {
    return [];
  }
}

function subscribe(change: () => void) {
  listeners.add(change);
  window.addEventListener('storage', change);
  return () => {
    listeners.delete(change);
    window.removeEventListener('storage', change);
  };
}

export function useDaysRead(slug: string) {
  const raw = useSyncExternalStore(
    subscribe,
    () => read(slug),
    () => null
  );
  const days = useMemo(() => new Set(parse(raw)), [raw]);

  const setRead = useCallback(
    (day: number, isRead: boolean) => {
      const next = new Set(parse(read(slug)));
      if (isRead) next.add(day);
      else next.delete(day);
      const value = JSON.stringify([...next].sort((a, b) => a - b));
      memory.set(keyFor(slug), value);
      try {
        localStorage.setItem(keyFor(slug), value);
      } catch {
        // Storage blocked: it is remembered until the tab closes.
      }
      listeners.forEach((change) => change());
      if (isRead) analyticsService.recordClick(`devotion_${slug}_read_${day}`);
    },
    [slug]
  );

  return { days, setRead };
}
