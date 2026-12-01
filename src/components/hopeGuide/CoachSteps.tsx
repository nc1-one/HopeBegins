'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { GuideCopy } from '@/lib/hopeGuide/copy';
import { analyticsService } from '@/services/analyticsService';

/*
 * The steps Hope does with someone right in the chat: slow breathing,
 * 5-4-3-2-1 grounding, one small thing, and a message to someone they
 * trust. Each ends with what the person "says" back (done, stopped, not
 * now), and Hope goes on from there. Like the tools, we count that a step
 * started and finished, never what was picked.
 */

export type StepOutcome = 'done' | 'stop' | 'didIt' | 'sent' | 'notNow';

interface StepProps {
  t: GuideCopy;
  /** Only the newest step can be used; older ones stay as they were. */
  active: boolean;
  onDone: (outcome: StepOutcome) => void;
}

const buttonClass =
  'inline-flex min-h-11 items-center justify-center rounded-full bg-[#6E5F47] px-5 font-poppins text-sm font-bold text-white transition-colors hover:bg-[#5c4f3b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50 disabled:opacity-40';
const quietClass =
  'inline-flex min-h-11 items-center justify-center rounded-full px-4 font-poppins text-sm font-medium text-[#6E5F47] underline underline-offset-4 transition-colors hover:bg-[#EFF3E7] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40 disabled:opacity-40';
const boxClass =
  'rounded-2xl border border-[#DFE7CF] bg-white p-4 text-[#4F4433]';

const reducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const count = (name: string) => analyticsService.recordClick(name);

// Four slow breaths: in for 4 seconds, out for 6.
const BREATHS = 4;
const IN = 4;
const OUT = 6;
const CYCLE = IN + OUT;

export function ChatBreathing({ t, active, onDone }: StepProps) {
  const [elapsed, setElapsed] = useState(0);
  const counted = useRef(false);
  const finished = elapsed >= BREATHS * CYCLE;

  useEffect(() => {
    if (!active || counted.current) return;
    counted.current = true;
    count('tool_breathe_start_coach');
  }, [active]);

  useEffect(() => {
    if (!active || finished) return;
    const timer = window.setInterval(
      () => setElapsed((seconds) => seconds + 1),
      1000
    );
    return () => window.clearInterval(timer);
  }, [active, finished]);

  useEffect(() => {
    if (finished && active) count('tool_breathe_done_coach');
  }, [finished, active]);

  if (!active) return null;

  const inCycle = elapsed % CYCLE;
  const breathingIn = inCycle < IN;
  const secondsLeft = breathingIn ? IN - inCycle : CYCLE - inCycle;
  const breath = Math.min(Math.floor(elapsed / CYCLE) + 1, BREATHS);
  const still = reducedMotion();

  return (
    <div className={`${boxClass} flex flex-col items-center gap-3 py-5`}>
      {finished ? (
        <p className="text-center text-[15px] leading-relaxed">
          {t.breathe.finished}
        </p>
      ) : (
        <>
          <div
            aria-hidden
            className="flex h-28 w-28 items-center justify-center rounded-full bg-[#DFE7CF]"
            style={
              still
                ? undefined
                : {
                    transform: `scale(${breathingIn ? 1 : 0.62})`,
                    transition: `transform ${breathingIn ? IN : OUT}s ease-in-out`,
                  }
            }
          >
            <span className="font-poppins text-3xl font-bold text-[#6E5F47] tabular-nums">
              {secondsLeft}
            </span>
          </div>
          <p
            className="font-poppins text-lg font-bold text-[#6E5F47]"
            aria-live="polite"
          >
            {breathingIn ? t.breathe.in : t.breathe.out}
          </p>
          <p className="text-xs text-[#7A6D58]">
            {t.breathe.round(breath, BREATHS)}
          </p>
        </>
      )}
      <div className="flex flex-wrap justify-center gap-2">
        {finished ? (
          <button
            type="button"
            className={buttonClass}
            onClick={() => onDone('done')}
          >
            {t.ui.done}
          </button>
        ) : (
          <button
            type="button"
            className={quietClass}
            onClick={() => onDone('stop')}
          >
            {t.ui.stop}
          </button>
        )}
      </div>
    </div>
  );
}

// 5-4-3-2-1: five things to see, down to one to taste.
export function ChatGrounding({ t, active, onDone }: StepProps) {
  const [step, setStep] = useState(0);
  const counted = useRef(false);
  const finished = step >= t.ground.length;

  useEffect(() => {
    if (!active || counted.current) return;
    counted.current = true;
    count('tool_ground_start_coach');
  }, [active]);

  if (!active) return null;

  const next = () => {
    if (step + 1 >= t.ground.length) count('tool_ground_done_coach');
    setStep(step + 1);
  };

  return (
    <div className={`${boxClass} space-y-3`}>
      {finished ? (
        <p className="text-[15px] leading-relaxed">{t.groundFinished}</p>
      ) : (
        <div className="flex items-start gap-3" aria-live="polite">
          <span
            aria-hidden
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DFE7CF] font-poppins text-lg font-bold text-[#6E5F47]"
          >
            {t.ground.length - step}
          </span>
          <p className="text-[15px] leading-relaxed">{t.ground[step]}</p>
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        {finished ? (
          <button
            type="button"
            className={buttonClass}
            onClick={() => onDone('done')}
          >
            {t.ui.done}
          </button>
        ) : (
          <>
            <button type="button" className={buttonClass} onClick={next}>
              {t.ui.done}
            </button>
            <button
              type="button"
              className={quietClass}
              onClick={() => onDone('stop')}
            >
              {t.ui.stop}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// One small thing someone can do in the next 10 minutes.
export function ChatOneThing({ t, active, onDone }: StepProps) {
  const [picked, setPicked] = useState<number | null>(null);

  if (!active) return null;

  if (picked === null) {
    return (
      <div className="flex flex-wrap gap-2">
        {t.oneThing.options.map((option, index) => (
          <button
            key={option}
            type="button"
            onClick={() => {
              count('tool_one-thing_start_coach');
              setPicked(index);
            }}
            className="inline-flex min-h-11 items-center rounded-full border border-[#DFE7CF] bg-white px-4 py-2 text-left text-sm text-[#4F4433] transition-colors hover:border-[#AEC488] hover:bg-[#F6F8F1] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40"
          >
            {option}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className={`${boxClass} space-y-3`}>
      <p className="font-poppins text-sm font-bold text-[#6E5F47]">
        {t.oneThing.options[picked]}
      </p>
      <p className="text-[15px] leading-relaxed">{t.oneThing.go}</p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className={buttonClass}
          onClick={() => {
            count('tool_one-thing_done_coach');
            onDone('didIt');
          }}
        >
          {t.oneThing.didIt}
        </button>
        <button
          type="button"
          className={quietClass}
          onClick={() => onDone('notNow')}
        >
          {t.ui.notNow}
        </button>
      </div>
    </div>
  );
}

// A message to copy and send to someone they trust.
export function ChatMessage({ t, active, onDone }: StepProps) {
  const [copied, setCopied] = useState<number | null>(null);
  const counted = useRef(false);

  if (!active) return null;

  const copy = async (index: number, text: string, box: HTMLElement) => {
    if (!counted.current) {
      counted.current = true;
      count('tool_message_start_coach');
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopied(index);
    } catch {
      // No clipboard here: select the words so they can be copied by hand.
      const range = document.createRange();
      range.selectNodeContents(box);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
  };

  return (
    <div className="space-y-2">
      {t.message.templates.map((template, index) => (
        <div key={template} className={`${boxClass} space-y-2`}>
          <p className="text-[15px] leading-relaxed">{template}</p>
          <button
            type="button"
            onClick={(event) =>
              copy(
                index,
                template,
                event.currentTarget.previousElementSibling as HTMLElement
              )
            }
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#AEC488] px-4 font-poppins text-sm font-medium text-[#6E5F47] transition-colors hover:bg-[#DFE7CF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40"
          >
            {copied === index ? (
              <Check size={16} aria-hidden />
            ) : (
              <Copy size={16} aria-hidden />
            )}
            {copied === index ? t.message.copied : t.message.copy}
          </button>
        </div>
      ))}
      <div className="flex flex-wrap gap-2 pt-1">
        <button
          type="button"
          className={buttonClass}
          onClick={() => {
            count('tool_message_done_coach');
            onDone('sent');
          }}
        >
          {t.message.sent}
        </button>
        <button
          type="button"
          className={quietClass}
          onClick={() => onDone('notNow')}
        >
          {t.ui.notNow}
        </button>
      </div>
    </div>
  );
}
