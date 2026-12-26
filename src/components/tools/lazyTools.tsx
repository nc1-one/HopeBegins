'use client';

import dynamic from 'next/dynamic';

/*
 * The guided exercises behind a start button, loaded only when someone
 * reaches for one, so a page's first visit doesn't download every tool.
 * Pointing at or focusing the button starts the download, so the tool is
 * usually there by the time the tap lands.
 */

const loaders = {
  breathe: () => import('./BreathingExercise'),
  ground: () => import('./GroundingExercise'),
  'one-thing': () => import('./OneSmallThing'),
  game: () => import('./FindThePair'),
};

export type LazyTool = keyof typeof loaders;

export const BreathingExercise = dynamic(() =>
  loaders.breathe().then((module) => module.BreathingExercise)
);
export const GroundingExercise = dynamic(() =>
  loaders.ground().then((module) => module.GroundingExercise)
);
export const OneSmallThing = dynamic(() =>
  loaders['one-thing']().then((module) => module.OneSmallThing)
);
export const FindThePair = dynamic(() =>
  loaders.game().then((module) => module.FindThePair)
);

/** Start downloading a tool before it opens. Safe to call again. */
export function preloadTool(tool: LazyTool) {
  loaders[tool]().catch(() => {
    // Offline or a failed fetch: opening the tool will try again.
  });
}
