import type { Feeling } from '@/lib/fliptalk/words';

/**
 * How a card felt, cool to warm: heavy and uneasy in blues, okay in a quiet
 * grey, good and loved it in warm reds. A diverging scale around a neutral
 * middle, so the recap reads at a glance. Each face also has its own
 * expression, so the colour is never the only cue.
 */
export const FEELING_COLORS: Record<Feeling, string> = {
  1: '#3D46A8',
  2: '#6F7FDB',
  3: '#ADA8A0',
  4: '#DB6436',
  5: '#B3245A',
};

const heart = (cx: number, cy: number) =>
  `M${cx} ${cy + 3}l-3.4-3.3a2 2 0 0 1 3.4-2.4a2 2 0 0 1 3.4 2.4z`;

/** A round face for a feeling, drawn so it looks the same on every phone. */
export function Face({
  feeling,
  className = 'h-10 w-10',
}: {
  feeling: Feeling;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={className}>
      <FaceShapes feeling={feeling} />
    </svg>
  );
}

/** The face itself, 40 units wide, for drawing inside another SVG. */
export function FaceShapes({ feeling }: { feeling: Feeling }) {
  const stroke = {
    stroke: 'white',
    strokeWidth: 2.4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };
  return (
    <>
      <circle cx="20" cy="20" r="20" fill={FEELING_COLORS[feeling]} />
      {feeling === 1 && (
        <>
          <path d="M11 14.5l5.5 2M29 14.5l-5.5 2" {...stroke} />
          <path d="M13 29q7-6 14 0" {...stroke} />
        </>
      )}
      {feeling > 1 && feeling < 5 && (
        <>
          <circle cx="14" cy="16" r="2.3" fill="white" />
          <circle cx="26" cy="16" r="2.3" fill="white" />
        </>
      )}
      {feeling === 2 && <path d="M12.5 27.5q2.5-2.4 5 0t5 0t5 0" {...stroke} />}
      {feeling === 3 && <path d="M14 26.5h12" {...stroke} />}
      {feeling === 4 && <path d="M13 24q7 7 14 0" {...stroke} />}
      {feeling === 5 && (
        <>
          <path d={heart(14, 13.5)} fill="white" />
          <path d={heart(26, 13.5)} fill="white" />
          <path d="M12 22.5q8 11 16 0z" fill="white" />
        </>
      )}
    </>
  );
}
