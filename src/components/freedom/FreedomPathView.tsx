'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Lock,
} from 'lucide-react';
import { CrisisSentence } from '@/components/help/Crisis';
import {
  primaryClass,
  quietClass,
  secondaryClass,
} from '@/components/tools/toolStyles';
import { usePageLanguage } from '@/lib/pageLanguage';
import {
  FREEDOM_COPY,
  FREEDOM_DAYS,
  FREEDOM_PATH,
  FREEDOM_SLUGS,
  freedomLang,
  freedomPathOf,
  getFreedomPath,
  kitPicks,
  type FreedomSlug,
} from '@/lib/freedom';
import { faithFor } from '@/lib/freedom/faith';
import { freedomKey } from '@/lib/freedom/meta';
import {
  nextDay,
  openToday,
  useFreedomProgress,
  yesCount,
} from '@/lib/freedom/progress';
import { useLanguageFromLink } from './FreedomCards';
import { FreedomScene } from './FreedomScene';
import { FreedomToolPanel, Practice } from './Practice';
import { countText, TodayPanel } from './TodayPanel';
import { WordOfHope } from './WordOfHope';

const MILESTONE_DAYS = [1, 3, 7, 14, 21];
const DAYS = Array.from({ length: FREEDOM_DAYS }, (_, i) => i + 1);

/** The story's person, as a letter in a circle: no photo to stand in. */
function HeroMark({
  name,
  size = 'h-10 w-10 text-lg',
}: {
  name: string;
  size?: string;
}) {
  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-full bg-[#DFE7CF] font-playfair font-bold text-[#6E5F47] ${size}`}
    >
      {name.charAt(0)}
    </span>
  );
}

/**
 * One Freedom path: its picture filling in, the milestones, today's
 * check-in, step and mission, a button for a hard moment, the day to do
 * (its scene from the story, idea, practice and mission), the 21 days as
 * a map, and when to get more help. English until the visitor has picked
 * Taglish, as on the other pages that share one address.
 */
export function FreedomPathView({ slug }: { slug: FreedomSlug }) {
  useLanguageFromLink();
  const lang = usePageLanguage();
  const fl = freedomLang(lang);
  const t = FREEDOM_COPY[fl];
  const path = getFreedomPath(slug, fl);
  const {
    progress,
    started,
    markDone,
    setPicks,
    addWin,
    checkIn,
    toggleMission,
    reset,
  } = useFreedomProgress(slug);
  const next = nextDay(progress);
  const canDoToday = openToday(progress);
  const doneCount = progress.done.length;

  const [chosen, setChosen] = useState<number>();
  const [justDone, setJustDone] = useState<number>();
  const [sosOpen, setSosOpen] = useState(false);
  const [askReset, setAskReset] = useState(false);
  const dayRef = useRef<HTMLElement>(null);
  const sosRef = useRef<HTMLButtonElement>(null);
  const sosSectionRef = useRef<HTMLElement>(null);

  const day = chosen ?? next ?? FREEDOM_DAYS;
  const content = path.days[day - 1];
  const isDone = progress.done.includes(day);
  const missionOpen = isDone || (day === next && canDoToday);
  const missionTicked = day in progress.missions;
  const faith = faithFor(fl, slug, day);
  const returning = started && doneCount > 0;
  const totals = [
    countText(path, yesCount(progress)),
    t.missionsDone(Object.keys(progress.missions).length),
    (progress.wins === 1 ? path.wins.one : path.wins.many).replace(
      '{n}',
      String(progress.wins)
    ),
  ];

  // A hard check-in opens the hard-moment tool right there.
  const openSos = () => {
    setSosOpen(true);
    requestAnimationFrame(() =>
      sosSectionRef.current?.scrollIntoView({
        block: 'start',
        behavior: 'smooth',
      })
    );
  };

  const goTo = (target: number) => {
    setChosen(target);
    setJustDone(undefined);
    requestAnimationFrame(() => {
      dayRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
      dayRef.current?.focus({ preventScroll: true });
    });
  };

  // A path's day can be opened from a link: /freedom/anxiety#day-5.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const match = /^#day-(\d+)$/.exec(window.location.hash);
      const target = match ? Number(match[1]) : undefined;
      if (target && target >= 1 && target <= FREEDOM_DAYS) setChosen(target);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  // Stay on the day just done, to see it ticked and what it earned.
  const finishDay = () => {
    setChosen(day);
    markDone(day);
    setJustDone(day);
  };

  const milestone = justDone !== undefined ? t.milestones[justDone] : undefined;
  const left = FREEDOM_DAYS - doneCount;

  return (
    <div className="px-6 pb-16 pt-6 text-[#6E5F47]">
      <div className="mx-auto max-w-[64rem]">
        <Link
          href={FREEDOM_PATH}
          className="inline-flex min-h-11 items-center gap-2 font-poppins text-sm font-medium hover:underline"
        >
          <ArrowLeft aria-hidden className="h-4 w-4" />
          {t.crumb}
        </Link>

        {/* The picture, the count and the milestones. */}
        <div className="mt-4 grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:items-center md:gap-12">
          <div>
            <h1 className="font-playfair text-5xl leading-[0.95] tracking-[-0.04em] md:text-6xl">
              {path.name}
            </h1>
            <p className="mt-4 text-lg leading-relaxed">{path.promise}</p>
            {!returning &&
              path.intro.map((paragraph) => (
                <p key={paragraph} className="mt-3 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            {!returning && (
              <div className="mt-5 flex gap-3 rounded-2xl bg-[#F7F5EF] p-4">
                <HeroMark name={path.hero.name} />
                <div>
                  <p className="font-poppins font-semibold">
                    {t.meet(path.hero.name)}
                  </p>
                  <p className="mt-1 leading-snug">{path.hero.intro}</p>
                  <p className="mt-2 text-sm text-[#8A7D68]">
                    {t.madeUp(path.hero.name)}
                  </p>
                </div>
              </div>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                className={primaryClass}
                onClick={() => goTo(next ?? FREEDOM_DAYS)}
              >
                {next === undefined
                  ? t.allDone
                  : started && doneCount > 0
                    ? t.continueDay(next)
                    : t.start}
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-[#E2DFDA] bg-white p-4 md:p-5">
            <FreedomScene
              slug={slug}
              done={doneCount}
              label={t.daysDone(doneCount)}
              className="rounded-2xl"
            />
            <div className="mt-4 flex items-baseline justify-between gap-3 px-1">
              <p className="font-poppins font-semibold tabular-nums">
                {t.daysDone(doneCount)}
              </p>
              {doneCount > 0 && left > 0 && (
                <p className="text-sm tabular-nums text-[#8A7D68]">
                  {t.toGo(left)}
                </p>
              )}
            </div>
            <div
              className="mt-2 h-2 overflow-hidden rounded-full bg-[#EFF3E7]"
              aria-hidden
            >
              <div
                className="h-full rounded-full bg-[#AEC488] transition-[width] duration-700 ease-out"
                style={{ width: `${(doneCount / FREEDOM_DAYS) * 100}%` }}
              />
            </div>
            {started && (
              <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 px-1 text-sm tabular-nums text-[#8A7D68]">
                {totals.map((line, index) => (
                  <span key={line}>
                    {index > 0 && (
                      <span aria-hidden className="mr-3">
                        ·
                      </span>
                    )}
                    {line}
                  </span>
                ))}
              </p>
            )}
            <ol className="mt-4 grid grid-cols-5 gap-2" aria-label={t.allDays}>
              {MILESTONE_DAYS.map((mark) => {
                const earned = doneCount >= mark;
                return (
                  <li key={mark} className="text-center">
                    <span
                      className={`mx-auto flex h-11 w-11 items-center justify-center rounded-full border-2 font-poppins text-sm font-bold tabular-nums ${
                        earned
                          ? 'border-[#8FA86A] bg-[#AEC488] text-white'
                          : 'border-dashed border-[#D8D2C4] text-[#B8AE98]'
                      } ${earned && justDone === mark ? 'animate-[hb-pop_var(--hb-slow)_var(--hb-ease-out)_both]' : ''}`}
                    >
                      {mark}
                    </span>
                    <span className="mt-1 block text-xs leading-tight">
                      {t.milestones[mark].name}
                      <span className="sr-only">
                        {earned ? ` (${t.doneMark})` : ''}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        <TodayPanel
          path={path}
          lang={fl}
          progress={progress}
          next={next}
          canDoToday={canDoToday}
          onCheckIn={checkIn}
          onToggleMission={toggleMission}
          onOpenDay={goTo}
          onHard={openSos}
        />

        {/* For a hard moment, any day. Each one ridden out is a win. */}
        <section
          ref={sosSectionRef}
          className="mt-10 scroll-mt-24 rounded-3xl bg-[#EFF3E7] p-5 md:p-6"
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <button
              ref={sosRef}
              type="button"
              aria-expanded={sosOpen}
              onClick={() => setSosOpen((open) => !open)}
              className={`${secondaryClass} border-[#6E5F47]`}
            >
              {path.sos.label}
            </button>
            <p className="min-w-0 flex-1 leading-snug">{path.sos.note}</p>
            <p className="font-poppins text-sm font-semibold tabular-nums">
              {progress.wins > 0
                ? (progress.wins === 1
                    ? path.wins.one
                    : path.wins.many
                  ).replace('{n}', String(progress.wins))
                : null}
            </p>
          </div>
          {progress.wins === 0 && !sosOpen && (
            <p className="mt-3 text-sm text-[#8A7D68]">{t.winsNone}</p>
          )}
          {sosOpen && (
            <FreedomToolPanel
              tool={path.sos.tool}
              lang={fl}
              swaps={kitPicks(path, progress.picks, 'swaps')}
              onFinish={addWin}
              onClose={() => {
                setSosOpen(false);
                requestAnimationFrame(() => sosRef.current?.focus());
              }}
            />
          )}
        </section>

        {/* The day: today's, one done before, or one read ahead. */}
        <section
          ref={dayRef}
          id={`day-${day}`}
          tabIndex={-1}
          aria-labelledby="day-title"
          className="mt-10 scroll-mt-24 rounded-3xl border border-[#E2DFDA] bg-white p-6 focus:outline-none md:p-10"
        >
          <div className="flex items-center justify-between gap-3">
            <p className="font-poppins text-sm font-semibold uppercase tracking-wide text-[#8A7D68]">
              {t.dayOf(day)}
              {day === next && canDoToday ? ` · ${t.today}` : ''}
            </p>
            <div className="flex gap-1">
              <button
                type="button"
                className={`${quietClass} px-3`}
                disabled={day === 1}
                onClick={() => goTo(day - 1)}
                aria-label={t.dayN(day - 1)}
              >
                <ChevronLeft aria-hidden className="h-5 w-5" />
              </button>
              <button
                type="button"
                className={`${quietClass} px-3`}
                disabled={day === FREEDOM_DAYS}
                onClick={() => goTo(day + 1)}
                aria-label={t.dayN(day + 1)}
              >
                <ChevronRight aria-hidden className="h-5 w-5" />
              </button>
            </div>
          </div>
          <h2
            id="day-title"
            className="mt-2 font-playfair text-4xl leading-[0.95] tracking-[-0.04em] md:text-5xl"
          >
            {content.title}
          </h2>

          {/* Today's scene in the hero's 21 days. */}
          <figure className="mt-6 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-2 rounded-2xl bg-[#F7F5EF] p-5 md:items-start md:gap-x-4 md:p-6">
            <HeroMark name={path.hero.name} size="h-11 w-11 text-xl" />
            <figcaption className="font-poppins text-sm font-semibold uppercase tracking-wide text-[#8A7D68] md:pt-1">
              {t.story(path.hero.name)}
            </figcaption>
            <p className="col-span-2 text-lg leading-relaxed md:col-span-1 md:col-start-2 md:-mt-4">
              {content.story}
            </p>
          </figure>

          <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-12">
            <div>
              <h3 className="font-poppins text-sm font-semibold uppercase tracking-wide text-[#8A7D68]">
                {t.idea}
              </h3>
              {content.idea.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-lg leading-relaxed">
                  {paragraph}
                </p>
              ))}
              <figure className="mt-6 border-l-4 border-[#AEC488] pl-4">
                <figcaption className="font-poppins text-sm font-semibold uppercase tracking-wide text-[#8A7D68]">
                  {t.carry}
                </figcaption>
                <blockquote className="mt-1 font-playfair text-2xl leading-snug tracking-[-0.02em]">
                  {content.carry}
                </blockquote>
              </figure>
            </div>
            <div className="rounded-2xl bg-[#F6F8F1] p-5 md:p-6">
              <h3 className="font-poppins text-sm font-semibold uppercase tracking-wide text-[#8A7D68]">
                {t.tryIt}
              </h3>
              <div className="mt-2">
                <Practice
                  key={`${slug}-${day}`}
                  path={path}
                  practice={content.practice}
                  lang={fl}
                  picks={progress.picks[day] ?? []}
                  allPicks={progress.picks}
                  totals={totals}
                  onPicks={(picks) => setPicks(day, picks)}
                  onGoTo={goTo}
                />
              </div>
            </div>
          </div>

          {/* One thing to do later today, off the phone. */}
          <div
            className={`mt-8 flex flex-col gap-4 rounded-2xl border-2 p-5 md:flex-row md:items-center md:justify-between md:p-6 ${
              missionTicked
                ? 'border-[#AEC488] bg-[#F6F8F1]'
                : 'border-dashed border-[#D8D2C4]'
            }`}
          >
            <div className="min-w-0">
              <h3 className="font-poppins text-sm font-semibold uppercase tracking-wide text-[#8A7D68]">
                {t.mission}
              </h3>
              <p className="mt-1 font-playfair text-2xl leading-snug tracking-[-0.02em]">
                {content.mission}
              </p>
              {missionOpen && !missionTicked && (
                <p className="mt-1 text-sm text-[#8A7D68]">{t.missionHint}</p>
              )}
            </div>
            {missionOpen ? (
              <button
                type="button"
                aria-pressed={missionTicked}
                onClick={() => toggleMission(day)}
                className={`${secondaryClass} shrink-0`}
              >
                {missionTicked && <Check aria-hidden className="h-5 w-5" />}
                {missionTicked ? t.missionDone : t.missionTick}
              </button>
            ) : (
              <p className="flex shrink-0 items-center gap-2 text-sm text-[#8A7D68]">
                <Lock aria-hidden className="h-4 w-4" />
                {t.missionAhead}
              </p>
            )}
          </div>

          {/* Days 7, 14 and 21 close with a word of hope. */}
          {faith && (
            <WordOfHope
              faith={faith}
              lang={fl}
              copy={t.faith}
              clickName={`${freedomKey(slug)}_pray_${day}`}
            />
          )}

          {/* Done, done before, opens tomorrow, or read ahead. */}
          <div
            className="mt-8 border-t border-[#EFF3E7] pt-6"
            aria-live="polite"
          >
            {isDone ? (
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex min-h-11 items-center gap-2 rounded-2xl bg-[#AEC488] px-5 font-poppins font-bold text-white">
                  <Check aria-hidden className="h-5 w-5" />
                  {t.doneMark}
                </span>
                {justDone === day && (
                  <div className="hb-panel-in min-w-0 flex-1">
                    <p className="font-poppins font-semibold">
                      {milestone ? milestone.name : t.dayN(day)}
                    </p>
                    <p className="leading-snug">
                      {milestone
                        ? milestone.line
                        : next
                          ? t.nextTomorrow(next)
                          : t.allDone}
                    </p>
                    {next !== undefined && (
                      <p className="mt-1 text-sm text-[#8A7D68]">
                        {t.tomorrow(path.days[next - 1].title)}
                      </p>
                    )}
                  </div>
                )}
                {justDone !== day && next !== undefined && (
                  <button
                    type="button"
                    className={`${quietClass} gap-2`}
                    onClick={() => goTo(next)}
                  >
                    {t.continueDay(next)}
                    <ArrowRight aria-hidden className="h-4 w-4" />
                  </button>
                )}
              </div>
            ) : day === next && canDoToday ? (
              <button
                type="button"
                className={primaryClass}
                onClick={finishDay}
              >
                <Check aria-hidden className="mr-2 h-5 w-5" />
                {t.doneToday}
              </button>
            ) : day === next ? (
              <p className="leading-relaxed">{t.nextTomorrow(day)}</p>
            ) : (
              <p className="flex items-start gap-2 leading-relaxed">
                <Lock aria-hidden className="mt-1 h-4 w-4 shrink-0" />
                <span>
                  {t.readAhead(next ?? FREEDOM_DAYS)}{' '}
                  {next !== undefined && (
                    <button
                      type="button"
                      onClick={() => goTo(next)}
                      className="font-semibold underline underline-offset-4"
                    >
                      {t.dayN(next)}
                    </button>
                  )}
                </span>
              </p>
            )}
          </div>
        </section>

        {/* The 21 days as a map: done, today, and the ones ahead. */}
        <section aria-labelledby="map-title" className="mt-10">
          <h2
            id="map-title"
            className="font-playfair text-3xl leading-[0.95] tracking-[-0.04em]"
          >
            {t.allDays}
          </h2>
          <ol className="mt-5 grid grid-cols-7 gap-2 sm:gap-3">
            {DAYS.map((n) => {
              const done = progress.done.includes(n);
              const current = n === next;
              return (
                <li key={n}>
                  <button
                    type="button"
                    onClick={() => goTo(n)}
                    aria-current={n === day ? 'step' : undefined}
                    aria-label={`${t.dayN(n)}: ${path.days[n - 1].title}${done ? ` (${t.doneMark})` : ''}`}
                    className={`flex aspect-square w-full items-center justify-center rounded-full font-poppins text-sm font-bold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50 sm:text-base ${
                      done
                        ? 'bg-[#AEC488] text-white hover:bg-[#8FA86A]'
                        : current
                          ? 'border-2 border-[#6E5F47] bg-white text-[#6E5F47]'
                          : 'border border-[#E2DFDA] bg-white text-[#B8AE98] hover:border-[#AEC488]'
                    } ${n === day ? 'ring-4 ring-[#91AFAA]/40' : ''}`}
                  >
                    {done ? <Check aria-hidden className="h-4 w-4" /> : n}
                  </button>
                </li>
              );
            })}
          </ol>
          <ol className="mt-6 grid gap-x-10 sm:grid-cols-2 md:grid-cols-3">
            {DAYS.map((n) => (
              <li key={n} className="border-b border-[#EFF3E7]">
                <button
                  type="button"
                  onClick={() => goTo(n)}
                  className="flex min-h-11 w-full items-baseline gap-3 py-2 text-left hover:underline"
                >
                  <span className="w-6 shrink-0 font-poppins text-sm font-semibold tabular-nums text-[#8A7D68]">
                    {n}
                  </span>
                  <span>{path.days[n - 1].title}</span>
                </button>
              </li>
            ))}
          </ol>
        </section>

        {/* When a phone is not enough. */}
        <section aria-labelledby="help-title" className="mt-12 max-w-2xl">
          <h2
            id="help-title"
            className="font-playfair text-3xl leading-[0.95] tracking-[-0.04em]"
          >
            {path.help.title}
          </h2>
          {path.help.text.map((paragraph) => (
            <p key={paragraph} className="mt-3 leading-relaxed">
              {paragraph}
            </p>
          ))}
          <p className="mt-3 leading-relaxed">
            <CrisisSentence lang={fl} />
          </p>
        </section>

        {/* The other paths. */}
        <section aria-labelledby="other-title" className="mt-12">
          <h2
            id="other-title"
            className="font-playfair text-3xl leading-[0.95] tracking-[-0.04em]"
          >
            {t.otherPaths}
          </h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {FREEDOM_SLUGS.filter((other) => other !== slug).map((other) => {
              const otherPath = getFreedomPath(other, fl);
              return (
                <li key={other}>
                  <Link
                    href={freedomPathOf(other)}
                    className="group flex items-center gap-4 rounded-2xl border border-[#E2DFDA] bg-white p-3 hover:border-[#AEC488]"
                  >
                    <span className="w-28 shrink-0 overflow-hidden rounded-xl">
                      <FreedomScene slug={other} done={0} compact />
                    </span>
                    <span>
                      <span className="block font-playfair text-xl leading-tight group-hover:underline">
                        {otherPath.name}
                      </span>
                      <span className="mt-1 block text-sm leading-snug">
                        {otherPath.promise}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {started && (
          <div className="mt-10 text-sm">
            {askReset ? (
              <div className="flex flex-wrap items-center gap-3">
                <p>{t.startOverAsk}</p>
                <button
                  type="button"
                  className={secondaryClass}
                  onClick={() => {
                    reset();
                    setAskReset(false);
                    setChosen(undefined);
                    setJustDone(undefined);
                  }}
                >
                  {t.startOverYes}
                </button>
                <button
                  type="button"
                  className={quietClass}
                  onClick={() => setAskReset(false)}
                >
                  {t.cancel}
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="min-h-11 text-[#8A7D68] underline underline-offset-4"
                onClick={() => setAskReset(true)}
              >
                {t.startOver}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
