'use client';

import { useRef, useState } from 'react';
import { ToolExercise } from '@/components/tools/ToolExercise';
import { UrgeWave } from '@/components/tools/UrgeWave';
import {
  chipClass,
  optionClass,
  primaryClass,
} from '@/components/tools/toolStyles';
import type { Lang } from '@/lib/i18n';
import { useMarkExercise } from '@/lib/exerciseActivity';
// The light parts of Freedom only: the index carries every path's days.
import { FREEDOM_COPY, freedomLang } from '@/lib/freedom/copy';
import { kitDay, kitPicks } from '@/lib/freedom/kit';
import type {
  FreedomPath,
  FreedomTool,
  Practice as PracticeType,
} from '@/lib/freedom/types';

/** A guided tool, or the urge wave with their own swap list. */

/**
 * Words that, in a prompt, already say how to answer (tap, pick, piliin,
 * touche, tippe, toca, 눌러): then the page adds no hint of its own.
 * Korean words match inside a word, since their endings change.
 */
const SAYS_HOW_WORDS = [
  'tap',
  'i-tap',
  'pick',
  'piliin',
  'pumili',
  'touche',
  'choisis',
  'coche',
  'sélectionne',
  'tippe',
  'tipp',
  'wähl',
  'wähle',
  'such dir',
  'antippen',
  'toca',
  'tócalo',
  'tócala',
  'elige',
  'escoge',
  'marca',
  '눌러',
  '누르',
  '골라',
  '고르',
];
const HANGUL = /[\uac00-\ud7af]/;
const saysHow = (prompt: string) =>
  SAYS_HOW_WORDS.some((word) =>
    HANGUL.test(word)
      ? prompt.includes(word)
      : new RegExp(`(?<![\\p{L}-])${word}(?!\\p{L})`, 'iu').test(prompt)
  );

export function FreedomToolPanel({
  tool,
  lang,
  swaps,
  onClose,
  onFinish,
}: {
  tool: FreedomTool;
  lang: Lang;
  swaps?: string[];
  onClose: () => void;
  onFinish?: () => void;
}) {
  // ToolExercise marks its own; the urge wave is new and doesn't.
  useMarkExercise(tool === 'urge');
  return tool === 'urge' ? (
    <UrgeWave
      lang={lang}
      source="freedom"
      swaps={swaps}
      onClose={onClose}
      onFinish={onFinish}
    />
  ) : (
    <ToolExercise
      kind={tool}
      lang={lang}
      source="freedom"
      onClose={onClose}
      onFinish={onFinish}
    />
  );
}

export function Practice({
  path,
  practice,
  lang,
  picks,
  allPicks,
  totals,
  onPicks,
  onGoTo,
}: {
  path: FreedomPath;
  practice: PracticeType;
  lang: Lang;
  picks: number[];
  allPicks: Record<number, number[]>;
  /** "12 porn-free days", "5 missions done": for the plan. */
  totals: string[];
  onPicks: (picks: number[]) => void;
  onGoTo: (day: number) => void;
}) {
  const t = FREEDOM_COPY[freedomLang(lang)];
  const [toolOpen, setToolOpen] = useState(false);
  const [lastTapped, setLastTapped] = useState<number>();
  const startRef = useRef<HTMLButtonElement>(null);

  if (practice.kind === 'tool') {
    return (
      <div>
        <p className="leading-relaxed">{practice.prompt}</p>
        {toolOpen ? (
          <FreedomToolPanel
            tool={practice.tool}
            lang={lang}
            swaps={kitPicks(path, allPicks, 'swaps')}
            onClose={() => {
              setToolOpen(false);
              requestAnimationFrame(() => startRef.current?.focus());
            }}
          />
        ) : (
          <button
            ref={startRef}
            type="button"
            className={`mt-4 ${primaryClass}`}
            onClick={() => setToolOpen(true)}
          >
            {t.open}
          </button>
        )}
      </div>
    );
  }

  if (practice.kind === 'pick') {
    const toggle = (index: number) => {
      const on = picks.includes(index);
      onPicks(
        on
          ? picks.filter((n) => n !== index)
          : [...picks, index].sort((a, b) => a - b)
      );
      setLastTapped(on ? undefined : index);
    };
    const reply =
      practice.replies && lastTapped !== undefined
        ? practice.replies[lastTapped]
        : undefined;
    return (
      <div>
        <p className="leading-relaxed">{practice.prompt}</p>
        {/* Most prompts already say "Tap all that fit"; one with answers
            asks for one thing. */}
        {!practice.replies && !saysHow(practice.prompt) && (
          <p className="mt-1 text-sm text-[#8A7D68]">{t.pickHint}</p>
        )}
        <div className="mt-3 flex flex-wrap gap-2">
          {practice.options.map((option, index) => (
            <button
              key={option}
              type="button"
              aria-pressed={picks.includes(index)}
              onClick={() => toggle(index)}
              className={`${chipClass} h-auto py-2 text-left`}
            >
              {option}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {reply && (
            <p className="hb-panel-in mt-4 rounded-xl border-l-4 border-[#AEC488] bg-white px-4 py-3 leading-relaxed">
              <span className="font-semibold">
                {practice.options[lastTapped!]}
              </span>{' '}
              {reply}
            </p>
          )}
          {practice.kit && picks.length > 0 && (
            <p className="mt-3 text-sm text-[#8A7D68]">{t.pickedSaved}</p>
          )}
        </div>
      </div>
    );
  }

  if (practice.kind === 'try') {
    return (
      <div>
        <p className="leading-relaxed">{practice.prompt}</p>
        {!saysHow(practice.prompt) && (
          <p className="mt-1 text-sm text-[#8A7D68]">{t.tryHint}</p>
        )}
        <ul className="mt-3 space-y-2">
          {practice.options.map((option, index) => (
            <li key={option}>
              <button
                type="button"
                aria-pressed={picks.includes(index)}
                onClick={() => onPicks(picks.includes(index) ? [] : [index])}
                className={optionClass}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  // Day 21: the plan they built.
  return (
    <div>
      <p className="leading-relaxed">{practice.prompt}</p>
      <div className="mt-4 rounded-2xl border border-[#DFE7CF] bg-white p-5">
        <h3 className="font-playfair text-2xl tracking-[-0.02em]">
          {t.plan.title}
        </h3>
        <dl className="mt-3 divide-y divide-[#EFF3E7]">
          {Object.entries(path.kit).map(([key, heading]) => {
            const items = kitPicks(path, allPicks, key);
            const from = kitDay(path, key);
            return (
              <div key={key} className="py-3">
                <dt className="font-poppins text-sm font-semibold uppercase tracking-wide text-[#8A7D68]">
                  {heading}
                </dt>
                <dd className="mt-1">
                  {items.length ? (
                    <ul className="list-disc space-y-0.5 pl-5 marker:text-[#AEC488]">
                      {items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-[#8A7D68]">
                      {t.plan.empty}{' '}
                      <button
                        type="button"
                        onClick={() => onGoTo(from)}
                        className="font-semibold text-[#6E5F47] underline underline-offset-4"
                      >
                        {t.plan.from(from)}
                      </button>
                    </p>
                  )}
                </dd>
              </div>
            );
          })}
          <div className="py-3">
            <dt className="font-poppins text-sm font-semibold uppercase tracking-wide text-[#8A7D68]">
              {t.plan.wins}
            </dt>
            <dd className="mt-1">
              <ul className="space-y-0.5">
                {totals.map((line) => (
                  <li
                    key={line}
                    className="font-playfair text-2xl tracking-[-0.02em] tabular-nums"
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </div>
      <p className="mt-3 text-sm text-[#8A7D68]">{t.plan.keep}</p>
    </div>
  );
}
