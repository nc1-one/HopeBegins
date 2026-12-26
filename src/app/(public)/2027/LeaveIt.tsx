'use client';

import { useEffect, useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import Link from '@/components/ui/LocalLink';
import { CrisisSentence } from '@/components/help/Crisis';
import { analyticsService } from '@/services/analyticsService';
import styles from './calendar.module.css';
import { Instead } from './Instead';
import { KeepIt } from './KeepIt';
import {
  LEAVING,
  MAX_PICKS,
  needsCrisisLine,
  OWN_LENGTH,
  ownLeaving,
  sitePhoto,
  type Leaving,
} from './leaving';
import { CrossOut } from './Marker';
import { focusRing, headingClass, PageTop } from './parts';
import { forgetJanuary, saveJanuary, useSavedJanuary } from './saved';
import { SlideToTear } from './SlideToTear';

const TEAR_MS = 820;
const DROP_MS = 620;
const SETTLE_MS = 200;
const DECEMBER = sitePhoto('jeepney-street-day', 50, 52);

type Phase = 'leave' | 'tearing' | 'instead' | 'keep';

/**
 * "What are you leaving in 2026?" Cross things out on the last December
 * page, tear it off, pick what to do instead, and get a January that says
 * "2027 is the year I …" to share, save and cross days off on. Everything
 * stays on the phone; we only count that a step happened.
 */
export function LeaveIt() {
  const saved = useSavedJanuary();
  // Nothing until they do something: a January they made before opens first.
  const [step, setStep] = useState<Phase>();
  const phase = step ?? (saved ? 'keep' : 'leave');
  const [picked, setPicked] = useState<string[]>([]);
  const [ownText, setOwnText] = useState<string>();
  const [instead, setInstead] = useState<Record<string, string>>({});
  const [isFull, setIsFull] = useState(false);
  const [isPeeling, setIsPeeling] = useState(false);
  const [isPulled, setIsPulled] = useState(false);
  const wallRef = useRef<HTMLElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const decemberRef = useRef<HTMLDivElement>(null);
  const settle = useRef(0);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const options = ownText ? [...LEAVING, ownLeaving(ownText)] : LEAVING;
  const find = (ids: string[]) =>
    ids
      .map((id) => options.find((item) => item.id === id))
      .filter((item) => item !== undefined);
  const leaving = find(picked);

  // Each step starts at the top of the calendar, for eyes and screen readers.
  useEffect(() => {
    if (!step) return;
    wallRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    if (step === 'tearing') return;
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  useEffect(() => {
    if (phase !== 'tearing') return;
    const id = window.setTimeout(
      () => setStep('instead'),
      isPulled ? DROP_MS : TEAR_MS
    );
    return () => window.clearTimeout(id);
  }, [phase, isPulled]);

  const sway = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    boardRef.current?.animate(
      { rotate: ['0deg', '0.8deg', '-0.5deg', '0.25deg', '0deg'] },
      { duration: 900, easing: 'ease-out' }
    );
  };

  // Worked out from the latest picks, so two quick taps both count.
  const toggle = (id: string) => {
    setPicked((now) => {
      if (now.includes(id)) return now.filter((other) => other !== id);
      return now.length < MAX_PICKS ? [...now, id] : now;
    });
    setIsFull(!picked.includes(id) && picked.length >= MAX_PICKS);
    if (!picked.includes(id)) sway();
    navigator.vibrate?.(12);
  };

  const peel = (far: number) => {
    const page = decemberRef.current;
    if (!page) return;
    window.clearTimeout(settle.current);
    page.style.setProperty('--far', String(far));
    page.style.transition = far > 0 ? '' : `transform ${SETTLE_MS}ms ease-out`;
    setIsPulled(far > 0.5);
    if (far > 0) setIsPeeling(true);
    // Let go early: the page falls back into place, then January goes away.
    else
      settle.current = window.setTimeout(() => setIsPeeling(false), SETTLE_MS);
  };

  const tear = () => {
    window.clearTimeout(settle.current);
    analyticsService.recordClick('2027_torn');
    navigator.vibrate?.([20, 40, 60]);
    setStep('tearing');
  };

  const finish = (answers: Record<string, string>) => {
    analyticsService.recordClick('2027_made');
    setInstead(answers);
    saveJanuary({
      leaving: picked,
      own: ownText,
      instead: answers,
      year: picked[0],
      days: saved?.days ?? [],
    });
    setStep('keep');
  };

  const backToDecember = () => {
    setIsPeeling(false);
    setIsPulled(false);
    setStep('leave');
  };

  if (phase === 'keep' && saved) {
    return (
      <section
        ref={wallRef}
        className={`${styles.wall} scroll-mt-20 px-4 pb-12 pt-5 md:py-14`}
      >
        <KeepIt
          january={saved}
          isBack={step === undefined}
          headingRef={headingRef}
          onChange={() => {
            setPicked(saved.leaving);
            setOwnText(saved.own);
            setInstead(saved.instead);
            backToDecember();
          }}
          onStartOver={() => {
            setPicked([]);
            setOwnText(undefined);
            setInstead({});
            backToDecember();
            forgetJanuary();
          }}
        />
      </section>
    );
  }

  const isTearing = phase === 'tearing';
  const isComingOff = isPeeling || isTearing;
  return (
    <section
      ref={wallRef}
      className={`${styles.wall} scroll-mt-20 px-4 pb-12 pt-5 md:py-14 ${
        isComingOff ? styles.tearing : ''
      }`}
    >
      <div ref={boardRef} className={styles.board}>
        <div className={styles.strip} aria-hidden />
        {(isComingOff || phase === 'instead') && (
          <div className={styles.stub} aria-hidden />
        )}
        {(isTearing || phase === 'instead') && <Scraps />}
        <div className={styles.pages}>
          {(isComingOff || phase === 'instead') && leaving.length > 0 && (
            <div inert={phase !== 'instead'}>
              <Instead
                leaving={leaving}
                answers={instead}
                headingRef={phase === 'instead' ? headingRef : undefined}
                onDone={finish}
                onBack={backToDecember}
              />
            </div>
          )}
          {(phase === 'leave' || isTearing) && (
            <div
              ref={decemberRef}
              inert={isTearing}
              className={`${isComingOff ? styles.peeling : ''} ${
                isTearing ? (isPulled ? styles.dropping : styles.falling) : ''
              }`}
            >
              <December
                options={options}
                picked={picked}
                isFull={isFull}
                hasOwn={ownText !== undefined}
                isTorn={isComingOff}
                headingRef={phase === 'leave' ? headingRef : undefined}
                onToggle={toggle}
                onOwn={(text) => {
                  setOwnText(text);
                  setPicked((now) => [...now, 'own']);
                  sway();
                }}
                onPeel={peel}
                onTear={tear}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function December({
  options,
  picked,
  isFull,
  hasOwn,
  isTorn,
  headingRef,
  onToggle,
  onOwn,
  onPeel,
  onTear,
}: {
  options: Leaving[];
  picked: string[];
  isFull: boolean;
  hasOwn: boolean;
  isTorn: boolean;
  /** Only while it's the page in front, so January can take over. */
  headingRef?: React.RefObject<HTMLHeadingElement | null>;
  onToggle: (id: string) => void;
  onOwn: (text: string) => void;
  onPeel: (far: number) => void;
  onTear: () => void;
}) {
  return (
    <div className={`${styles.page} ${isTorn ? styles.torn : ''}`}>
      <PageTop
        photo={DECEMBER}
        day="31"
        month="December 2026"
        weekday="Thursday"
        isFirst
      />
      <div className="px-5 pb-5 pt-4">
        <h1 ref={headingRef} tabIndex={-1} className={headingClass}>
          What are you leaving in 2026?
        </h1>
        <p className="mt-1.5" aria-live="polite">
          {isFull
            ? 'Three is plenty. Tap one again to bring it back.'
            : 'Tap or swipe to cross out up to three.'}
        </p>
        <ul className="mt-3 border-b border-[var(--cal-rule)]">
          {options.map((item, i) => (
            <li key={item.id} className="border-t border-[var(--cal-rule)]">
              <CrossOut
                on={picked.includes(item.id)}
                seed={i}
                text={item.text}
                onToggle={() => onToggle(item.id)}
                className={`min-h-12 w-full py-2.5 text-left font-poppins text-[1.0625rem] font-semibold leading-snug ${focusRing}`}
              />
            </li>
          ))}
          {!hasOwn && picked.length < MAX_PICKS && (
            <li className="border-t border-[var(--cal-rule)]">
              <OwnAnswer onAdd={onOwn} />
            </li>
          )}
        </ul>
        {picked.length > 0 && (
          <div className="sticky bottom-0 -mx-5 -mb-5 bg-white px-5 pb-4 pt-3 hb-step-in">
            <SlideToTear
              onPeel={onPeel}
              onTear={onTear}
              className={`min-h-14 w-full rounded-xl bg-[#5c4f3b] font-poppins text-lg font-bold text-white ${focusRing}`}
            />
          </div>
        )}
      </div>
    </div>
  );
}

/** Paper bits, placed by hand so they look the same on every phone. */
const SCRAPS = [
  [4, '#fff', -30, 0],
  [11, '#5c4f3b', 24, 90],
  [19, '#fff', -44, 40],
  [27, '#91afaa', 36, 0],
  [34, '#fff', 12, 120],
  [42, '#fff', -26, 60],
  [49, '#5c4f3b', 50, 20],
  [57, '#fff', -14, 100],
  [64, '#91afaa', -48, 30],
  [71, '#fff', 30, 70],
  [79, '#fff', -20, 0],
  [86, '#5c4f3b', 18, 110],
  [93, '#fff', -36, 50],
] as const;

function Scraps() {
  return (
    <div className={styles.scraps} aria-hidden>
      {SCRAPS.map(([x, color, drift, wait], i) => (
        <i
          key={x}
          style={
            {
              '--x': `${x}%`,
              '--w': `${0.6 + (i % 3) * 0.25}rem`,
              '--c': color,
              '--drift': `${drift}px`,
              '--turn': `${(i % 2 ? -1 : 1) * (400 + i * 30)}deg`,
              '--wait': `${wait + 180}ms`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

function OwnAnswer({ onAdd }: { onAdd: (text: string) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState('');
  const [needsHelp, setNeedsHelp] = useState(false);

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={`flex min-h-12 w-full items-center gap-2 py-2.5 text-left font-poppins text-[1.0625rem] font-semibold ${focusRing}`}
      >
        <Plus className="h-5 w-5" aria-hidden />
        Write my own
      </button>
    );
  }

  const add = async (event: React.FormEvent) => {
    event.preventDefault();
    const value = text.trim();
    if (!value) return;
    if (await needsCrisisLine(value)) {
      setNeedsHelp(true);
      return;
    }
    onAdd(value);
  };

  return (
    <form onSubmit={add} className="py-3">
      <label htmlFor="own-answer" className="font-poppins font-semibold">
        What else are you leaving?
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id="own-answer"
          autoFocus
          value={text}
          maxLength={OWN_LENGTH}
          autoComplete="off"
          onChange={(event) => {
            setText(event.target.value);
            setNeedsHelp(false);
          }}
          className={`min-h-12 min-w-0 flex-1 rounded-lg border-2 border-[#5c4f3b] px-3 text-base ${focusRing}`}
        />
        <button
          type="submit"
          className={`min-h-12 rounded-lg bg-[#5c4f3b] px-5 font-poppins font-bold text-white hover:bg-[#4f4433] ${focusRing}`}
        >
          Add
        </button>
      </div>
      {needsHelp ? (
        <div role="alert" className="mt-3 rounded-lg bg-[#EFF3E7] p-4">
          <p className="font-poppins font-bold">
            If you mean ending your life, please talk to someone now.
          </p>
          <p className="mt-1 leading-relaxed">
            <CrisisSentence
              lang="en"
              linkClassName="font-bold underline underline-offset-4"
            />
          </p>
          <Link
            href="/help"
            className="mt-1 inline-flex min-h-11 items-center font-bold underline underline-offset-4"
          >
            More people to call or text
          </Link>
        </div>
      ) : (
        <p className="mt-2 text-sm">This stays on your phone.</p>
      )}
    </form>
  );
}
