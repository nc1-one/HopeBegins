'use client';

import { useRef, useState } from 'react';
import { useMarkExercise } from '@/lib/exerciseActivity';
import {
  BreathingExercise,
  FindThePair,
  GroundingExercise,
  preloadTool,
} from './lazyTools';
import { analyticsService, type ToolSource } from '@/services/analyticsService';
import type { FeelingLang } from '@/lib/feelingPages';

const copy = {
  en: {
    prompt: 'Need a minute first?',
    breathe: 'Breathe',
    ground: 'Use your 5 senses',
    game: 'Play a game',
  },
  tl: {
    prompt: 'Pahinga muna?',
    breathe: 'Huminga',
    ground: 'Gamitin ang 5 senses mo',
    game: 'Maglaro',
  },
  fr: {
    prompt: 'Besoin d’une minute d’abord ?',
    breathe: 'Respirer',
    ground: 'Utiliser tes 5 sens',
    game: 'Jouer',
  },
  de: {
    prompt: 'Brauchst du erst mal eine Pause?',
    breathe: 'Durchatmen',
    ground: 'Deine 5 Sinne nutzen',
    game: 'Spielen',
  },
  es: {
    prompt: '¿Necesitas un minuto primero?',
    breathe: 'Respirar',
    ground: 'Usar tus 5 sentidos',
    game: 'Jugar',
  },
  ko: {
    prompt: '먼저 잠깐 쉬어 갈까요?',
    breathe: '숨쉬기',
    ground: '오감 사용하기',
    game: '게임하기',
  },
};

type Exercise = 'breathe' | 'ground' | 'game';

/**
 * One quiet line: breathe or play, right where you are. 5-4-3-2-1 opens
 * here only as a returning visitor's own tool; it has its own pages.
 */
export function CalmDownNow({
  lang,
  autoOpen,
}: {
  lang: FeelingLang;
  /** A returning visitor's own tool, opened from the home page. */
  autoOpen?: 'breathe' | 'ground';
}) {
  const t = copy[lang];
  const [open, setOpen] = useState<Exercise | null>(autoOpen ?? null);
  useMarkExercise(open !== null);
  const [source, setSource] = useState<ToolSource>(autoOpen ? 'home' : 'menu');
  const buttons = useRef<Record<Exercise, HTMLButtonElement | null>>({
    breathe: null,
    ground: null,
    game: null,
  });

  const toggle = (exercise: Exercise) => {
    if (open !== exercise)
      analyticsService.recordClick(`menu_calm_${exercise}`);
    setSource('menu');
    setOpen(open === exercise ? null : exercise);
  };

  // Back to the button that opened it once the exercise closes.
  const close = () => {
    const opened = open;
    setOpen(null);
    if (opened) requestAnimationFrame(() => buttons.current[opened]?.focus());
  };

  const shown: Exercise[] =
    open === 'ground' ? ['breathe', 'ground', 'game'] : ['breathe', 'game'];

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-2">
        <p className="text-[#6E5F47]">{t.prompt}</p>
        {/* The choices stay together on one line. */}
        <span className="inline-flex items-center gap-x-2">
          {shown.map((exercise, index) => [
            index > 0 && (
              <span
                key={`dot-${exercise}`}
                aria-hidden
                className="text-[#6E5F47]"
              >
                ·
              </span>
            ),
            <button
              key={exercise}
              ref={(el) => {
                buttons.current[exercise] = el;
              }}
              type="button"
              aria-pressed={open === exercise}
              onClick={() => toggle(exercise)}
              onPointerEnter={() => preloadTool(exercise)}
              onPointerDown={() => preloadTool(exercise)}
              onFocus={() => preloadTool(exercise)}
              className="min-h-11 rounded-lg px-1 font-bold text-[#6E5F47] underline underline-offset-4 transition-colors hover:text-[#5c4f3b] aria-pressed:no-underline aria-pressed:bg-[#EFF3E7] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40"
            >
              {t[exercise]}
            </button>,
          ])}
        </span>
      </div>
      {open === 'breathe' && (
        <BreathingExercise lang={lang} source={source} onClose={close} />
      )}
      {open === 'ground' && (
        <GroundingExercise lang={lang} source={source} onClose={close} />
      )}
      {open === 'game' && (
        <div className="mt-5">
          <FindThePair lang={lang} source={source} onClose={close} />
        </div>
      )}
    </div>
  );
}
