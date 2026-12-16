import { FREEDOM_PHOTOS } from '@/lib/freedom/photos';
import type { FreedomSlug } from '@/lib/freedom/types';

const COLS = 7;
const ROWS = 3;

/** Which piece each day lights: day n lights ORDER[n - 1]. */
const ORDER = [
  15, 3, 10, 19, 6, 0, 12, 17, 8, 1, 20, 5, 14, 9, 2, 18, 11, 7, 16, 4, 13,
];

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
  /** A day just finished: its piece fades in. */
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
        {Array.from({ length: COLS * ROWS }, (_, i) =>
          lit.has(i) ? (
            <span
              key={i}
              className={`block ${whole ? '' : 'shadow-[inset_0_0_0_1px_rgba(252,253,250,0.85)]'} ${
                i === freshPiece
                  ? 'animate-[hb-piece_900ms_var(--hb-ease-out)_both]'
                  : ''
              }`}
              style={{
                backgroundImage: url,
                backgroundSize: `${COLS * 100}% ${ROWS * 100}%`,
                backgroundPosition: `${((i % COLS) * 100) / (COLS - 1)}% ${
                  (Math.floor(i / COLS) * 100) / (ROWS - 1)
                }%`,
              }}
            />
          ) : (
            <span
              key={i}
              className="block shadow-[inset_0_0_0_1px_rgba(252,253,250,0.6)]"
            />
          )
        )}
      </span>
    </span>
  );
}
