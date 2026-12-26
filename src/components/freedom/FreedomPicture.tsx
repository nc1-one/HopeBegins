'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';

import { FREEDOM_PHOTOS } from '@/lib/freedom/photos';
import type { FreedomSlug } from '@/lib/freedom/types';

const COLS = 7;
const ROWS = 3;

/** Which piece each day lights: day n lights ORDER[n - 1]. */
const ORDER = [
  15, 3, 10, 19, 6, 0, 12, 17, 8, 1, 20, 5, 14, 9, 2, 18, 11, 7, 16, 4, 13,
];

/**
 * The piece a day just finished lights. It waits, grey, until it is fully
 * on screen (the page scrolls up to it), then flips over to show its
 * colour side, so people see what finishing a day did. With reduced
 * motion the flip ends at once.
 */
function FlipPiece({
  url,
  slice,
  seam,
}: {
  url: string;
  slice: CSSProperties;
  seam: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = setTimeout(() => setPlay(true), 350);
      },
      { threshold: 1 }
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, []);
  return (
    <span ref={ref} className="relative z-10 block [perspective:700px]">
      <span
        className={`relative block h-full w-full [transform-style:preserve-3d] ${
          play ? 'animate-[hb-flip_1100ms_var(--hb-ease-out)_both]' : ''
        }`}
      >
        {/* The grey side, as the piece looked before today. */}
        <span
          className="absolute inset-0 block grayscale [backface-visibility:hidden] shadow-[inset_0_0_0_1px_rgba(252,253,250,0.6)]"
          style={{
            ...slice,
            backgroundImage: `linear-gradient(rgba(233,230,223,0.5), rgba(233,230,223,0.5)), ${url}`,
            backgroundSize: `100% 100%, ${slice.backgroundSize}`,
            backgroundPosition: `0 0, ${slice.backgroundPosition}`,
          }}
        />
        {/* The colour side, turned away until the flip. */}
        <span
          className={`absolute inset-0 block [backface-visibility:hidden] [transform:rotateY(180deg)] ${seam}`}
          style={{ ...slice, backgroundImage: url }}
        />
      </span>
      {/* A ring once it lands, so the eye finds the new piece. */}
      {play && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 block animate-[hb-ring_1000ms_ease-out_1000ms_both] shadow-[inset_0_0_0_3px_#fff]"
        />
      )}
    </span>
  );
}

/**
 * A path's photo in 21 pieces. The whole place shows faint and grey from
 * the start; each day done brings one piece into colour. At 21 the seams
 * go and the photo is whole.
 */
export function FreedomPicture({
  slug,
  done,
  label,
  compact = false,
  fresh,
  className = '',
}: {
  slug: FreedomSlug;
  /** Days done, 0 to 21. */
  done: number;
  /** What the picture shows, for screen readers; empty when decorative. */
  label?: string;
  /** Cards: the small file. */
  compact?: boolean;
  /** A day just finished: its piece flips over to its colour side. */
  fresh?: number;
  className?: string;
}) {
  const photo = FREEDOM_PHOTOS[slug];
  const url = `url(${compact ? photo.small : photo.src})`;
  const count = Math.min(COLS * ROWS, Math.max(0, done));
  const lit = new Set(ORDER.slice(0, count));
  const whole = count === COLS * ROWS;
  const freshPiece = fresh ? ORDER[fresh - 1] : undefined;
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`relative block aspect-[3/2] w-full overflow-hidden bg-[#E9E6DF] ${className}`}
    >
      <span
        className="absolute inset-0 block bg-cover bg-center opacity-50 grayscale"
        style={{ backgroundImage: url }}
      />
      <span className="absolute inset-0 grid grid-cols-7 grid-rows-3">
        {Array.from({ length: COLS * ROWS }, (_, i) => {
          if (!lit.has(i))
            return (
              <span
                key={i}
                className="block shadow-[inset_0_0_0_1px_rgba(252,253,250,0.6)]"
              />
            );
          const slice: CSSProperties = {
            backgroundSize: `${COLS * 100}% ${ROWS * 100}%`,
            backgroundPosition: `${((i % COLS) * 100) / (COLS - 1)}% ${
              (Math.floor(i / COLS) * 100) / (ROWS - 1)
            }%`,
          };
          const seam = whole
            ? ''
            : 'shadow-[inset_0_0_0_1px_rgba(252,253,250,0.85)]';
          return i === freshPiece ? (
            <FlipPiece
              key={`${i}-${fresh}`}
              url={url}
              slice={slice}
              seam={seam}
            />
          ) : (
            <span
              key={i}
              className={`block ${seam}`}
              style={{ ...slice, backgroundImage: url }}
            />
          );
        })}
      </span>
    </span>
  );
}
