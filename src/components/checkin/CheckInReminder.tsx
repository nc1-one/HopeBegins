'use client';

import { useState } from 'react';
import { CalendarPlus } from 'lucide-react';
import { chipClass, secondaryClass } from '@/components/tools/toolStyles';
import { TIME_LABELS, type TimeOfDay } from '@/lib/planBasics';
import type { FeelingLang } from '@/lib/feelingPages';
import type { PerLang } from '@/lib/i18n';
import {
  checkInGoogleUrl,
  downloadCheckInReminder,
  reminderClock,
} from '@/lib/planReminders';
import { analyticsService } from '@/services/analyticsService';

/**
 * "Remind me each day", under a saved check-in and folded away until they
 * open it. They pick a time and add a repeating event to their own
 * calendar that opens the check-in. Nothing is sent to HopeBegins; the site
 * counts only that a reminder was added, never the time picked.
 */

const TIMES = Object.keys(TIME_LABELS.en) as TimeOfDay[];

/** The time of day closest to now, since now is when they checked in. */
function timeNow(): TimeOfDay {
  const hour = new Date().getHours();
  if (hour < 5) return 'bedtime';
  if (hour < 11) return 'morning';
  if (hour < 17) return 'midday';
  if (hour < 21) return 'evening';
  return 'bedtime';
}

interface Copy {
  open: string;
  pick: string;
  remindAt: (time: TimeOfDay) => string;
  otherCalendar: string;
  note: string;
}

const copy: PerLang<Copy> = {
  en: {
    open: 'Remind me each day',
    pick: 'When would you like a reminder?',
    remindAt: (time) =>
      `Remind me ${TIME_LABELS.en[time].toLowerCase()} at ${reminderClock(time)}`,
    otherCalendar: 'iPhone or Outlook',
    note: 'The reminder goes in your own calendar. To stop it, delete it there.',
  },
  tl: {
    open: 'I-remind ako araw-araw',
    pick: 'Kailan mo gustong ma-remind?',
    remindAt: (time) =>
      `I-remind ako ${TIME_LABELS.tl[time].toLowerCase()} nang ${reminderClock(time)}`,
    otherCalendar: 'iPhone o Outlook',
    note: 'Sa sarili mong calendar mapupunta ang reminder. Para itigil ito, burahin mo lang doon.',
  },
  fr: {
    open: 'Me le rappeler chaque jour',
    pick: 'Quand veux-tu un rappel ?',
    remindAt: (time) =>
      `Me le rappeler ${TIME_LABELS.fr[time].toLowerCase()} à ${reminderClock(time, 'fr-FR')}`,
    otherCalendar: 'iPhone ou Outlook',
    note: 'Le rappel va dans ton propre agenda. Pour l’arrêter, supprime-le de ton agenda.',
  },
  de: {
    open: 'Erinnere mich jeden Tag',
    pick: 'Wann möchtest du erinnert werden?',
    remindAt: (time) =>
      `Erinnere mich ${TIME_LABELS.de[time].charAt(0).toLowerCase()}${TIME_LABELS.de[time].slice(1)} um ${reminderClock(time, 'de-DE')} Uhr`,
    otherCalendar: 'iPhone oder Outlook',
    note: 'Die Erinnerung kommt in deinen eigenen Kalender. Wenn du sie nicht mehr möchtest, lösch sie dort.',
  },
  es: {
    open: 'Recuérdame cada día',
    pick: '¿Cuándo quieres el recordatorio?',
    remindAt: (time) =>
      `Recordarme ${TIME_LABELS.es[time].toLowerCase()} a las ${reminderClock(time, 'es-419')}`,
    otherCalendar: 'iPhone u Outlook',
    note: 'El recordatorio queda en tu propio calendario. Para quitarlo, bórralo de ahí.',
  },
  ko: {
    open: '매일 알림 받기',
    pick: '언제 알림을 받고 싶어요?',
    remindAt: (time) =>
      `매일 ${reminderClock(time, 'ko-KR-u-hc-h23')}에 알림 받기`,
    otherCalendar: 'iPhone 또는 Outlook',
    note: '알림은 내 캘린더에 저장돼요. 그만 받고 싶으면 캘린더에서 지우면 돼요.',
  },
};

export function CheckInReminder({ lang }: { lang: FeelingLang }) {
  const t = copy[lang];
  const [time, setTime] = useState<TimeOfDay>(timeNow);

  return (
    <details className="mt-8 border-t border-[#E2DFDA] pt-6 text-[#6E5F47]">
      <summary className="inline-flex min-h-11 cursor-pointer items-center gap-2 font-poppins font-semibold underline-offset-4 hover:underline">
        <CalendarPlus aria-hidden className="h-4 w-4 text-[#91AFAA]" />
        {t.open}
      </summary>
      <div className="mt-3 rounded-2xl bg-[#EFF3E7] p-4">
        <p className="text-sm">{t.pick}</p>
        <div
          role="group"
          aria-label={t.pick}
          className="mt-2 flex flex-wrap gap-2"
        >
          {TIMES.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={time === option}
              onClick={() => setTime(option)}
              className={chipClass}
            >
              {TIME_LABELS[lang][option]}
            </button>
          ))}
        </div>
        <p className="mt-4 font-poppins font-semibold">{t.remindAt(time)}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <a
            href={checkInGoogleUrl(time, lang)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              analyticsService.recordClick('checkin_reminder_google')
            }
            className={secondaryClass}
          >
            Google Calendar
          </a>
          <button
            type="button"
            onClick={() => {
              analyticsService.recordClick('checkin_reminder_ics');
              downloadCheckInReminder(time, lang);
            }}
            className={secondaryClass}
          >
            {t.otherCalendar}
          </button>
        </div>
        <p className="mt-3 text-sm">{t.note}</p>
      </div>
    </details>
  );
}
