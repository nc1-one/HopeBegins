'use client';

import { useState, useSyncExternalStore } from 'react';
import { Check } from 'lucide-react';
import { secondaryClass } from '@/components/tools/toolStyles';
import { localDay } from '@/lib/toolNotes';
import {
  FREEDOM_COPY,
  type FreedomLang,
  type FreedomPath,
} from '@/lib/freedom';
import {
  daysAgo,
  yesCount,
  type CheckIn,
  type FreedomProgress,
} from '@/lib/freedom/progress';

const noSubscribe = () => () => {};

/**
 * Today's date on the phone, or '' while the page is drawn on the server,
 * so dates only appear once the visitor's own calendar is known.
 */
export function useToday() {
  return useSyncExternalStore(
    noSubscribe,
    () => localDay(),
    () => ''
  );
}

const toDate = (date: string) => {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(year, month - 1, day);
};

/** "12 porn-free days", from the path's own words. */
export const countText = (path: FreedomPath, count: number) =>
  (count === 1 ? path.marker.count.one : path.marker.count.many).replace(
    '{n}',
    String(count)
  );

function StepHead({
  number,
  done,
  label,
}: {
  number: number;
  done: boolean;
  label: string;
}) {
  return (
    <p className="flex items-center gap-2 font-poppins text-sm font-semibold uppercase tracking-wide text-[#8A7D68]">
      <span
        aria-hidden
        className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold tabular-nums ${
          done
            ? 'bg-[#AEC488] text-white'
            : 'border-2 border-[#D8D2C4] text-[#8A7D68]'
        }`}
      >
        {done ? <Check className="h-4 w-4" /> : number}
      </span>
      {label}
    </p>
  );
}

const stepClass = (done: boolean) =>
  `rounded-2xl p-5 transition-colors ${
    done ? 'bg-[#F6F8F1] ring-1 ring-[#AEC488]' : 'bg-[#F7F5EF]'
  }`;

const yesClass =
  'inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border-2 px-5 py-2 text-center font-poppins font-bold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50 aria-pressed:border-[#8FA86A] aria-pressed:bg-[#AEC488] aria-pressed:text-white border-[#6E5F47] bg-[#6E5F47] text-white hover:bg-[#5c4f3b] aria-pressed:hover:bg-[#9DB878]';
const hardClass =
  'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl border px-5 py-2 text-center font-poppins font-semibold text-[#6E5F47] transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50 border-[#D8C9AE] bg-white hover:bg-[#F3EBDD] aria-pressed:border-[#6E5F47] aria-pressed:bg-[#F3EBDD]';

/**
 * The top of a path, every day: a check-in ("Porn-free today?"), the
 * day's step and its mission, as three to tick. Below them, the last two
 * weeks of check-ins and the total of good days, which never goes down.
 * A hard day shows as a hard day, in a calm colour, beside the good ones.
 */
export function TodayPanel({
  path,
  lang,
  progress,
  next,
  canDoToday,
  onCheckIn,
  onToggleMission,
  onOpenDay,
  onHard,
}: {
  path: FreedomPath;
  lang: FreedomLang;
  progress: FreedomProgress;
  next: number | undefined;
  canDoToday: boolean;
  onCheckIn: (mark: CheckIn, date?: string) => void;
  onToggleMission: (day: number) => void;
  onOpenDay: (day: number) => void;
  onHard: () => void;
}) {
  const t = FREEDOM_COPY[lang];
  const today = useToday();
  const [askYesterday, setAskYesterday] = useState(false);
  const locale = lang === 'tl' ? 'fil-PH' : 'en-PH';

  const mark = today ? progress.marks[today] : undefined;
  const yesterday = today ? daysAgo(1, toDate(today)) : '';
  const doneToday = !!today && progress.last === today;
  const dayToday = doneToday ? Math.max(...progress.done) : undefined;
  const missionTicked = dayToday !== undefined && dayToday in progress.missions;
  const allDone = next === undefined;
  const showSteps = !allDone || doneToday;
  const steps = [!!mark, doneToday, missionTicked];
  const count = steps.filter(Boolean).length;
  const total = yesCount(progress);
  const stepDay = dayToday ?? next;
  const hasHistory =
    Object.keys(progress.marks).some((date) => date < (today || '0')) ||
    (progress.last !== undefined && progress.last < today);
  const canFixYesterday = !!today && hasHistory && !progress.marks[yesterday];

  const days = today
    ? Array.from({ length: 14 }, (_, i) => daysAgo(13 - i, toDate(today)))
    : [];

  return (
    <section
      aria-labelledby="today-title"
      className="mt-10 rounded-3xl border border-[#E2DFDA] bg-white p-5 md:p-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <h2
          id="today-title"
          className="font-playfair text-4xl leading-[0.95] tracking-[-0.04em]"
        >
          {t.todayPanel.title}
          {today && (
            <span className="ml-3 font-poppins text-base font-semibold tracking-normal text-[#8A7D68]">
              {toDate(today).toLocaleDateString(locale, {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
              })}
            </span>
          )}
        </h2>
        {showSteps && (
          <div className="flex items-center gap-3">
            <span aria-hidden className="flex gap-1.5">
              {steps.map((done, index) => (
                <span
                  key={index}
                  className={`h-2.5 w-8 rounded-full transition-colors duration-500 ${
                    done ? 'bg-[#AEC488]' : 'bg-[#EFF3E7]'
                  }`}
                />
              ))}
            </span>
            <p
              className="font-poppins text-sm font-semibold tabular-nums"
              aria-live="polite"
            >
              {count === 3
                ? t.todayPanel.allThree
                : t.todayPanel.progress(count)}
            </p>
          </div>
        )}
      </div>

      <ol className="mt-6 grid gap-4 md:grid-cols-3">
        {/* 1. The check-in. */}
        <li className={stepClass(!!mark)}>
          <StepHead number={1} done={!!mark} label={t.todayPanel.checkIn} />
          <p className="mt-3 font-playfair text-2xl leading-tight tracking-[-0.02em]">
            {path.marker.ask}
          </p>
          <div className="mt-4 grid gap-2">
            <button
              type="button"
              aria-pressed={mark === 'yes'}
              onClick={() => onCheckIn('yes')}
              className={yesClass}
            >
              {mark === 'yes' && <Check aria-hidden className="h-5 w-5" />}
              {path.marker.yes}
            </button>
            <button
              type="button"
              aria-pressed={mark === 'hard'}
              onClick={() => onCheckIn('hard')}
              className={hardClass}
            >
              {path.marker.hard}
            </button>
          </div>
          <div aria-live="polite">
            {mark && (
              <p className="hb-panel-in mt-4 leading-snug">
                {mark === 'yes' ? path.marker.yesReply : path.marker.hardReply}
              </p>
            )}
            {mark === 'hard' && (
              <button
                type="button"
                onClick={onHard}
                className={`${secondaryClass} mt-3`}
              >
                {path.sos.label}
              </button>
            )}
          </div>
          {mark && (
            <p className="mt-3 text-xs text-[#8A7D68]">{t.checkIn.change}</p>
          )}
        </li>

        {showSteps ? (
          <>
            {/* 2. Today's step. */}
            <li className={stepClass(doneToday)}>
              <StepHead number={2} done={doneToday} label={t.todayPanel.step} />
              {stepDay !== undefined && (
                <>
                  <p className="mt-3 font-poppins text-sm font-semibold tabular-nums text-[#8A7D68]">
                    {t.dayN(stepDay)}
                  </p>
                  <p className="font-playfair text-2xl leading-tight tracking-[-0.02em]">
                    {path.days[stepDay - 1].title}
                  </p>
                </>
              )}
              <div className="mt-4">
                {doneToday && dayToday !== undefined ? (
                  <button
                    type="button"
                    onClick={() => onOpenDay(dayToday)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-2xl bg-[#AEC488] px-5 font-poppins font-bold text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50"
                  >
                    <Check aria-hidden className="h-5 w-5" />
                    {t.todayPanel.dayDone(dayToday)}
                  </button>
                ) : (
                  next !== undefined &&
                  canDoToday && (
                    <button
                      type="button"
                      onClick={() => onOpenDay(next)}
                      className="inline-flex min-h-11 items-center rounded-2xl bg-[#6E5F47] px-5 font-poppins font-bold text-white transition-colors hover:bg-[#5c4f3b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50"
                    >
                      {t.todayPanel.openDay(next)}
                    </button>
                  )
                )}
              </div>
            </li>

            {/* 3. Today's mission, once the day is done. */}
            <li className={stepClass(missionTicked)}>
              <StepHead number={3} done={missionTicked} label={t.mission} />
              {dayToday !== undefined ? (
                <>
                  <p className="mt-3 text-lg leading-snug">
                    {path.days[dayToday - 1].mission}
                  </p>
                  <button
                    type="button"
                    aria-pressed={missionTicked}
                    onClick={() => onToggleMission(dayToday)}
                    className={`${secondaryClass} mt-4`}
                  >
                    {missionTicked && <Check aria-hidden className="h-5 w-5" />}
                    {missionTicked ? t.missionDone : t.missionTick}
                  </button>
                  {!missionTicked && (
                    <p className="mt-2 text-xs text-[#8A7D68]">
                      {t.missionHint}
                    </p>
                  )}
                </>
              ) : (
                <p className="mt-3 leading-snug text-[#8A7D68]">
                  {t.todayPanel.missionFirst}
                </p>
              )}
            </li>
          </>
        ) : (
          <li className="rounded-2xl bg-[#F7F5EF] p-5 leading-relaxed md:col-span-2">
            {t.todayPanel.afterAll}
          </li>
        )}
      </ol>

      {/* The total that never goes down, and the last two weeks. */}
      <div className="mt-6 grid gap-5 border-t border-[#EFF3E7] pt-5 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.6fr)] md:items-center">
        <div>
          <p
            key={total}
            className="font-playfair text-3xl leading-tight tracking-[-0.02em] tabular-nums animate-[hb-pop_var(--hb-slow)_var(--hb-ease-out)_both]"
          >
            {countText(path, total)}
          </p>
          <p className="mt-1 text-sm text-[#8A7D68]">{t.checkIn.neverResets}</p>
        </div>
        {today && (
          <div>
            <ol
              aria-label={t.checkIn.lastDays}
              className="grid grid-cols-7 gap-1.5 sm:gap-2 lg:grid-cols-14"
            >
              {days.map((date) => {
                const dayMark = progress.marks[date];
                const when = toDate(date);
                const state =
                  dayMark === 'yes'
                    ? t.checkIn.yes
                    : dayMark === 'hard'
                      ? t.checkIn.hard
                      : t.checkIn.none;
                return (
                  <li key={date}>
                    <span
                      className={`flex aspect-square w-full flex-col items-center justify-center rounded-xl leading-none ${
                        dayMark === 'yes'
                          ? 'bg-[#AEC488] text-white'
                          : dayMark === 'hard'
                            ? 'border border-[#D8C9AE] bg-[#F3EBDD] text-[#6E5F47]'
                            : 'bg-[#F7F5EF] text-[#B8AE98]'
                      } ${date === today ? 'ring-2 ring-[#6E5F47] ring-offset-2' : ''}`}
                    >
                      <span aria-hidden className="text-[10px] uppercase">
                        {when.toLocaleDateString(locale, { weekday: 'narrow' })}
                      </span>
                      <span
                        aria-hidden
                        className="mt-0.5 font-poppins text-sm font-semibold tabular-nums"
                      >
                        {when.getDate()}
                      </span>
                      <span className="sr-only">
                        {`${when.toLocaleDateString(locale, {
                          weekday: 'long',
                          month: 'long',
                          day: 'numeric',
                        })}: ${state}`}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ol>
            <p
              aria-hidden
              className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#8A7D68]"
            >
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded bg-[#AEC488]" />
                {t.checkIn.yes}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded border border-[#D8C9AE] bg-[#F3EBDD]" />
                {t.checkIn.hard}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded bg-[#F7F5EF] ring-1 ring-[#E2DFDA]" />
                {t.checkIn.none}
              </span>
            </p>
          </div>
        )}
      </div>

      {canFixYesterday && (
        <div className="mt-4 text-sm">
          {askYesterday ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold">{t.checkIn.yesterday}:</span>
              <button
                type="button"
                className={secondaryClass}
                onClick={() => {
                  onCheckIn('yes', yesterday);
                  setAskYesterday(false);
                }}
              >
                {t.checkIn.yes}
              </button>
              <button
                type="button"
                className={secondaryClass}
                onClick={() => {
                  onCheckIn('hard', yesterday);
                  setAskYesterday(false);
                }}
              >
                {t.checkIn.hard}
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="min-h-11 text-[#8A7D68] underline underline-offset-4"
              onClick={() => setAskYesterday(true)}
            >
              {t.checkIn.forgot}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
