'use client';

import { useEffect, useRef, useState } from 'react';
import type { FreedomSlug } from '@/lib/freedom/types';

/**
 * Each path's picture, filling in as days are done, never going back:
 * the porn path climbs a mountain trail to the summit, the anxiety path
 * sails a bangka from choppy water to a calm island, the overthinking
 * path untangles a string until the kite flies, the unforgiveness path
 * sets down a stone a day on the way to a shady tree, and the guilt and
 * shame path lifts its head as the cloud clears and a plant grows a leaf
 * a day. Drawn flat in the site's colours, with a sun that rises as the
 * days add up. A newly done day eases into place; with reduced motion it
 * simply appears.
 */

const BROWN = '#6E5F47';
const MUTED = '#B8AE98';
const SAGE = '#AEC488';
const SAGE_DARK = '#8FA86A';
const LEAF_LIGHT = '#DFE7CF';
const PALE = '#EFF3E7';
const SEA = '#91AFAA';
const SUN = '#F2D394';
const W = 360;
const H = 220;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (t: number) => Math.min(1, Math.max(0, t));

/** Eases a number to its new value, so a done day moves into place. */
function useTweened(target: number, duration = 1100) {
  const [value, setValue] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = from.current;
    if (start === target) return;
    // Reduced motion: the first frame lands on the new value.
    const length = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 0
      : duration;
    const began = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const t = length ? clamp((now - began) / length) : 1;
      const eased = 1 - Math.pow(1 - t, 3);
      const next = lerp(start, target, eased);
      from.current = next;
      setValue(next);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);
  return value;
}

/** Points spaced evenly along a polyline, by length. */
function along(points: [number, number][], count: number) {
  const lengths = points
    .slice(1)
    .map(([x, y], i) => Math.hypot(x - points[i][0], y - points[i][1]));
  const total = lengths.reduce((a, b) => a + b, 0);
  const at = (fraction: number): [number, number] => {
    let distance = clamp(fraction) * total;
    for (let i = 0; i < lengths.length; i++) {
      if (distance <= lengths[i] || i === lengths.length - 1) {
        const t = lengths[i] ? clamp(distance / lengths[i]) : 0;
        return [
          lerp(points[i][0], points[i + 1][0], t),
          lerp(points[i][1], points[i + 1][1], t),
        ];
      }
      distance -= lengths[i];
    }
    return points[points.length - 1];
  };
  return {
    at,
    marks: Array.from({ length: count }, (_, i) => at((i + 1) / count)),
  };
}

function Sky({ p }: { p: number }) {
  const sunY = lerp(150, 46, p);
  return (
    <>
      <rect width={W} height={H} fill="#F7F5EF" />
      <circle
        cx={W * 0.72}
        cy={sunY}
        r={22}
        fill={SUN}
        opacity={0.4 + p * 0.6}
      />
      <g fill="#FFFFFF" opacity="0.9">
        <ellipse cx="70" cy="40" rx="26" ry="8" />
        <ellipse cx="88" cy="34" rx="16" ry="8" />
        <ellipse cx="268" cy="26" rx="22" ry="6" />
      </g>
    </>
  );
}

const TRAIL: [number, number][] = [
  [64, 204],
  [246, 182],
  [110, 160],
  [224, 138],
  [134, 116],
  [204, 96],
  [158, 78],
  [186, 62],
  [180, 46],
];

function Climb({ v, compact }: { v: number; compact: boolean }) {
  const p = v / 21;
  const trail = along(TRAIL, 21);
  const [wx, wy] = trail.at(p);
  const done = Math.floor(v + 0.001);
  return (
    <>
      <Sky p={p} />
      <path d="M-10 220 L86 104 L170 220 Z" fill={PALE} />
      <path d="M12 220 L180 40 L350 220 Z" fill={LEAF_LIGHT} />
      <path
        d="M180 40 L196 58 L186 56 L180 64 L172 56 L164 58 Z"
        fill="#FFFFFF"
      />
      <polyline
        points={TRAIL.map(([x, y]) => `${x},${y}`).join(' ')}
        fill="none"
        stroke={MUTED}
        strokeWidth="2"
        strokeDasharray="1 6"
        strokeLinecap="round"
      />
      {!compact &&
        trail.marks.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i < done ? 4 : 2.5}
            fill={i < done ? SAGE_DARK : '#D8D2C4'}
          />
        ))}
      {done >= 21 ? (
        <g>
          <line
            x1="180"
            y1="44"
            x2="180"
            y2="16"
            stroke={BROWN}
            strokeWidth="2.5"
          />
          <path d="M180 16 L204 23 L180 30 Z" fill={SAGE} stroke={SAGE_DARK} />
        </g>
      ) : (
        <g transform={`translate(${wx} ${wy})`}>
          <circle cy="-9" r="5" fill={BROWN} />
          <path d="M-5 -2 Q0 -6 5 -2 L4 6 L-4 6 Z" fill={BROWN} />
        </g>
      )}
    </>
  );
}

function Boat({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <line x1="-26" y1="2" x2="26" y2="2" stroke={BROWN} strokeWidth="2" />
      <line x1="-14" y1="-2" x2="-20" y2="2" stroke={BROWN} strokeWidth="1.5" />
      <line x1="14" y1="-2" x2="20" y2="2" stroke={BROWN} strokeWidth="1.5" />
      <path d="M-18 -6 L18 -6 L12 2 L-12 2 Z" fill={BROWN} />
      <line x1="0" y1="-6" x2="0" y2="-34" stroke={BROWN} strokeWidth="1.5" />
      <path d="M1 -33 L18 -10 L1 -10 Z" fill="#FFFFFF" stroke={MUTED} />
    </g>
  );
}

function Water({ v, compact }: { v: number; compact: boolean }) {
  const p = v / 21;
  const amp = lerp(9, 1.2, p);
  const done = Math.floor(v + 0.001);
  const wave = (base: number, phase: number) =>
    Array.from({ length: 37 }, (_, i) => {
      const x = (i / 36) * W;
      const y = base + Math.sin(i * 0.9 + phase) * amp;
      return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');
  const route = along(
    [
      [46, 166],
      [150, 172],
      [250, 162],
    ],
    21
  );
  const [bx] = route.at(p);
  const boatX = lerp(46, 238, p);
  return (
    <>
      <Sky p={p} />
      <path d="M232 146 Q276 108 326 146 Z" fill={SAGE} />
      <line
        x1="284"
        y1="128"
        x2="290"
        y2="102"
        stroke={BROWN}
        strokeWidth="2.5"
      />
      <path
        d="M290 102 Q300 96 310 104 M290 102 Q282 92 272 100 M290 102 Q296 88 304 90"
        stroke={SAGE_DARK}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <rect y="146" width={W} height={H - 146} fill="#D3E1DE" />
      <path
        d={`${wave(150, 0)} L${W} ${H} L0 ${H} Z`}
        fill={SEA}
        opacity="0.45"
      />
      <path
        d={wave(178, 1.7)}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2"
        opacity="0.7"
      />
      <path
        d={wave(200, 3.1)}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2"
        opacity="0.5"
      />
      {!compact &&
        route.marks.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y + 14}
            r={i < done ? 3.5 : 2}
            fill={i < done ? '#FFFFFF' : '#D8E3E1'}
            stroke={i < done ? SAGE_DARK : 'none'}
          />
        ))}
      <Boat
        x={done >= 21 ? 238 : Math.max(boatX, bx - 4)}
        y={152 + Math.sin(v * 2) * amp * 0.3}
      />
    </>
  );
}

function Kite({ v }: { v: number }) {
  const p = v / 21;
  const anchor: [number, number] = [58, 196];
  const kite: [number, number] = [lerp(120, 284, p), lerp(176, 50, p)];
  const loops = 6;
  const radius = lerp(16, 0, Math.pow(p, 0.8));
  const dx = kite[0] - anchor[0];
  const dy = kite[1] - anchor[1];
  const length = Math.hypot(dx, dy);
  const ux = dx / length;
  const uy = dy / length;
  const sag = lerp(10, 18, p);
  const string = Array.from({ length: 121 }, (_, i) => {
    const t = i / 120;
    // A coil along the line that loosens to nothing, with a gentle sag.
    const theta = t * loops * Math.PI * 2;
    const along = t * length + radius * Math.sin(theta) * 0.9;
    const across = radius * (1 - Math.cos(theta)) - Math.sin(t * Math.PI) * sag;
    const x = anchor[0] + ux * along - uy * across;
    const y = anchor[1] + uy * along + ux * across;
    return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');
  const tilt = lerp(-50, -12, p);
  return (
    <>
      <Sky p={p} />
      <path
        d={`M0 196 Q90 188 180 196 T${W} 194 L${W} ${H} L0 ${H} Z`}
        fill={LEAF_LIGHT}
      />
      <path
        d="M0 206 Q120 200 220 208 T360 204 L360 220 L0 220 Z"
        fill={SAGE}
        opacity="0.6"
      />
      <path
        d={string}
        fill="none"
        stroke={BROWN}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <rect
        x={anchor[0] - 3}
        y={anchor[1] - 8}
        width="6"
        height="12"
        rx="2"
        fill={BROWN}
      />
      <g transform={`translate(${kite[0]} ${kite[1]}) rotate(${tilt})`}>
        <path
          d="M0 -24 L16 0 L0 30 L-16 0 Z"
          fill={SAGE}
          stroke={SAGE_DARK}
          strokeWidth="1.5"
        />
        <path
          d="M0 -24 L0 30 M-16 0 L16 0"
          stroke={SAGE_DARK}
          strokeWidth="1"
        />
        <path
          d="M0 30 Q8 42 0 54 Q-8 66 0 78"
          fill="none"
          stroke={MUTED}
          strokeWidth="1.5"
        />
        {[44, 60, 74].map((y) => (
          <path
            key={y}
            d={`M-5 ${y - 3} L5 ${y + 3} M-5 ${y + 3} L5 ${y - 3}`}
            stroke="#E8A79B"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        ))}
      </g>
    </>
  );
}

/** A walker, leaning under a sack that empties as the days add up. */
function Walker({ x, y, p }: { x: number; y: number; p: number }) {
  const lean = lerp(5, 0, p);
  const sack = lerp(11, 0, p);
  return (
    <g transform={`translate(${x} ${y})`}>
      {sack > 1 && (
        <>
          <circle cx={lean - 8} cy={-21} r={sack} fill={MUTED} />
          <line
            x1={lean - 8}
            y1={-21 - sack * 0.6}
            x2={lean}
            y2={-25}
            stroke={BROWN}
            strokeWidth="1.5"
          />
        </>
      )}
      <path
        d={`M-4 0 L0 -12 L4 0 M0 -12 L${lean} -26`}
        stroke={BROWN}
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx={lean * 1.3} cy={-32} r="5" fill={BROWN} />
    </g>
  );
}

const ROAD: [number, number][] = [
  [26, 204],
  [110, 199],
  [190, 191],
  [272, 180],
];

function Stones({ v, compact }: { v: number; compact: boolean }) {
  const p = v / 21;
  const road = along(ROAD, 21);
  const done = Math.floor(v + 0.001);
  const [wx, wy] = road.at(p);
  const crown = lerp(14, 30, p);
  return (
    <>
      <Sky p={p} />
      <path
        d={`M0 194 Q120 182 240 190 T${W} 178 L${W} ${H} L0 ${H} Z`}
        fill={LEAF_LIGHT}
      />
      <path
        d="M0 210 Q140 202 260 210 T360 204 L360 220 L0 220 Z"
        fill={SAGE}
        opacity="0.5"
      />
      <polyline
        points={ROAD.map(([x, y]) => `${x},${y}`).join(' ')}
        fill="none"
        stroke={MUTED}
        strokeWidth="2"
        strokeDasharray="1 6"
        strokeLinecap="round"
      />
      <line
        x1="300"
        y1="182"
        x2="300"
        y2="132"
        stroke={BROWN}
        strokeWidth="4"
      />
      <circle cx="300" cy={150 - crown * 0.6} r={crown} fill={SAGE} />
      <circle
        cx={300 + crown * 0.45}
        cy={150 - crown * 0.9}
        r={crown * 0.55}
        fill={SAGE_DARK}
        opacity="0.5"
      />
      {done >= 21 &&
        [
          [-16, -22],
          [10, -34],
          [18, -12],
          [-6, -40],
        ].map(([dx, dy]) => (
          <circle
            key={`${dx}${dy}`}
            cx={300 + dx}
            cy={150 - crown * 0.6 + dy * 0.6}
            r="3"
            fill={SUN}
          />
        ))}
      {!compact &&
        road.marks.map(([x, y], i) =>
          i < done ? (
            <ellipse key={i} cx={x} cy={y + 7} rx="4.5" ry="3" fill={MUTED} />
          ) : (
            <circle key={i} cx={x} cy={y + 7} r="1.5" fill="#D8D2C4" />
          )
        )}
      <Walker x={wx} y={wy} p={p} />
    </>
  );
}

function Lift({ v }: { v: number }) {
  const p = v / 21;
  const done = Math.floor(v + 0.001);
  const cloudX = lerp(132, 46, p);
  const cloudY = lerp(86, 40, p);
  const cloud = lerp(1, 0.5, p);
  const rain = clamp(1 - p * 1.6);
  const shoulder: [number, number] = [lerp(3, 0, p), lerp(-29, -33, p)];
  const head: [number, number] = [lerp(9, 0, p), lerp(-31, -41, p)];
  const arm = lerp(2, 9, p);
  const stem = (n: number) => 8 + 84 * (n / 21);
  return (
    <>
      <Sky p={p} />
      <path
        d={`M0 196 Q100 188 200 194 T${W} 190 L${W} ${H} L0 ${H} Z`}
        fill={LEAF_LIGHT}
      />
      <g
        transform={`translate(${cloudX} ${cloudY}) scale(${cloud})`}
        opacity={lerp(1, 0.45, p)}
      >
        {rain > 0 &&
          [-24, -12, 0, 12, 24].map((x) => (
            <line
              key={x}
              x1={x}
              y1="14"
              x2={x - 5}
              y2="40"
              stroke={SEA}
              strokeWidth="2"
              strokeLinecap="round"
              opacity={rain}
            />
          ))}
        <ellipse cx="0" cy="0" rx="40" ry="16" fill="#D9D4CA" />
        <ellipse cx="-14" cy="-10" rx="18" ry="14" fill="#D9D4CA" />
        <ellipse cx="12" cy="-12" rx="20" ry="16" fill="#D9D4CA" />
      </g>
      <g transform="translate(132 196)">
        <path
          d={`M-4 0 L0 -14 L4 0 M0 -14 L${shoulder[0]} ${shoulder[1]} M${shoulder[0]} ${shoulder[1] + 3} L${-arm} -16 M${shoulder[0]} ${shoulder[1] + 3} L${arm + shoulder[0]} -16`}
          stroke={BROWN}
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx={head[0]} cy={head[1]} r="5.5" fill={BROWN} />
      </g>
      <g transform="translate(232 196)">
        <line
          x1="0"
          y1="0"
          x2="0"
          y2={-stem(v)}
          stroke={SAGE_DARK}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {Array.from({ length: Math.min(done, 21) }, (_, i) => {
          const side = i % 2 ? 1 : -1;
          const y = -stem(i + 1) + 6;
          return (
            <ellipse
              key={i}
              cx={side * 6}
              cy={y}
              rx="6"
              ry="2.6"
              fill={i % 3 ? SAGE : SAGE_DARK}
              transform={`rotate(${side * -32} ${side * 6} ${y})`}
            />
          );
        })}
        {done >= 21 && (
          <g transform={`translate(0 ${-stem(21) - 4})`}>
            {[0, 72, 144, 216, 288].map((angle) => (
              <ellipse
                key={angle}
                cx="0"
                cy="-6"
                rx="3.5"
                ry="6"
                fill={SUN}
                transform={`rotate(${angle})`}
              />
            ))}
            <circle r="3" fill={BROWN} />
          </g>
        )}
      </g>
    </>
  );
}

export function FreedomScene({
  slug,
  done,
  label,
  compact = false,
  className = '',
}: {
  slug: FreedomSlug;
  /** Days done, 0 to 21. */
  done: number;
  /** What the picture shows, for screen readers; empty when decorative. */
  label?: string;
  /** Small cards: no day markers. */
  compact?: boolean;
  className?: string;
}) {
  const v = useTweened(Math.min(21, Math.max(0, done)));
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={`block h-auto w-full ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {slug === 'porn' ? (
        <Climb v={v} compact={compact} />
      ) : slug === 'anxiety' ? (
        <Water v={v} compact={compact} />
      ) : slug === 'unforgiveness' ? (
        <Stones v={v} compact={compact} />
      ) : slug === 'guilt-and-shame' ? (
        <Lift v={v} />
      ) : (
        <Kite v={v} />
      )}
    </svg>
  );
}
