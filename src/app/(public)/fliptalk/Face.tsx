import type { Feeling } from '@/lib/fliptalk/words';

/**
 * How a card felt, cool to warm: heavy and uneasy in blues, okay in a
 * quiet sand, good and loved it in warm apricot and rose. A diverging
 * scale around a neutral middle, so the recap reads at a glance. These are
 * the strong colours, for dots on the chart and the face's lines.
 */
export const FEELING_COLORS: Record<Feeling, string> = {
  1: '#4F5AA6',
  2: '#7092DA',
  3: '#B7AE9F',
  4: '#DA6E34',
  5: '#B33A72',
};

/** The same colours, pale: the fill of each face. */
const FEELING_TINTS: Record<Feeling, string> = {
  1: '#E4E6F6',
  2: '#E4ECFB',
  3: '#F1EEE8',
  4: '#FCE6D8',
  5: '#F7DFEA',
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

/**
 * The face itself, 40 units wide, for drawing inside another SVG: a pale
 * round face with its expression drawn in the feeling's colour. Each
 * feeling has its own expression, so colour is never the only cue.
 */
export function FaceShapes({ feeling }: { feeling: Feeling }) {
  const color = FEELING_COLORS[feeling];
  const stroke = {
    stroke: color,
    strokeWidth: 2.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };
  return (
    <>
      <circle
        cx="20"
        cy="20"
        r="19"
        fill={FEELING_TINTS[feeling]}
        stroke={color}
        strokeWidth={2}
      />
      {feeling === 1 && (
        <>
          <path d="M11.5 15l5 1.8M28.5 15l-5 1.8" {...stroke} />
          <path d="M13.5 28.5q6.5-5.5 13 0" {...stroke} />
        </>
      )}
      {feeling > 1 && feeling < 5 && (
        <>
          <circle cx="14.5" cy="16" r="2.2" fill={color} />
          <circle cx="25.5" cy="16" r="2.2" fill={color} />
        </>
      )}
      {feeling === 2 && (
        <path d="M13 27q2.33-2.2 4.67 0t4.67 0t4.67 0" {...stroke} />
      )}
      {feeling === 3 && <path d="M14.5 26h11" {...stroke} />}
      {feeling === 4 && <path d="M13.5 23.5q6.5 6.5 13 0" {...stroke} />}
      {feeling === 5 && (
        <>
          <path d={heart(14.5, 13.5)} fill={color} />
          <path d={heart(25.5, 13.5)} fill={color} />
          <path d="M12.5 22.5q7.5 10 15 0z" fill={color} />
        </>
      )}
    </>
  );
}
