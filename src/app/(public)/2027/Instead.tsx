'use client';

import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import styles from './calendar.module.css';
import type { Leaving } from './leaving';
import { Marker } from './Marker';
import { focusRing, headingClass, PageTop, quietButton } from './parts';

/**
 * The January page: one question for each thing they crossed out. A tap
 * answers it and brings up the next, so there is nothing to scroll.
 */
export function Instead({
  leaving,
  answers,
  headingRef,
  onDone,
  onBack,
}: {
  leaving: Leaving[];
  /** What they picked last time, when they come back to change it. */
  answers: Record<string, string>;
  headingRef?: React.RefObject<HTMLHeadingElement | null>;
  onDone: (answers: Record<string, string>) => void;
  onBack: () => void;
}) {
  const [at, setAt] = useState(0);
  const [chosen, setChosen] = useState(answers);
  const [isMoving, setIsMoving] = useState(false);
  const timer = useRef(0);
  const item = leaving[Math.min(at, leaving.length - 1)];

  const pageRef = useRef<HTMLDivElement>(null);
  const hasTurned = useRef(false);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // The next question starts at the top, like the first one did.
  useEffect(() => {
    if (!hasTurned.current) return;
    pageRef.current
      ?.closest('section')
      ?.scrollIntoView({ block: 'start', behavior: 'instant' });
    headingRef?.current?.focus({ preventScroll: true });
  }, [at, headingRef]);

  const go = (next: number) => {
    hasTurned.current = true;
    setAt(next);
  };

  // Long enough to see the tick land.
  const pick = (text: string) => {
    if (isMoving) return;
    const now = { ...chosen, [item.id]: text };
    setChosen(now);
    setIsMoving(true);
    navigator.vibrate?.(12);
    timer.current = window.setTimeout(() => {
      setIsMoving(false);
      if (at < leaving.length - 1) go(at + 1);
      else onDone(Object.fromEntries(leaving.map(({ id }) => [id, now[id]])));
    }, 380);
  };

  return (
    <div ref={pageRef} className={styles.page}>
      <PageTop
        photo={item.photo}
        day="1"
        month="January 2027"
        weekday="Friday"
        isHoliday
      />
      <div key={item.id} className="px-5 pb-5 pt-4 hb-step-in">
        <h1 ref={headingRef} tabIndex={-1} className={headingClass}>
          What will you do instead?
        </h1>
        <p className="mt-3 flex items-baseline gap-3 font-poppins font-semibold">
          <span className="flex-1">
            <Marker on seed={at}>
              {item.text}
            </Marker>
          </span>
          {leaving.length > 1 && (
            <span className="shrink-0 text-sm font-medium">
              {at + 1} of {leaving.length}
            </span>
          )}
        </p>
        <div className="mt-4 grid gap-2.5">
          {item.instead.map((text) => {
            const isOn = chosen[item.id] === text;
            return (
              <button
                key={text}
                type="button"
                aria-pressed={isOn}
                onClick={() => pick(text)}
                className={`flex min-h-14 items-center gap-3 rounded-lg border-2 px-4 py-2.5 text-left font-poppins font-semibold leading-snug transition-colors ${focusRing} ${
                  isOn
                    ? 'border-[#5c4f3b] bg-[#5c4f3b] text-white'
                    : 'border-[#dfe7cf] bg-white hover:border-[#5c4f3b]'
                }`}
              >
                <span className="flex-1">{text}</span>
                {isOn && <Check className="h-5 w-5" aria-hidden />}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={at > 0 ? () => go(at - 1) : onBack}
          className={`mt-3 ${quietButton}`}
        >
          {at > 0 ? 'Go back one' : 'Go back to December'}
        </button>
      </div>
    </div>
  );
}
