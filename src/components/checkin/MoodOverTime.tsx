'use client';

import { useState } from 'react';
import { chipClass } from '@/components/tools/toolStyles';
import {
  lastDays,
  weatherTally,
  type CheckIn,
  type Weather,
} from '@/lib/checkIns';
import type { FeelingLang } from '@/lib/feelingPages';
import { LANG_INFO, type PerLang } from '@/lib/i18n';
import { analyticsService } from '@/services/analyticsService';
import { WeatherIcon } from './weather';

/**
 * The check-ins of the last 30 or 90 days, one dot for each day checked in,
 * sunnier days higher up. A day without a check-in is simply blank. Under
 * it, one plain line counts the calmer and heavy days, and the same days
 * are listed in words for screen readers and anyone who prefers a list.
 * The site counts only that the view was changed, never what it shows.
 */

const RANGES = [30, 90] as const;
type Range = (typeof RANGES)[number];

// Site colours, sunny to stormy: sun gold, sage, warm grey, teal, brown.
const DOT: Record<Weather, string> = {
  5: 'bg-[#F4C152]',
  4: 'bg-[#AEC488]',
  3: 'bg-[#C5BFB5]',
  2: 'bg-[#91AFAA]',
  1: 'bg-[#6E5F47]',
};
const ROWS: Weather[] = [5, 4, 3, 2, 1];

type Tally = ReturnType<typeof weatherTally>;

interface Copy {
  title: string;
  rangeLabel: string;
  range: (days: number) => string;
  today: string;
  /** "In the last 30 days: 9 calmer days, 4 heavy days." Groups with no days are left out. */
  summary: (days: number, tally: Tally) => string;
  eachDay: string;
}

const list = (...parts: (string | false)[]) => parts.filter(Boolean).join(', ');

const copy: PerLang<Copy> = {
  en: {
    title: 'Looking back',
    rangeLabel: 'Days to show',
    range: (days) => `${days} days`,
    today: 'Today',
    summary: (days, { calmer, cloudy, heavy }) =>
      `In the last ${days} days: ${list(
        calmer > 0 && (calmer === 1 ? '1 calmer day' : `${calmer} calmer days`),
        cloudy > 0 && (cloudy === 1 ? '1 cloudy day' : `${cloudy} cloudy days`),
        heavy > 0 && (heavy === 1 ? '1 heavy day' : `${heavy} heavy days`)
      )}.`,
    eachDay: 'See each day',
  },
  tl: {
    title: 'Balik-tanaw',
    rangeLabel: 'Ilang araw ang ipapakita',
    range: (days) => `${days} araw`,
    today: 'Ngayon',
    summary: (days, { calmer, cloudy, heavy }) =>
      `Sa huling ${days} araw: ${list(
        calmer > 0 && `${calmer} araw na mas kalmado`,
        cloudy > 0 && `${cloudy} araw na maulap`,
        heavy > 0 && `${heavy} araw na mabigat`
      )}.`,
    eachDay: 'Tingnan ang bawat araw',
  },
  fr: {
    title: 'Un regard en arrière',
    rangeLabel: 'Jours à afficher',
    range: (days) => `${days} jours`,
    today: 'Aujourd’hui',
    summary: (days, { calmer, cloudy, heavy }) =>
      `Ces ${days} derniers jours : ${list(
        calmer > 0 &&
          (calmer === 1 ? '1 jour plus calme' : `${calmer} jours plus calmes`),
        cloudy > 0 &&
          (cloudy === 1 ? '1 jour nuageux' : `${cloudy} jours nuageux`),
        heavy > 0 && (heavy === 1 ? '1 jour lourd' : `${heavy} jours lourds`)
      )}.`,
    eachDay: 'Voir chaque jour',
  },
  de: {
    title: 'Rückblick',
    rangeLabel: 'Angezeigte Tage',
    range: (days) => `${days} Tage`,
    today: 'Heute',
    summary: (days, { calmer, cloudy, heavy }) =>
      `In den letzten ${days} Tagen: ${list(
        calmer > 0 &&
          (calmer === 1 ? '1 ruhigerer Tag' : `${calmer} ruhigere Tage`),
        cloudy > 0 &&
          (cloudy === 1 ? '1 bewölkter Tag' : `${cloudy} bewölkte Tage`),
        heavy > 0 && (heavy === 1 ? '1 schwerer Tag' : `${heavy} schwere Tage`)
      )}.`,
    eachDay: 'Jeden Tag ansehen',
  },
  es: {
    title: 'Mirando atrás',
    rangeLabel: 'Días que se muestran',
    range: (days) => `${days} días`,
    today: 'Hoy',
    summary: (days, { calmer, cloudy, heavy }) =>
      `En los últimos ${days} días: ${list(
        calmer > 0 &&
          (calmer === 1
            ? '1 día más tranquilo'
            : `${calmer} días más tranquilos`),
        cloudy > 0 &&
          (cloudy === 1 ? '1 día nublado' : `${cloudy} días nublados`),
        heavy > 0 && (heavy === 1 ? '1 día pesado' : `${heavy} días pesados`)
      )}.`,
    eachDay: 'Ver cada día',
  },
  ko: {
    title: '돌아보기',
    rangeLabel: '보여 줄 기간',
    range: (days) => `${days}일`,
    today: '오늘',
    summary: (days, { calmer, cloudy, heavy }) =>
      `최근 ${days}일 동안 ${list(
        calmer > 0 && `더 평온했던 날 ${calmer}일`,
        cloudy > 0 && `흐렸던 날 ${cloudy}일`,
        heavy > 0 && `마음이 무거웠던 날 ${heavy}일`
      )}이 있었어요.`,
    eachDay: '하루씩 보기',
  },
};

export function MoodOverTime({
  lang,
  checkIns,
  weatherNames,
}: {
  lang: FeelingLang;
  checkIns: CheckIn[];
  weatherNames: Record<Weather, string>;
}) {
  const t = copy[lang];
  const [range, setRange] = useState<Range>(30);
  const { start, entries } = lastDays(checkIns, range);
  const locale = LANG_INFO[lang].locale;
  const dateLabel = (day: string) =>
    new Date(`${day}T00:00:00`).toLocaleDateString(locale, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });

  return (
    <section aria-labelledby="history-title" className="mt-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3
          id="history-title"
          className="font-poppins font-semibold text-[#6E5F47]"
        >
          {t.title}
        </h3>
        <div role="group" aria-label={t.rangeLabel} className="flex gap-2">
          {RANGES.map((days) => (
            <button
              key={days}
              type="button"
              aria-pressed={range === days}
              onClick={() => {
                if (days === range) return;
                analyticsService.recordClick('checkin_history_view');
                setRange(days);
              }}
              className={chipClass}
            >
              {t.range(days)}
            </button>
          ))}
        </div>
      </div>

      {/* The picture; the summary and the list below say the same in words. */}
      <div aria-hidden className="mt-4 grid grid-cols-[1rem_1fr] gap-x-2">
        <div className="flex h-32 flex-col justify-around">
          {ROWS.map((weather) => (
            <WeatherIcon
              key={weather}
              weather={weather}
              className="h-4 w-4 text-[#91AFAA]"
            />
          ))}
        </div>
        <div className="relative h-32 rounded-xl bg-[#F6F8F1]">
          {ROWS.map((weather, row) => (
            <span
              key={weather}
              className="absolute inset-x-2 border-t border-dashed border-[#DFE7CF]"
              style={{ top: `${(row + 0.5) * 20}%` }}
            />
          ))}
          <div className="absolute inset-x-2 inset-y-0">
            {entries.map((entry) => (
              <span
                key={entry.day}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full ring-1 ring-white transition-[left] duration-[var(--hb-slow)] ease-[var(--hb-ease-out)] motion-reduce:transition-none ${
                  range === 30 ? 'size-2.5' : 'size-1.5'
                } ${DOT[entry.weather]}`}
                style={{
                  left: `${((entry.index + 0.5) / range) * 100}%`,
                  top: `${(5 - entry.weather + 0.5) * 20}%`,
                }}
              />
            ))}
          </div>
        </div>
        <div className="col-start-2 mt-1 flex justify-between px-2 text-xs text-[#6E5F47]">
          <span>
            {start.toLocaleDateString(locale, {
              month: 'short',
              day: 'numeric',
            })}
          </span>
          <span>{t.today}</span>
        </div>
      </div>

      {entries.length > 0 && (
        <>
          <p className="mt-3 text-sm text-[#6E5F47]">
            {t.summary(range, weatherTally(entries))}
          </p>
          <details className="mt-1 text-[#6E5F47]">
            <summary className="inline-flex min-h-11 cursor-pointer items-center font-poppins text-sm font-semibold underline-offset-4 hover:underline">
              {t.eachDay}
            </summary>
            <ol className="mt-1 space-y-1.5 text-sm">
              {[...entries].reverse().map((entry) => (
                <li key={entry.day} className="flex items-center gap-2">
                  <WeatherIcon
                    weather={entry.weather}
                    className="h-4 w-4 shrink-0 text-[#91AFAA]"
                  />
                  <span className="min-w-32">{dateLabel(entry.day)}</span>
                  <span className="sr-only">, </span>
                  <span>{weatherNames[entry.weather]}</span>
                </li>
              ))}
            </ol>
          </details>
        </>
      )}
    </section>
  );
}
