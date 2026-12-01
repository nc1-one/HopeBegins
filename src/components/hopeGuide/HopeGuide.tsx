'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  BookOpen,
  MessageCircleHeart,
  RotateCcw,
  SendHorizontal,
  Sprout,
  X,
} from 'lucide-react';
import { CrisisList, CrisisSentence } from '@/components/help/Crisis';
import { EcoachLink } from '@/components/ui/EcoachLink';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { BLOG_PATH } from '@/lib/blog/meta';
import { VERSES, type VerseKey } from '@/lib/blog/verses';
import { useExerciseRunning } from '@/lib/exerciseActivity';
import { GUIDE_COPY, splitSaid, type GuideCopy } from '@/lib/hopeGuide/copy';
import {
  ARC,
  CARDS,
  DO_NODE,
  FELT,
  FELT_AGAIN,
  FLOW,
  RATE_AGAIN,
  RATINGS,
  STEPS,
  STORIES,
  cardFits,
  chipAnswer,
  chipTarget,
  guideHiddenOn,
  isArcFeeling,
  stepFits,
  type ArcFeeling,
  type CardId,
  type Chip,
  type Felt,
  type LabeledChip,
  type NodeId,
  type QuickStep,
  type Rating,
  type Show,
  type StepId,
  type StoryId,
} from '@/lib/hopeGuide/flow';
import { understand } from '@/lib/hopeGuide/understand';
import type { Lang } from '@/lib/i18n';
import { pathInLang } from '@/lib/intlRoutes';
import { usePageLanguage } from '@/lib/pageLanguage';
import { analyticsService } from '@/services/analyticsService';
import {
  ChatBreathing,
  ChatGrounding,
  ChatMessage,
  ChatOneThing,
  type StepOutcome,
} from './CoachSteps';

/*
 * Hope, your AI Coach: a round button at the bottom of the page that opens
 * a small chat. For a feeling, Hope coaches in a set order: name it, rate
 * how heavy it is, do one small step together right here, rate it again,
 * then leave with a plan of HopeBegins steps and a story like theirs.
 * Common worries get an honest answer and steps too. Longer talks go to
 * Hope AI. The rules are in src/lib/hopeGuide.
 *
 * Nothing typed here leaves the device: it is matched in the browser and
 * kept only in this page's memory. We count that Hope was opened (once a
 * visit), taps on the links Hope offers and that a step started or
 * finished, never what was picked or typed.
 */

/** What the conversation knows so far: the feeling and how heavy it was. */
interface Context {
  feeling?: ArcFeeling;
  before?: Rating;
  after?: Rating | Felt;
}

type HopeEntry = {
  id: number;
  from: 'hope';
  node: NodeId;
  verse: VerseKey;
  context: Context;
};
/** What the visitor said: a chip, how a step ended, or their own words. */
type YouSaid = { chip: Chip } | { outcome: StepOutcome } | { text: string };
type Entry = HopeEntry | ({ id: number; from: 'you' } & YouSaid);

const OPENED_KEY = 'hopebegins.hopeGuideOpened';
const DEFAULT_VERSE: VerseKey = 'psa-46-1';

/** Counts that Hope was opened, once per visit. */
function countOpen() {
  try {
    if (sessionStorage.getItem(OPENED_KEY)) return;
    sessionStorage.setItem(OPENED_KEY, '1');
  } catch {
    // Storage blocked: count it anyway.
  }
  analyticsService.recordClick('hope_guide_open');
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Late at night, Hope says hello the way someone awake at 2am needs. */
const helloNode = (): NodeId => {
  const hour = new Date().getHours();
  return hour >= 22 || hour < 5 ? 'helloNight' : 'hello';
};

const isRating = (value: unknown): value is Rating =>
  (RATINGS as readonly unknown[]).includes(value);
const isFelt = (value: unknown): value is Felt =>
  (FELT as readonly unknown[]).includes(value);

/** Hope's reply at a place, with the verse that fits what was said last. */
function makeHopeEntry(
  id: number,
  node: NodeId,
  context: Context,
  before: Entry[]
): HopeEntry {
  const last = [...before]
    .reverse()
    .find(
      (entry): entry is HopeEntry =>
        entry.from === 'hope' && Boolean(FLOW[entry.node].verse)
    );
  const verse =
    FLOW[node].verse ??
    (context.feeling ? FLOW[context.feeling].verse : undefined) ??
    (last ? FLOW[last.node].verse : undefined) ??
    DEFAULT_VERSE;
  return { id, from: 'hope', node, verse, context };
}

/** Where a page goes in the page's language, keeping any #section. */
function localHref(english: string, lang: Lang) {
  const [path, hash] = english.split('#');
  const local = pathInLang(path, lang) ?? path;
  return hash ? `${local}#${hash}` : local;
}

const cardHref = (id: CardId, lang: Lang) => localHref(CARDS[id].href, lang);
const storyHref = (id: StoryId, lang: Lang) =>
  localHref(`${BLOG_PATH}/${STORIES[id]}`, lang);

/** "anxietyPage" as "anxiety_page", for the click count. */
const snake = (id: string) =>
  id.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);

/** The words on a chip. */
function chipLabel(chip: Chip, t: GuideCopy) {
  const answer = chipAnswer(chip);
  if (isRating(answer)) return t.ratings[answer];
  if (isFelt(answer)) return t.felt[answer];
  const step = (Object.keys(DO_NODE) as QuickStep[]).find(
    (kind) => DO_NODE[kind] === chip
  );
  if (step) return t.start[step];
  return t.choices[chip as LabeledChip];
}

/** Everything in one reply from Hope. */
interface Turn {
  say: string[];
  show?: Show;
  then: string[];
  cards: CardId[];
  steps: StepId[];
  story?: StoryId;
  compare?: { before: Rating; after: Rating };
  choices: Chip[];
}

/**
 * One reply from Hope. Most come straight from the map; the coaching arc
 * (quickStep, afterRate, compare, plan) is built from the feeling and the
 * ratings so far.
 */
function turnFor(entry: HopeEntry, t: GuideCopy): Turn {
  const { node, context } = entry;
  const place = FLOW[node];
  const { say, then } = splitSaid(t.nodes[node]);
  const base: Turn = {
    say,
    show: place.show,
    then,
    cards: place.cards ?? [],
    steps: place.steps ?? [],
    story: place.story,
    choices: place.offer
      ? [DO_NODE[place.offer] as Chip, ...place.choices]
      : place.choices,
  };
  const arc = context.feeling ? ARC[context.feeling] : undefined;

  if (node === 'quickStep' && arc && context.before) {
    const rating = context.before === 'tooMuch' ? 'veryHeavy' : context.before;
    return {
      ...base,
      say: [t.rated[rating], t.invite[arc.quick]],
      choices: [
        DO_NODE[arc.quick] as Chip,
        ...(rating === 'veryHeavy' ? (['person'] as Chip[]) : []),
        'plan:skip',
      ],
    };
  }

  if (node === 'afterRate') {
    return context.before
      ? { ...base, choices: RATE_AGAIN }
      : { ...base, say: [say[0], t.ui.afterFelt], choices: FELT_AGAIN };
  }

  if (node === 'compare') {
    const { before, after } = context;
    const order = (rating: Rating) => RATINGS.indexOf(rating);
    const direction =
      after === 'calmer'
        ? 'better'
        : after === 'worse'
          ? 'worse'
          : isRating(after) && before
            ? order(after) < order(before)
              ? 'better'
              : order(after) > order(before)
                ? 'worse'
                : 'same'
            : 'same';
    const steady =
      direction === 'same' && before === 'light' && after === 'light';
    const worse = direction === 'worse';
    return {
      ...base,
      say: t.reaction[steady ? 'steady' : direction],
      show: worse ? 'person' : undefined,
      then: arc ? splitSaid(t.nodes.plan).say : [],
      steps: arc?.steps ?? [],
      story: arc?.story,
      compare: before && isRating(after) ? { before, after } : undefined,
      choices: arc
        ? worse
          ? ['handoff', 'why', 'feelings']
          : ['why', 'verse', 'handoff', 'person', 'feelings']
        : ['concerns', 'handoff', 'person', 'feelings:tell'],
    };
  }

  if (node === 'plan' && arc) {
    return { ...base, steps: arc.steps, story: arc.story };
  }

  return base;
}

const primaryLinkClass =
  'flex min-h-12 w-full items-center justify-between gap-3 rounded-2xl bg-[#6E5F47] px-4 py-3 text-left font-poppins text-sm font-bold text-white transition-colors hover:bg-[#5c4f3b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50';

export function HopeGuide() {
  const pathname = usePathname() ?? '/';
  const lang = usePageLanguage();
  const t = GUIDE_COPY[lang];
  const exerciseRunning = useExerciseRunning();
  const hidden = guideHiddenOn(pathname) || exerciseRunning;

  const [open, setOpen] = useState(false);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [context, setContext] = useState<Context>({});
  // Where Hope goes next, while the typing dots show.
  const [pending, setPending] = useState<{
    node: NodeId;
    context: Context;
  } | null>(null);
  const [text, setText] = useState('');
  const typing = pending !== null;

  const nextId = useRef(0);
  // Someone followed one of Hope's links; ask how they are when they're back.
  const followedLink = useRef(false);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const panelId = useId();

  // Hope's reply arrives after a short pause, or at once with reduced
  // motion. Kept in an effect so the reply can't get lost if the page
  // re-renders while the dots show.
  useEffect(() => {
    if (pending === null) return;
    const timer = window.setTimeout(
      () => {
        setEntries((before) => [
          ...before,
          makeHopeEntry(
            nextId.current++,
            pending.node,
            pending.context,
            before
          ),
        ]);
        setPending(null);
      },
      prefersReducedMotion() ? 0 : 600
    );
    return () => window.clearTimeout(timer);
  }, [pending]);

  const reply = (node: NodeId, next: Context = context) => {
    setContext(next);
    setPending({ node, context: next });
  };

  const say = (said: YouSaid) =>
    setEntries((before) => [
      ...before,
      { id: nextId.current++, from: 'you', ...said },
    ]);

  const greet = () => {
    setContext({});
    setEntries((before) => [
      ...before,
      makeHopeEntry(nextId.current++, helloNode(), {}, before),
    ]);
  };

  const openGuide = () => {
    countOpen();
    setOpen(true);
    if (entries.length === 0) {
      greet();
    } else if (followedLink.current) {
      followedLink.current = false;
      reply('checkBack');
    }
    requestAnimationFrame(() => panelRef.current?.focus());
  };

  const closeGuide = () => {
    setOpen(false);
    requestAnimationFrame(() => launcherRef.current?.focus());
  };

  const restart = () => {
    setPending(null);
    setText('');
    setEntries([]);
    greet();
  };

  /** What the conversation knows after a tap. */
  const contextAfter = (chip: Chip): Context => {
    const target = chipTarget(chip);
    const answer = chipAnswer(chip);
    if (isArcFeeling(target)) return { feeling: target };
    if (target === 'quickStep' && isRating(answer))
      return { feeling: context.feeling, before: answer };
    if (target === 'compare') return { ...context, after: answer };
    // A worry that offers a step starts fresh, so its "how do you feel
    // now" doesn't compare with an older feeling.
    if (FLOW[target].offer) return {};
    return context;
  };

  const choose = (chip: Chip) => {
    say({ chip });
    reply(chipTarget(chip), contextAfter(chip));
  };

  // A step done together has ended: ask how heavy it is now, or go on to
  // the plan when they'd rather not.
  const finishStep = (outcome: StepOutcome) => {
    say({ outcome });
    if (outcome === 'notNow') {
      reply(context.feeling ? 'plan' : 'feelings');
    } else {
      reply('afterRate');
    }
  };

  const send = (event: React.FormEvent) => {
    event.preventDefault();
    const said = text.trim();
    if (!said || typing) return;
    say({ text: said });
    setText('');
    const node = understand(said);
    reply(
      node,
      isArcFeeling(node) ? { feeling: node } : FLOW[node].offer ? {} : context
    );
  };

  // A link inside the chat opens a page: close the chat, and ask how they
  // are when they come back. Calls and Messenger keep it open.
  const onLinkClick = (event: React.MouseEvent) => {
    const link = (event.target as HTMLElement).closest('a');
    if (!link || link.target === '_blank') return;
    if (!link.getAttribute('href')?.startsWith('/')) return;
    followedLink.current = true;
    setOpen(false);
  };

  // A new reply from Hope comes into view from its first line, so a long
  // one reads from the top. Anything else keeps the bottom in view.
  useEffect(() => {
    const log = logRef.current;
    if (!log || !open) return;
    const behavior = prefersReducedMotion() ? 'auto' : 'smooth';
    const turns = log.querySelectorAll<HTMLElement>('[data-hope-turn]');
    const newest = turns[turns.length - 1];
    const top =
      !typing && entries.at(-1)?.from === 'hope' && newest
        ? newest.offsetTop - 16
        : log.scrollHeight;
    log.scrollTo({ top, behavior });
  }, [entries, typing, open]);

  if (hidden) return null;

  const last = entries.at(-1);
  const lastTurn =
    !typing && last?.from === 'hope' ? turnFor(last, t) : undefined;
  const choices = lastTurn?.choices ?? [];

  if (!open) {
    return (
      <button
        ref={launcherRef}
        type="button"
        onClick={openGuide}
        aria-label={t.ui.launcherLabel}
        aria-expanded={false}
        aria-controls={panelId}
        className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[60] inline-flex min-h-12 items-center gap-2 rounded-full bg-[#6E5F47] py-2 pr-5 pl-2.5 font-poppins font-bold text-white shadow-[0_8px_24px_rgba(79,68,51,0.28)] transition-colors hover:bg-[#5c4f3b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50 sm:right-6 sm:bottom-6 print:hidden"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DFE7CF] text-[#6E5F47]">
          <MessageCircleHeart size={18} aria-hidden />
        </span>
        {t.ui.launcher}
      </button>
    );
  }

  return (
    <>
      {/* On a phone the chat is a sheet; tapping the page behind closes it. */}
      <div
        aria-hidden
        onClick={closeGuide}
        className="fixed inset-0 z-[69] bg-[#3f372b]/30 sm:hidden print:hidden"
      />
      <section
        ref={panelRef}
        id={panelId}
        role="dialog"
        aria-modal="false"
        aria-labelledby={titleId}
        tabIndex={-1}
        lang={lang}
        onKeyDown={(event) => {
          if (event.key === 'Escape') closeGuide();
        }}
        className="hb-step-in fixed inset-x-0 bottom-0 z-[70] flex h-[88dvh] flex-col overflow-hidden rounded-t-3xl border border-[#E2DFDA] bg-[#FCFDFA] text-[#4F4433] shadow-[0_-12px_40px_rgba(79,68,51,0.18)] focus:outline-none sm:inset-x-auto sm:right-6 sm:bottom-6 sm:h-[min(700px,calc(100dvh-3rem))] sm:w-[410px] sm:rounded-3xl sm:shadow-[0_16px_48px_rgba(79,68,51,0.22)] print:hidden"
      >
        <header className="flex items-center gap-3 border-b border-[#ECEAE4] px-4 py-3">
          <span
            aria-hidden
            className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DFE7CF] text-[#6E5F47]"
          >
            <Sprout size={20} />
            <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-[#FCFDFA] bg-[#8FB36B]" />
          </span>
          <div className="min-w-0 flex-1">
            <h2
              id={titleId}
              className="font-poppins text-base leading-tight font-bold text-[#6E5F47]"
            >
              {t.ui.title}
            </h2>
            <p className="text-xs text-[#7A6D58]">{t.ui.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={restart}
            aria-label={t.ui.restart}
            title={t.ui.restart}
            className="flex h-11 w-11 items-center justify-center rounded-full text-[#6E5F47] transition-colors hover:bg-[#EFF3E7] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40"
          >
            <RotateCcw size={18} aria-hidden />
          </button>
          <button
            type="button"
            onClick={closeGuide}
            aria-label={t.ui.close}
            title={t.ui.close}
            className="flex h-11 w-11 items-center justify-center rounded-full text-[#6E5F47] transition-colors hover:bg-[#EFF3E7] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40"
          >
            <X size={20} aria-hidden />
          </button>
        </header>

        <div
          ref={logRef}
          role="log"
          aria-live="polite"
          aria-relevant="additions"
          onClickCapture={onLinkClick}
          className="relative flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4"
        >
          {entries.map((entry) =>
            entry.from === 'hope' ? (
              <HopeTurn
                key={entry.id}
                entry={entry}
                turn={turnFor(entry, t)}
                active={entry === last && !typing}
                lang={lang}
                t={t}
                onStepDone={finishStep}
              />
            ) : (
              <p
                key={entry.id}
                className="hb-step-in ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-md bg-[#6E5F47] px-4 py-2.5 text-[15px] leading-relaxed text-white"
              >
                <span className="sr-only">{t.ui.you}: </span>
                {'chip' in entry
                  ? chipLabel(entry.chip, t)
                  : 'outcome' in entry
                    ? outcomeLabel(entry.outcome, t)
                    : entry.text}
              </p>
            )
          )}
          {typing && (
            <p className="flex w-fit items-center gap-1 rounded-2xl rounded-tl-md bg-[#EFF3E7] px-4 py-3">
              <span className="sr-only">{t.ui.typing}</span>
              {[0, 1, 2].map((dot) => (
                <span
                  key={dot}
                  aria-hidden
                  className="h-1.5 w-1.5 rounded-full bg-[#8A9B6E] motion-safe:animate-pulse"
                  style={{ animationDelay: `${dot * 150}ms` }}
                />
              ))}
            </p>
          )}
        </div>

        <div className="border-t border-[#ECEAE4] bg-white/60 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          {choices.length > 0 && (
            <div className="mb-3 flex max-h-[34dvh] flex-wrap gap-2 overflow-y-auto sm:max-h-48">
              {choices.map((chip, index) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => choose(chip)}
                  className={
                    // The step to do together stands out as the next move.
                    index === 0 && chip.startsWith('do')
                      ? 'inline-flex min-h-11 items-center rounded-full bg-[#6E5F47] px-4 py-2 text-left font-poppins text-sm font-bold text-white transition-colors hover:bg-[#5c4f3b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50'
                      : 'inline-flex min-h-11 items-center rounded-full border border-[#AEC488] bg-white px-4 py-2 text-left font-poppins text-sm font-medium text-[#6E5F47] transition-colors hover:bg-[#DFE7CF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40'
                  }
                >
                  {chipLabel(chip, t)}
                </button>
              ))}
            </div>
          )}
          <form onSubmit={send} className="flex items-center gap-2">
            <label htmlFor={`${panelId}-text`} className="sr-only">
              {t.ui.inputLabel}
            </label>
            <input
              id={`${panelId}-text`}
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder={t.ui.placeholder}
              autoComplete="off"
              maxLength={300}
              className="min-h-11 min-w-0 flex-1 rounded-full border border-[#DFE7CF] bg-white px-4 text-[16px] text-[#4F4433] placeholder:text-[#9A8E7A] focus-visible:border-[#AEC488] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/30"
            />
            <button
              type="submit"
              aria-label={t.ui.send}
              title={t.ui.send}
              disabled={!text.trim() || typing}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#6E5F47] text-white transition-colors hover:bg-[#5c4f3b] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50"
            >
              <SendHorizontal size={18} aria-hidden />
            </button>
          </form>
          <p className="mt-2 text-center text-xs text-[#7A6D58]">
            {t.ui.stays}
          </p>
        </div>
      </section>
    </>
  );
}

function outcomeLabel(outcome: StepOutcome, t: GuideCopy) {
  switch (outcome) {
    case 'done':
      return t.ui.done;
    case 'stop':
      return t.ui.stop;
    case 'didIt':
      return t.oneThing.didIt;
    case 'sent':
      return t.message.sent;
    case 'notNow':
      return t.ui.notNow;
  }
}

/** One reply from Hope: the words, anything to show or do, the plan and a story. */
function HopeTurn({
  entry,
  turn,
  active,
  lang,
  t,
  onStepDone,
}: {
  entry: HopeEntry;
  turn: Turn;
  active: boolean;
  lang: Lang;
  t: GuideCopy;
  onStepDone: (outcome: StepOutcome) => void;
}) {
  const cards = turn.cards.filter((id) => cardFits(id, lang));
  const steps = turn.steps.filter((id) => stepFits(id, lang));
  const isHello = entry.node === 'hello' || entry.node === 'helloNight';

  return (
    <div data-hope-turn className="hb-step-in space-y-2">
      <span className="sr-only">{t.ui.hope}:</span>
      {turn.say.map((line) => (
        <Bubble key={line}>{line}</Bubble>
      ))}
      {isHello && (
        <p className="max-w-[88%] px-1 text-xs leading-relaxed text-[#7A6D58]">
          {t.ui.disclosure}
        </p>
      )}
      {turn.compare && (
        <CompareCard
          before={turn.compare.before}
          after={turn.compare.after}
          t={t}
        />
      )}
      {turn.show && (
        <Shown
          show={turn.show}
          verse={entry.verse}
          lang={lang}
          t={t}
          active={active}
          onStepDone={onStepDone}
        />
      )}
      {turn.then.map((line) => (
        <Bubble key={line}>{line}</Bubble>
      ))}
      {steps.length > 0 && <StepsCard steps={steps} lang={lang} t={t} />}
      {turn.story && <StoryCard story={turn.story} lang={lang} t={t} />}
      {cards.length > 0 && (
        <ul className="space-y-2 pt-1">
          {cards.map((id) => (
            <li key={id}>
              <TrackedLink
                href={cardHref(id, lang)}
                linkName={`hope_guide_${snake(id)}`}
                className="group flex min-h-12 items-center gap-3 rounded-2xl border border-[#DFE7CF] bg-white px-4 py-3 transition-colors hover:border-[#AEC488] hover:bg-[#F6F8F1] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40"
              >
                <span className="min-w-0 flex-1">
                  <span className="block font-poppins text-sm font-bold text-[#6E5F47]">
                    {t.cards[id].title}
                  </span>
                  <span className="block text-[13px] leading-snug text-[#7A6D58]">
                    {t.cards[id].note}
                  </span>
                </span>
                <ArrowRight
                  size={16}
                  aria-hidden
                  className="shrink-0 text-[#8A9B6E] transition-transform group-hover:translate-x-0.5"
                />
              </TrackedLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Bubble({ children }: { children: React.ReactNode }) {
  return (
    <p className="w-fit max-w-[88%] rounded-2xl rounded-tl-md bg-[#EFF3E7] px-4 py-2.5 text-[15px] leading-relaxed text-[#4F4433]">
      {children}
    </p>
  );
}

/** "Before: very heavy, now: a little", after a step done together. */
function CompareCard({
  before,
  after,
  t,
}: {
  before: Rating;
  after: Rating;
  t: GuideCopy;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-[#DFE7CF] bg-white px-4 py-3">
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-bold tracking-wide text-[#7A6D58] uppercase">
          {t.ui.before}
        </p>
        <p className="font-poppins text-sm font-bold text-[#6E5F47]">
          {t.ratings[before]}
        </p>
      </div>
      <ArrowRight size={18} aria-hidden className="shrink-0 text-[#8A9B6E]" />
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-bold tracking-wide text-[#7A6D58] uppercase">
          {t.ui.now}
        </p>
        <p className="font-poppins text-sm font-bold text-[#6E5F47]">
          {t.ratings[after]}
        </p>
      </div>
    </div>
  );
}

/** A numbered plan: when, what, and the HopeBegins page that does it. */
function StepsCard({
  steps,
  lang,
  t,
}: {
  steps: StepId[];
  lang: Lang;
  t: GuideCopy;
}) {
  const rowClass =
    'group flex min-h-12 w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors hover:bg-[#F6F8F1] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40';
  return (
    <div className="rounded-2xl border border-[#DFE7CF] bg-white p-2">
      <p className="px-2 pt-1 pb-1 font-poppins text-[11px] font-bold tracking-wide text-[#6E5F47] uppercase">
        {t.ui.stepsTitle}
      </p>
      <ol>
        {steps.map((id, index) => {
          const target: CardId | 'person' = STEPS[id];
          const inner = (
            <>
              <span
                aria-hidden
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#DFE7CF] font-poppins text-xs font-bold text-[#6E5F47]"
              >
                {index + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[12px] font-bold text-[#8A9B6E]">
                  {t.steps[id].when}
                </span>
                <span className="block text-[14px] leading-snug text-[#4F4433]">
                  {t.steps[id].text}
                </span>
              </span>
              <ArrowRight
                size={15}
                aria-hidden
                className="shrink-0 text-[#8A9B6E] transition-transform group-hover:translate-x-0.5"
              />
            </>
          );
          return (
            <li key={id}>
              {target === 'person' ? (
                <EcoachLink linkName="ecoach_hope_guide" className={rowClass}>
                  {inner}
                </EcoachLink>
              ) : (
                <TrackedLink
                  href={cardHref(target, lang)}
                  linkName={`hope_guide_${snake(id)}`}
                  className={rowClass}
                >
                  {inner}
                </TrackedLink>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Someone else's story from the blog, in the page's language. */
function StoryCard({
  story,
  lang,
  t,
}: {
  story: StoryId;
  lang: Lang;
  t: GuideCopy;
}) {
  return (
    <TrackedLink
      href={storyHref(story, lang)}
      linkName="hope_guide_story"
      className="group flex min-h-12 items-center gap-3 rounded-2xl border border-[#E8DDC8] bg-[#FBF7EF] px-4 py-3 transition-colors hover:border-[#D9C7A4] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40"
    >
      <BookOpen size={18} aria-hidden className="shrink-0 text-[#A08454]" />
      <span className="min-w-0 flex-1">
        <span className="block text-[11px] font-bold tracking-wide text-[#A08454] uppercase">
          {t.ui.storyLabel}
        </span>
        <span className="block font-poppins text-sm font-bold text-[#6E5F47]">
          {t.stories[story]}
        </span>
      </span>
      <ArrowRight
        size={16}
        aria-hidden
        className="shrink-0 text-[#A08454] transition-transform group-hover:translate-x-0.5"
      />
    </TrackedLink>
  );
}

/** The crisis lines, a way to a person or to Hope AI, a verse, a prayer, or a step done together. */
function Shown({
  show,
  verse,
  lang,
  t,
  active,
  onStepDone,
}: {
  show: Show;
  verse: VerseKey;
  lang: Lang;
  t: GuideCopy;
  active: boolean;
  onStepDone: (outcome: StepOutcome) => void;
}) {
  switch (show) {
    case 'breathe':
      return <ChatBreathing t={t} active={active} onDone={onStepDone} />;
    case 'ground':
      return <ChatGrounding t={t} active={active} onDone={onStepDone} />;
    case 'oneThing':
      return <ChatOneThing t={t} active={active} onDone={onStepDone} />;
    case 'message':
      return <ChatMessage t={t} active={active} onDone={onStepDone} />;
    case 'crisis':
      return (
        <div className="space-y-3 rounded-2xl border border-[#E7C9B8] bg-white p-4">
          <p className="font-poppins text-sm font-bold text-[#6E5F47]">
            {t.ui.crisisTitle}
          </p>
          <CrisisList
            lang={lang}
            className="block space-y-1.5 text-[15px] leading-relaxed text-[#4F4433]"
          />
          <PersonLink t={t} />
        </div>
      );
    case 'crisisNote':
      return (
        <p className="rounded-2xl border border-[#E7C9B8] bg-white p-4 text-[15px] leading-relaxed text-[#4F4433]">
          <CrisisSentence lang={lang} />
        </p>
      );
    case 'person':
      return <PersonLink t={t} />;
    case 'handoff':
      return (
        <div className="space-y-2">
          <TrackedLink
            href="/hope-ai"
            linkName="hope_guide_hope_ai"
            className={primaryLinkClass}
          >
            {t.ui.handoffButton}
            <ArrowRight size={16} aria-hidden className="shrink-0" />
          </TrackedLink>
          <p className="px-1 text-xs leading-relaxed text-[#7A6D58]">
            {t.ui.handoffNote}
          </p>
        </div>
      );
    case 'verse': {
      const text = VERSES[verse][lang];
      return (
        <figure className="rounded-2xl border border-[#DFE7CF] bg-white px-4 py-3">
          <blockquote className="font-serif text-[16px] leading-relaxed text-[#4F4433] italic">
            {text.text}
          </blockquote>
          <figcaption className="mt-2 text-xs text-[#7A6D58]">
            <span className="font-bold text-[#6E5F47]">{text.reference}</span> ·{' '}
            {t.ui.bible}
          </figcaption>
        </figure>
      );
    }
    case 'prayer':
      return (
        <figure className="rounded-2xl border border-[#DFE7CF] bg-white px-4 py-3">
          <figcaption className="font-poppins text-xs font-bold tracking-wide text-[#6E5F47] uppercase">
            {t.ui.prayerTitle}
          </figcaption>
          <p className="mt-2 font-serif text-[16px] leading-relaxed text-[#4F4433] italic">
            {t.ui.prayer}
          </p>
        </figure>
      );
  }
}

/** An e-coach on Messenger in English and Taglish; free local lines in the others. */
function PersonLink({ t }: { t: GuideCopy }) {
  return (
    <div className="space-y-1">
      <EcoachLink linkName="ecoach_hope_guide" className={primaryLinkClass}>
        {t.ui.personButton}
        <ArrowRight size={16} aria-hidden className="shrink-0" />
      </EcoachLink>
      <p className="px-1 text-xs text-[#7A6D58]">{t.ui.personNote}</p>
    </div>
  );
}
