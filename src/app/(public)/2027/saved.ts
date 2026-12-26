'use client';

import { useMemo, useSyncExternalStore } from 'react';
import { LEAVING, MAX_PICKS, OWN_LENGTH, ownLeaving } from './leaving';

/**
 * Someone's January, kept on this phone only: what they crossed out, what
 * they'll do instead, and the days they crossed off. Opening /2027 again
 * brings it back. Days are only ever added up, never "missed".
 */
export interface January {
  /** Ids of what they crossed out, in the order they tapped. */
  leaving: string[];
  /** Their own typed answer, for the id 'own'. */
  own?: string;
  instead: Record<string, string>;
  /** Whose "2027 is the year I …" they picked. */
  year: string;
  /** Days crossed off (YYYY-MM-DD). */
  days: string[];
}

const KEY = 'hopebegins.january2027';
const PHOTO_KEY = 'hopebegins.january2027.photo';
const memory = new Map<string, string>();
const listeners = new Set<() => void>();

const readKey = (key: string) => {
  try {
    const value = localStorage.getItem(key);
    if (value !== null) return value;
  } catch {
    // Storage blocked: use this visit's memory.
  }
  return memory.get(key) ?? null;
};

function writeKey(key: string, value: string | null) {
  if (value === null) memory.delete(key);
  else memory.set(key, value);
  try {
    // Out of the way first, so a photo that doesn't fit leaves no old one.
    localStorage.removeItem(key);
    if (value !== null) localStorage.setItem(key, value);
  } catch {
    // Blocked or full: it still works until the page is closed.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener('storage', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

function parse(raw: string | null): January | null {
  try {
    const value = JSON.parse(raw ?? 'null') as Partial<January> | null;
    if (!value || !Array.isArray(value.leaving)) return null;
    const own =
      typeof value.own === 'string' && value.own
        ? value.own.slice(0, OWN_LENGTH)
        : undefined;
    const known = own ? [...LEAVING, ownLeaving(own)] : LEAVING;
    const instead: Record<string, string> = {};
    const leaving = value.leaving
      .filter((id) => {
        const text = value.instead?.[id];
        const item = known.find((one) => one.id === id);
        if (!item || !text || !item.instead.includes(text)) return false;
        instead[id] = text;
        return true;
      })
      .slice(0, MAX_PICKS);
    if (leaving.length === 0) return null;
    return {
      leaving,
      own,
      instead,
      year: leaving.find((id) => id === value.year) ?? leaving[0],
      days: (Array.isArray(value.days) ? value.days : []).filter((day) =>
        /^\d{4}-\d{2}-\d{2}$/.test(day)
      ),
    };
  } catch {
    return null;
  }
}

export function useSavedJanuary() {
  const raw = useSyncExternalStore(
    subscribe,
    () => readKey(KEY),
    () => null
  );
  return useMemo(() => parse(raw), [raw]);
}
export const saveJanuary = (january: January) =>
  writeKey(KEY, JSON.stringify(january));

/** Their own photo for the calendar, shrunk, as a data URL. */
export const useOwnPhoto = () =>
  useSyncExternalStore(
    subscribe,
    () => readKey(PHOTO_KEY),
    () => null
  );
export const saveOwnPhoto = (dataUrl: string) => writeKey(PHOTO_KEY, dataUrl);

export function forgetJanuary() {
  writeKey(KEY, null);
  writeKey(PHOTO_KEY, null);
}
