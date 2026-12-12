'use client';

import { useRef, useState } from 'react';
import {
  BreathingExercise,
  FindThePair,
  GroundingExercise,
  OneSmallThing,
  preloadTool,
} from './lazyTools';
import type { FeelingLang } from '@/lib/feelingPages';
import type { ExerciseWords } from './toolWords';
import { primaryClass } from './toolStyles';
import type { ToolSource } from '@/services/analyticsService';
import { useMarkExercise } from '@/lib/exerciseActivity';

export function ExerciseLauncher({
  kind,
  lang = 'tl',
  source = 'feeling',
  words: exercise,
}: {
  kind: 'breathe' | 'ground' | 'one-thing' | 'game';
  lang?: FeelingLang;
  source?: ToolSource;
  /** The card's words in the page's language (toolWords.ts). */
  words: ExerciseWords;
}) {
  const [isOpen, setIsOpen] = useState(false);
  useMarkExercise(isOpen);
  const startRef = useRef<HTMLButtonElement>(null);
  // Back to the start button once the exercise closes.
  const close = () => {
    setIsOpen(false);
    requestAnimationFrame(() => startRef.current?.focus());
  };

  return (
    <div className="rounded-2xl border border-zinc-100 bg-white p-6">
      <h3 className="font-poppins font-semibold text-lg text-[#6E5F47]">
        {exercise.title}
      </h3>
      <p className="mt-1 text-[#6E5F47] leading-relaxed">
        {exercise.description}
      </p>
      {isOpen ? (
        kind === 'breathe' ? (
          <BreathingExercise onClose={close} lang={lang} source={source} />
        ) : kind === 'ground' ? (
          <GroundingExercise onClose={close} lang={lang} source={source} />
        ) : kind === 'one-thing' ? (
          <OneSmallThing onClose={close} lang={lang} source={source} />
        ) : (
          <div className="mt-5">
            <FindThePair onClose={close} lang={lang} source={source} />
          </div>
        )
      ) : (
        <button
          ref={startRef}
          type="button"
          onClick={() => setIsOpen(true)}
          onPointerEnter={() => preloadTool(kind)}
          onPointerDown={() => preloadTool(kind)}
          onFocus={() => preloadTool(kind)}
          className={`mt-4 ${primaryClass}`}
        >
          {exercise.start}
        </button>
      )}
    </div>
  );
}
