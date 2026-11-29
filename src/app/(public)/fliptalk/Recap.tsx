'use client';

import { useMemo, useState } from 'react';
import { LayoutGrid, Lock, Printer, Shuffle } from 'lucide-react';
import Link from '@/components/ui/LocalLink';
import {
  primaryClass,
  quietClass,
  secondaryClass,
} from '@/components/tools/toolStyles';
import { CARDS, ROUNDS, type CardId, type DeckId } from '@/lib/fliptalk/cards';
import { cardText } from '@/lib/fliptalk/lang';
import { recapOf, type Tap } from '@/lib/fliptalk/recap';
import {
  FEELINGS,
  type Feeling,
  type FlipWords,
  type LangPack,
} from '@/lib/fliptalk/words';
import { analyticsService } from '@/services/analyticsService';
import { Face, FaceShapes, FEELING_COLORS } from './Face';
import { DECK_LOOKS, PAPER_INK } from './looks';

interface Props {
  pack: LangPack;
  deck: DeckId;
  order: CardId[];
  taps: (Tap | null)[];
  solo: boolean;
  onAgain: () => void;
  onPick: () => void;
}

/**
 * The end of a deck: how it felt, card by card. Built from the faces
 * tapped on this phone; nothing of it leaves the phone.
 */
export function Recap({
  pack,
  deck,
  order,
  taps,
  solo,
  onAgain,
  onPick,
}: Props) {
  const t = pack.ui;
  const look = DECK_LOOKS[deck];
  const recap = useMemo(() => recapOf(order, taps), [order, taps]);
  const textOf = (id: CardId) => cardText(pack, id, solo);
  const reading = recap.reading ? t.readings[recap.reading] : undefined;

  const save = () => {
    analyticsService.recordClick('talk_recap_save');
    window.print();
  };

  return (
    <div className={`ft-recap mt-6 max-w-md ${PAPER_INK}`}>
      <p className="flex items-center gap-2 font-poppins text-sm font-bold text-[#6E5F47]">
        <span aria-hidden className={`h-5 w-4 rounded ${look.back}`} />
        {t.decks[deck].name}
      </p>
      <h2 className="mt-2 font-poppins text-3xl font-extrabold leading-tight tracking-[-0.02em]">
        {t.recapTitle}
      </h2>
      <p className="mt-2 leading-relaxed text-[#6E5F47]">
        {recap.felt ? t.recapCount(recap.felt, recap.passed) : t.noneFelt}
      </p>
      <p className="mt-1 flex items-center gap-1.5 text-sm text-[#6E5F47]/85">
        <Lock className="h-3.5 w-3.5" aria-hidden />
        {t.private}
      </p>

      {reading && recap.most && (
        <section
          className={`mt-6 flex gap-4 rounded-3xl p-5 sm:p-6 ${look.wash}`}
        >
          <Face feeling={recap.most.feeling} className="h-14 w-14 shrink-0" />
          <div>
            <p className="font-poppins text-xl font-extrabold leading-tight">
              {reading.title}
            </p>
            <p className="mt-1.5 leading-relaxed">{reading.text}</p>
            {recap.reading === 'heavy' && (
              <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-poppins text-sm font-bold">
                <Link
                  href="/help"
                  className="underline underline-offset-4 hover:opacity-80"
                >
                  {t.help}
                </Link>
                <Link
                  href="/prayers"
                  onClick={() =>
                    analyticsService.recordClick('talk_ask_prayer')
                  }
                  className="underline underline-offset-4 hover:opacity-80"
                >
                  {t.askPrayer}
                </Link>
              </p>
            )}
          </div>
        </section>
      )}

      {recap.felt > 0 && (
        <>
          <section className="mt-6 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-[#ECE7DD] sm:p-6">
            <h3 className="font-poppins text-lg font-bold">{t.chartTitle}</h3>
            <FeelChart t={t} order={order} taps={taps} textOf={textOf} />
          </section>

          <section className="mt-4 grid grid-cols-2 gap-3">
            {recap.most && (
              <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-[#ECE7DD]">
                <p className="font-poppins text-sm font-bold text-[#6E5F47]">
                  {t.mostLabel}
                </p>
                <div className="mt-3 flex items-center gap-2.5">
                  <Face feeling={recap.most.feeling} className="h-10 w-10" />
                  <p className="font-poppins font-bold leading-tight">
                    {t.feelings[recap.most.feeling]}
                    <span className="block text-sm font-medium tabular-nums text-[#6E5F47]">
                      ×{recap.most.times}
                    </span>
                  </p>
                </div>
              </div>
            )}
            <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-[#ECE7DD]">
              <p className="font-poppins text-sm font-bold text-[#6E5F47]">
                {t.roundsTitle}
              </p>
              <ul className="mt-2 space-y-1.5">
                {ROUNDS.map((round) => {
                  const feeling = recap.rounds[round];
                  return (
                    <li
                      key={round}
                      className="flex items-center justify-between gap-2 text-sm font-medium"
                    >
                      <span className="truncate">{t.rounds[round]}</span>
                      {feeling ? (
                        <span className="flex shrink-0 items-center gap-1">
                          <span className="sr-only">{t.feelings[feeling]}</span>
                          <Face feeling={feeling} className="h-6 w-6" />
                        </span>
                      ) : (
                        <span className="h-6 w-6 shrink-0 rounded-full border-2 border-dashed border-[#DCD5C8]" />
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          <Spread t={t} counts={recap.counts} total={recap.felt} />

          <div className="mt-4 grid gap-3">
            {recap.best && (
              <Moment
                label={t.bestLabel}
                feeling={recap.best.feeling}
                feelingName={t.feelings[recap.best.feeling]}
                text={textOf(recap.best.id)}
              />
            )}
            {recap.heaviest && (
              <Moment
                label={t.hardestLabel}
                feeling={recap.heaviest.feeling}
                feelingName={t.feelings[recap.heaviest.feeling]}
                text={textOf(recap.heaviest.id)}
              />
            )}
          </div>

          <details className="mt-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-[#ECE7DD] sm:p-6">
            <summary className="cursor-pointer font-poppins font-bold">
              {t.everyCard}
            </summary>
            <ol className="mt-4 space-y-3">
              {order.map((id, i) => {
                const tap = taps[i];
                return (
                  <li key={id} className="flex gap-3 text-sm leading-relaxed">
                    <span className="w-6 shrink-0 pt-0.5 text-right font-poppins text-xs font-bold tabular-nums text-[#6E5F47]/80">
                      {i + 1}
                    </span>
                    <span className="flex-1">{textOf(id)}</span>
                    <span className="flex w-16 shrink-0 flex-col items-center text-center text-[11px] font-semibold leading-tight text-[#6E5F47]">
                      {tap ? (
                        <>
                          <Face feeling={tap} className="h-6 w-6" />
                          {t.feelings[tap]}
                        </>
                      ) : tap === 0 ? (
                        t.pass
                      ) : null}
                    </span>
                  </li>
                );
              })}
            </ol>
          </details>
        </>
      )}

      <section className="mt-8 rounded-3xl bg-[#FFFDF8] p-6 shadow-sm ring-1 ring-[#ECE7DD] sm:p-7">
        <h3 className="font-poppins text-lg font-bold">{t.closeTitle}</h3>
        <p className="mt-3 font-poppins font-bold">{t.invite}</p>
        <p className="mt-2 leading-relaxed">{t.inviteText}</p>
        <p
          className={`mt-4 rounded-2xl p-4 font-playfair text-xl leading-snug ${look.wash}`}
        >
          {t.prayer}
        </p>
      </section>

      <div className="ft-no-print mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onAgain}
          className={`${primaryClass} gap-2`}
        >
          <Shuffle className="h-4 w-4" aria-hidden />
          {t.again}
        </button>
        <button type="button" onClick={onPick} className={secondaryClass}>
          <LayoutGrid className="h-4 w-4" aria-hidden />
          {t.otherDeck}
        </button>
        <button type="button" onClick={save} className={`${quietClass} gap-2`}>
          <Printer className="h-4 w-4" aria-hidden />
          {t.save}
        </button>
      </div>

      <p className="ft-no-print mt-6 leading-relaxed text-[#6E5F47]">
        <Link
          href="/prayers"
          onClick={() => analyticsService.recordClick('talk_ask_prayer')}
          className="font-poppins font-bold underline underline-offset-4 hover:text-[#5c4f3b]"
        >
          {t.askPrayer}
        </Link>{' '}
        {t.askPrayerText}
      </p>
    </div>
  );
}

/** One card from the deck, as it was felt. */
function Moment({
  label,
  feeling,
  feelingName,
  text,
}: {
  label: string;
  feeling: Feeling;
  feelingName: string;
  text: string;
}) {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-[#ECE7DD]">
      <p className="flex items-center justify-between gap-3 font-poppins text-sm font-bold text-[#6E5F47]">
        {label}
        <span className="flex items-center gap-1.5 font-semibold">
          {feelingName}
          <Face feeling={feeling} className="h-6 w-6" />
        </span>
      </p>
      <p className="mt-2 font-poppins text-lg font-bold leading-snug">{text}</p>
    </div>
  );
}

/** How often each face was tapped: one bar split cool to warm, then a key. */
function Spread({
  t,
  counts,
  total,
}: {
  t: FlipWords;
  counts: Record<Feeling, number>;
  total: number;
}) {
  return (
    <section className="mt-3 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-[#ECE7DD]">
      <div
        className="flex h-3 gap-0.5 overflow-hidden rounded-full"
        aria-hidden
      >
        {FEELINGS.filter((f) => counts[f]).map((f) => (
          <span
            key={f}
            className="h-full first:rounded-l-full last:rounded-r-full"
            style={{
              width: `${(counts[f] / total) * 100}%`,
              backgroundColor: FEELING_COLORS[f],
            }}
          />
        ))}
      </div>
      <ul className="mt-3 grid grid-cols-5 gap-1 text-center">
        {FEELINGS.map((f) => (
          <li
            key={f}
            className="flex flex-col items-center gap-1 text-[11px] font-semibold leading-tight text-[#6E5F47]"
          >
            <Face feeling={f} className="h-6 w-6" />
            <span>{t.feelings[f]}</span>
            <span className="font-poppins text-sm font-bold tabular-nums text-[#241C2B]">
              {counts[f]}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

// The chart's own coordinates; the SVG scales to the card's width.
const W = 340;
const H = 184;
const LEFT = 28;
const RIGHT = 6;
const TOP = 24;
const BOTTOM = 10;

/**
 * Every felt card in play order, higher when it felt better, over a band
 * for each round. Passed cards leave a gap. Touch or point at the chart to
 * read a card; the list below it has every card for screen readers.
 */
function FeelChart({
  t,
  order,
  taps,
  textOf,
}: {
  t: FlipWords;
  order: CardId[];
  taps: (Tap | null)[];
  textOf: (id: CardId) => string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const n = order.length;
  const step = (W - LEFT - RIGHT) / n;
  const x = (i: number) => LEFT + (i + 0.5) * step;
  const y = (f: number) => TOP + ((5 - f) * (H - TOP - BOTTOM)) / 4;
  const points = order
    .map((id, i) => ({ id, i, f: taps[i] }))
    .filter((p): p is { id: CardId; i: number; f: Feeling } => !!p.f);
  // The trend: each felt card averaged with the two before and after it,
  // drawn as a smooth curve, so the mood of the deck reads at a glance
  // instead of a zigzag of single cards.
  const trend = points.map((p, k) => {
    const near = points.slice(Math.max(0, k - 2), k + 3);
    return [x(p.i), y(near.reduce((s, q) => s + q.f, 0) / near.length)];
  });
  const line = trend
    .map(([px, py], k) => {
      if (!k) return `M${px.toFixed(1)} ${py.toFixed(1)}`;
      const [ax, ay] = trend[k - 1];
      const mid = (ax + px) / 2;
      return `C${mid.toFixed(1)} ${ay.toFixed(1)} ${mid.toFixed(1)} ${py.toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)}`;
    })
    .join('');
  const bands = ROUNDS.map((round) => {
    const spots = order
      .map((id, i) => (CARDS[id].round === round ? i : -1))
      .filter((i) => i >= 0);
    return { round, from: Math.min(...spots), to: Math.max(...spots) };
  });

  const pick = (event: React.PointerEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const at = ((event.clientX - box.left) / box.width) * W;
    const nearest = points.reduce<(typeof points)[number] | undefined>(
      (best, p) =>
        !best || Math.abs(x(p.i) - at) < Math.abs(x(best.i) - at) ? p : best,
      undefined
    );
    setActive(nearest ? nearest.i : null);
  };

  const shown = active !== null ? points.find((p) => p.i === active) : null;

  return (
    <>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full touch-pan-y select-none"
        role="img"
        aria-label={`${t.chartTitle}. ${t.chartHint}`}
        onPointerMove={pick}
        onPointerDown={pick}
      >
        {bands.map(({ round, from, to }) => (
          <g key={round}>
            {round === 2 && (
              <rect
                x={x(from) - step / 2}
                y={TOP - 8}
                width={(to - from + 1) * step}
                height={H - TOP - BOTTOM + 16}
                rx={6}
                fill="#F5F1EA"
              />
            )}
            <text
              x={x(from) - step / 2 + 4}
              y={11}
              fontSize={9.5}
              fontWeight={700}
              fill="#6E5F47"
              className="font-poppins"
            >
              {t.rounds[round]}
            </text>
          </g>
        ))}
        {FEELINGS.map((f) => (
          <g key={f}>
            <line
              x1={LEFT}
              x2={W - RIGHT}
              y1={y(f)}
              y2={y(f)}
              stroke="#E9E4DA"
              strokeWidth={1}
            />
            <g transform={`translate(2 ${y(f) - 9}) scale(0.45)`}>
              <FaceShapes feeling={f} />
            </g>
          </g>
        ))}
        {shown && (
          <line
            x1={x(shown.i)}
            x2={x(shown.i)}
            y1={TOP - 8}
            y2={H - BOTTOM + 6}
            stroke="#241C2B"
            strokeOpacity={0.25}
            strokeWidth={1}
          />
        )}
        <path
          d={line}
          fill="none"
          stroke="#241C2B"
          strokeOpacity={0.7}
          strokeWidth={2.5}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {points.map((p) => (
          <circle
            key={p.id}
            cx={x(p.i)}
            cy={y(p.f)}
            r={p.i === active ? 6.5 : 4.5}
            fill={FEELING_COLORS[p.f]}
            stroke="white"
            strokeWidth={2}
          />
        ))}
      </svg>
      <p
        className="mt-3 min-h-[3.5rem] text-sm leading-relaxed text-[#6E5F47]"
        aria-live="polite"
      >
        {shown ? (
          <>
            <span className="font-poppins font-bold text-[#241C2B]">
              {t.chartPoint(shown.i + 1, t.feelings[shown.f])}
            </span>
            <br />
            {textOf(shown.id)}
          </>
        ) : (
          t.chartHint
        )}
      </p>
    </>
  );
}
