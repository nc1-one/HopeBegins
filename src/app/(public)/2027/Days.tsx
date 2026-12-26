'use client';

import { useState } from 'react';
import { analyticsService } from '@/services/analyticsService';
import { localDay } from '@/lib/toolNotes';
import styles from './calendar.module.css';
import { bigButton, focusRing } from './parts';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/**
 * The days to cross off, Sunday first. January starts on a Friday, so its
 * first row already holds the last days of December, for people who start
 * early. Earlier still, there is one more row, so today is always there.
 */
function daysFrom(today: string) {
  const first = new Date(2026, 11, today < '2026-12-27' ? 20 : 27);
  const days: Date[] = [];
  for (
    const day = first;
    day <= new Date(2027, 0, 31);
    day.setDate(day.getDate() + 1)
  ) {
    days.push(new Date(day));
  }
  return days;
}

const after = (count: number) =>
  count === 1
    ? 'That’s your first day. Open this page tomorrow and cross off the next one.'
    : `That’s ${count} days so far. See you tomorrow.`;

export function Days({
  days,
  doing,
  onChange,
}: {
  days: string[];
  doing: string[];
  onChange: (days: string[]) => void;
}) {
  const [today] = useState(() => localDay());
  const [hasJustCrossed, setHasJustCrossed] = useState(false);
  const isDone = days.includes(today);
  const isJanuaryOver = today > '2027-01-31';

  const toggle = (day: string) => {
    if (days.includes(day)) {
      onChange(days.filter((one) => one !== day));
      setHasJustCrossed(false);
      return;
    }
    analyticsService.recordClick('2027_day');
    navigator.vibrate?.(12);
    onChange([...days, day]);
    setHasJustCrossed(true);
  };

  return (
    <div className="mt-4 rounded-md bg-white p-3 text-[#4f4433] shadow-[0_26px_30px_-20px_rgb(52_60_30/60%)]">
      <ul className="border-b-2 border-[var(--cal-rule)] px-2 pb-3 pt-1 font-poppins font-semibold leading-snug">
        {doing.map((text) => (
          <li key={text} className="py-1">
            {text}
          </li>
        ))}
      </ul>
      <div
        className="mt-2 grid grid-cols-7 text-center font-poppins"
        role="group"
        aria-label="January 2027"
      >
        {WEEKDAYS.map((name, i) => (
          <span
            key={name}
            aria-hidden
            className={`py-1 text-xs font-semibold ${i === 0 ? 'text-[#5f7a3a]' : ''}`}
          >
            {name}
          </span>
        ))}
        {daysFrom(today).map((date) => {
          const day = localDay(date);
          const isCrossed = days.includes(day);
          const isJanuary = date.getMonth() === 0;
          const isHoliday =
            isJanuary && (date.getDay() === 0 || date.getDate() === 1);
          return (
            <button
              key={day}
              id={`day-${day}`}
              type="button"
              disabled={day > today}
              aria-pressed={isCrossed}
              aria-label={date.toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
              })}
              aria-current={day === today ? 'date' : undefined}
              onClick={() => toggle(day)}
              className={`relative grid min-h-11 place-items-center rounded-lg text-lg font-bold ${focusRing} ${
                isHoliday ? 'text-[#5f7a3a]' : isJanuary ? '' : 'text-[#7a6d58]'
              } ${day === today ? 'ring-2 ring-inset ring-[#7d9b4e]' : ''}`}
            >
              {date.getDate()}
              {isCrossed && (
                <svg
                  aria-hidden
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="#7d9b4e"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className={`absolute h-9 w-9 ${styles.cross}`}
                >
                  <path d="M5 7 C 12 12, 20 21, 27 26" />
                  <path d="M27 6 C 20 13, 12 19, 6 27" />
                </svg>
              )}
            </button>
          );
        })}
      </div>
      <div className="px-1 pb-1 pt-3">
        {!isDone && !isJanuaryOver && (
          <button
            type="button"
            onClick={() => {
              toggle(today);
              // This button goes away, so the day itself takes the focus.
              document
                .getElementById(`day-${today}`)
                ?.focus({ preventScroll: true });
            }}
            className={bigButton}
          >
            I did it today
          </button>
        )}
        <p role="status" className="px-1 pt-2 leading-snug">
          {hasJustCrossed || isDone
            ? after(days.length)
            : doing.length > 1
              ? 'Even one of them counts.'
              : 'Cross off the days you do it.'}
        </p>
      </div>
    </div>
  );
}
