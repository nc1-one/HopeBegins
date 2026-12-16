import type { FreedomPath } from './types';

/**
 * The option texts picked into one kit key, across every day, in day
 * order: the plan on day 21.
 */
export function kitPicks(
  path: FreedomPath,
  picks: Record<number, number[]>,
  key: string
) {
  const items: string[] = [];
  path.days.forEach((day, index) => {
    const practice = day.practice;
    if (practice.kind !== 'pick' || practice.kit !== key) return;
    for (const position of picks[index + 1] ?? []) {
      const text = practice.options[position];
      if (text && !items.includes(text)) items.push(text);
    }
  });
  return items;
}

/** The first day that fills a kit key, to send them back to it. */
export const kitDay = (path: FreedomPath, key: string) =>
  path.days.findIndex(
    (day) => day.practice.kind === 'pick' && day.practice.kit === key
  ) + 1;
