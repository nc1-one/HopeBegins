'use client';

import { useRef, type ReactNode } from 'react';
import styles from './calendar.module.css';

const STROKES = [
  'M3 9 C 60 3, 120 13, 197 5',
  'M3 6 C 50 11, 130 3, 197 8',
  'M3 8 C 70 12, 110 2, 197 9',
];

/** Words with a green marker line across them when `on`. */
export function Marker({
  on,
  seed = 0,
  isUnderline = false,
  children,
}: {
  on: boolean;
  seed?: number;
  /** Draws the line under the words, for something they're keeping. */
  isUnderline?: boolean;
  children: ReactNode;
}) {
  return (
    <span
      className={`${styles.struck} ${on ? styles.on : ''} ${
        isUnderline ? styles.underline : ''
      }`}
    >
      <span className={styles.words}>{children}</span>
      <svg
        aria-hidden
        className={styles.marker}
        viewBox="0 0 200 14"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d={STROKES[seed % STROKES.length]}
          stroke="var(--cal-ink)"
          strokeWidth={isUnderline ? 7 : 4}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}

/**
 * A line to cross out. A tap does it, and so does dragging a finger across
 * the words: the marker follows the finger, like on paper.
 */
export function CrossOut({
  on,
  seed,
  text,
  onToggle,
  className,
}: {
  on: boolean;
  seed: number;
  text: string;
  onToggle: () => void;
  className: string;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ x: number; ink: number; isInking: boolean }>(null);
  const skipClick = useRef(false);

  const setInk = (ink: number) =>
    buttonRef.current?.style.setProperty('--ink', String(ink));

  const move = (event: React.PointerEvent) => {
    const now = drag.current;
    const words = buttonRef.current?.firstElementChild;
    if (!now || on || !words) return;
    if (!now.isInking && Math.abs(event.clientX - now.x) < 10) return;
    now.isInking = true;
    const box = words.getBoundingClientRect();
    const at = (event.clientX - box.left) / box.width;
    now.ink = Math.max(now.ink, Math.min(Math.max(at, 0), 1));
    setInk(now.ink);
  };
  const lift = () => {
    const now = drag.current;
    drag.current = null;
    if (!now?.isInking) return;
    setInk(0);
    skipClick.current = true;
    // The click that follows a drag comes right after this.
    window.setTimeout(() => (skipClick.current = false), 60);
    if (now.ink > 0.4) onToggle();
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-pressed={on}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        drag.current = { x: event.clientX, ink: 0, isInking: false };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={move}
      onPointerUp={lift}
      onPointerCancel={() => {
        drag.current = null;
        setInk(0);
      }}
      onClick={() => {
        if (!skipClick.current) onToggle();
      }}
      className={`touch-pan-y select-none ${className}`}
    >
      <Marker on={on} seed={seed}>
        {text}
      </Marker>
    </button>
  );
}
