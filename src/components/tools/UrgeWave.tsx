'use client';

import { useEffect, useRef, useState } from 'react';
import type { FeelingLang } from '@/lib/feelingPages';
import type { ToolSource } from '@/services/analyticsService';
import { analyticsService } from '@/services/analyticsService';
import {
  chipClass,
  panelClass,
  primaryClass,
  quietClass,
  secondaryClass,
} from './toolStyles';

/**
 * Urge surfing: an urge is a wave that rises, peaks and falls within
 * minutes when nothing feeds it. Rate it, ride it for two and a half
 * minutes with slow breathing and a wave drawn rising and falling, then
 * rate it again. Nothing picked here is saved or sent; the site counts only
 * that a wave was started and ridden out.
 */

const RIDE_SECONDS = 150;

interface Words {
  title: string;
  where: string;
  places: string[];
  strong: string;
  ride: string;
  cues: string[];
  breatheIn: string;
  breatheOut: string;
  passed: string;
  stop: string;
  now: string;
  fell: (before: number, after: number) => string;
  same: string;
  swaps: string;
  done: string;
  close: string;
  secondsLeft: (s: number) => string;
}

const WORDS: Record<'en' | 'tl', Words> = {
  en: {
    title: 'Ride the wave',
    where: 'Where do you feel the urge?',
    places: ['Chest', 'Stomach', 'Hands', 'Head', 'Whole body', 'Hard to say'],
    strong: 'How strong is it right now?',
    ride: 'Start riding it',
    cues: [
      'Breathe in slowly, and breathe out longer.',
      'Notice the urge. Where is it? How big is it? Just watch it.',
      'It may feel strongest now. Let it be there and keep breathing.',
      'Feel it start to ease, little by little.',
      'Notice your feet on the floor. You rode it out.',
    ],
    breatheIn: 'In',
    breatheOut: 'Out',
    passed: 'It has passed',
    stop: 'Stop',
    now: 'How strong is it now?',
    fell: (before, after) =>
      `From ${before} to ${after}. That's the wave falling, and you rode it.`,
    same: 'Still strong? Change rooms and do one thing from your list right now.',
    swaps: 'Do one of these next',
    done: 'Done',
    close: 'Close',
    secondsLeft: (s) => `${s} seconds left`,
  },
  tl: {
    title: 'Sakyan ang alon',
    where: 'Saan mo nararamdaman ang urge?',
    places: [
      'Dibdib',
      'Tiyan',
      'Kamay',
      'Ulo',
      'Buong katawan',
      'Hindi ko alam',
    ],
    strong: 'Gaano kalakas ito ngayon?',
    ride: 'Simulan',
    cues: [
      'Huminga nang dahan-dahan, at mas matagal ang buga.',
      'Pansinin ang urge. Nasaan ito? Gaano kalaki? Panoorin lang.',
      'Baka ito na ang pinakamalakas. Hayaan lang at patuloy na huminga.',
      'Ramdamin na humihina na ito, unti-unti.',
      'Ramdamin ang paa mo sa sahig. Nalampasan mo ito.',
    ],
    breatheIn: 'Hinga',
    breatheOut: 'Buga',
    passed: 'Lumipas na',
    stop: 'Itigil',
    now: 'Gaano kalakas ito ngayon?',
    fell: (before, after) =>
      `Mula ${before} naging ${after}. Iyan ang alon na bumababa, at nalampasan mo.`,
    same: 'Malakas pa rin? Lumipat ng kwarto at gawin ang isa sa listahan mo ngayon.',
    swaps: 'Gawin ang isa sa mga ito',
    done: 'Tapos',
    close: 'Isara',
    secondsLeft: (s) => `${s} segundo pa`,
  },
};

const FALLBACK_SWAPS: Record<'en' | 'tl', string[]> = {
  en: [
    'Go for a walk',
    'Splash cold water on my face',
    'Message someone',
    'Leave the room',
  ],
  tl: [
    'Maglakad-lakad',
    'Maghilamos ng malamig na tubig',
    'Mag-message sa isang tao',
    'Lumabas ng kwarto',
  ],
};

const usesReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The wave's height at a moment of the ride: rises, peaks, falls. */
const swell = (t: number) => Math.sin(Math.min(1, Math.max(0, t)) * Math.PI);

function WaveDrawing({ t, still }: { t: number; still: boolean }) {
  const width = 300;
  const height = 120;
  // The whole ride drawn as one swell, with the rider where they are now.
  const points = Array.from({ length: 61 }, (_, i) => {
    const x = (i / 60) * width;
    const y = height - 18 - swell(i / 60) * 70 - Math.sin(i / 3) * 3;
    return [x, y] as const;
  });
  const line = points.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
  const riderX = Math.min(1, Math.max(0, t)) * width;
  const riderY = height - 18 - swell(t) * 70 - Math.sin((t * 60) / 3) * 3;
  return (
    <svg
      viewBox={`-10 -6 ${width + 20} ${height + 6}`}
      className="mt-4 w-full"
      role="img"
      aria-hidden
    >
      <path d={`${line} L${width} ${height} L0 ${height} Z`} fill="#DFE7CF" />
      <path d={line} fill="none" stroke="#91AFAA" strokeWidth="3" />
      <circle
        cx={riderX}
        cy={riderY - 7}
        r="7"
        fill="#6E5F47"
        className={
          still ? undefined : 'transition-all duration-1000 ease-linear'
        }
      />
    </svg>
  );
}

export function UrgeWave({
  lang,
  source,
  onClose,
  onFinish,
  doneNote,
  swaps,
}: {
  lang: FeelingLang;
  source: ToolSource;
  onClose: () => void;
  onFinish?: () => void;
  doneNote?: string;
  /** Their own swap list, from the path's picks. */
  swaps?: string[];
}) {
  const w = WORDS[lang === 'tl' ? 'tl' : 'en'];
  const [stage, setStage] = useState<'notice' | 'ride' | 'after' | 'done'>(
    'notice'
  );
  const [place, setPlace] = useState<number>();
  const [before, setBefore] = useState<number>();
  const [after, setAfter] = useState<number>();
  const [elapsed, setElapsed] = useState(0);
  const [still] = useState(usesReducedMotion);
  const finished = useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panelRef.current?.focus();
  }, [stage]);

  useEffect(() => {
    if (stage !== 'ride') return;
    const started = Date.now() - elapsed * 1000;
    const timer = window.setInterval(() => {
      const seconds = Math.floor((Date.now() - started) / 1000);
      setElapsed(Math.min(RIDE_SECONDS, seconds));
      if (seconds >= RIDE_SECONDS) setStage('after');
    }, 1000);
    return () => window.clearInterval(timer);
    // The ride keeps its own clock once started.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    analyticsService.recordClick(`tool_urge_done_${source}`);
    onFinish?.();
  };

  const t = elapsed / RIDE_SECONDS;
  const cue =
    w.cues[Math.min(w.cues.length - 1, Math.floor(t * w.cues.length))];
  // Breathe in for 4 seconds, out for 6.
  const breathingIn = elapsed % 10 < 4;
  const list = swaps?.length
    ? swaps
    : FALLBACK_SWAPS[lang === 'tl' ? 'tl' : 'en'];

  return (
    <div ref={panelRef} tabIndex={-1} className={panelClass}>
      <h3 className="font-poppins text-lg font-semibold">{w.title}</h3>

      {stage === 'notice' && (
        <>
          <p className="mt-3 font-medium">{w.where}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {w.places.map((label, index) => (
              <button
                key={label}
                type="button"
                aria-pressed={place === index}
                onClick={() => setPlace(index)}
                className={chipClass}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="mt-5 font-medium">{w.strong}</p>
          <Scale label={w.strong} value={before} onPick={setBefore} />
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              className={primaryClass}
              disabled={before === undefined}
              onClick={() => {
                analyticsService.recordClick(`tool_urge_start_${source}`);
                setStage('ride');
              }}
            >
              {w.ride}
            </button>
            <button type="button" className={quietClass} onClick={onClose}>
              {w.close}
            </button>
          </div>
        </>
      )}

      {stage === 'ride' && (
        <>
          <WaveDrawing t={t} still={still} />
          <p className="mt-4 min-h-12 text-lg leading-snug" aria-live="polite">
            {cue}
          </p>
          <div className="mt-3 flex items-center gap-4">
            <span
              aria-hidden
              className={`block h-10 w-10 rounded-full bg-[#AEC488] ${
                still
                  ? ''
                  : `transition-transform ease-in-out ${
                      breathingIn
                        ? 'scale-125 duration-[4000ms]'
                        : 'scale-75 duration-[6000ms]'
                    }`
              }`}
            />
            <span className="font-poppins font-semibold">
              {breathingIn ? w.breatheIn : w.breatheOut}
            </span>
            <span className="ml-auto text-sm tabular-nums text-[#8A7D68]">
              {w.secondsLeft(RIDE_SECONDS - elapsed)}
            </span>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              className={secondaryClass}
              onClick={() => setStage('after')}
            >
              {w.passed}
            </button>
            <button type="button" className={quietClass} onClick={onClose}>
              {w.stop}
            </button>
          </div>
        </>
      )}

      {stage === 'after' && (
        <>
          <p className="mt-3 font-medium">{w.now}</p>
          <Scale
            label={w.now}
            value={after}
            onPick={(value) => {
              setAfter(value);
              setStage('done');
              finish();
            }}
          />
        </>
      )}

      {stage === 'done' && before !== undefined && after !== undefined && (
        <>
          <p className="mt-3 text-lg leading-snug" aria-live="polite">
            {after < before ? w.fell(before, after) : w.same}
          </p>
          {doneNote && <p className="mt-2 font-medium">{doneNote}</p>}
          <p className="mt-5 font-medium">{w.swaps}</p>
          <ul className="mt-2 list-disc space-y-1 pl-6 marker:text-[#AEC488]">
            {list.map((swap) => (
              <li key={swap}>{swap}</li>
            ))}
          </ul>
          <button
            type="button"
            className={`mt-5 ${primaryClass}`}
            onClick={onClose}
          >
            {w.done}
          </button>
        </>
      )}
    </div>
  );
}

function Scale({
  label,
  value,
  onPick,
}: {
  label: string;
  value?: number;
  onPick: (value: number) => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="mt-2 grid grid-cols-5 gap-2 sm:grid-cols-10"
    >
      {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          aria-pressed={value === n}
          onClick={() => onPick(n)}
          className={`${chipClass} justify-center px-0 tabular-nums`}
        >
          {n}
        </button>
      ))}
    </div>
  );
}
