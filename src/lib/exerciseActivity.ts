'use client';

import { useEffect, useSyncExternalStore } from 'react';

/*
 * Whether a guided tool (breathing, 5-4-3-2-1, a game) is running on the
 * page, so floating buttons can step aside until it's done. Each running
 * tool counts once; nothing is saved.
 */

let running = 0;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

/** Marks a guided tool as running while `active` is true. */
export function useMarkExercise(active = true) {
  useEffect(() => {
    if (!active) return;
    running += 1;
    notify();
    return () => {
      running -= 1;
      notify();
    };
  }, [active]);
}

/** True while any guided tool is running. */
export function useExerciseRunning() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => running > 0,
    () => false
  );
}
