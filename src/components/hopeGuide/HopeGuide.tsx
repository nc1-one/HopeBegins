'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  MessageCircleHeart,
  RotateCcw,
  SendHorizontal,
  Sprout,
  X,
} from 'lucide-react';
import { CrisisList, CrisisSentence } from '@/components/help/Crisis';
import { EcoachLink } from '@/components/ui/EcoachLink';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { VERSES, type VerseKey } from '@/lib/blog/verses';
import { useExerciseRunning } from '@/lib/exerciseActivity';
import { GUIDE_COPY, splitSaid, type GuideCopy } from '@/lib/hopeGuide/copy';
import {
  CARDS,
  FLOW,
  cardFits,
  choiceTarget,
  guideHiddenOn,
  type CardId,
  type Chip,
  type NodeId,
  type Show,
} from '@/lib/hopeGuide/flow';
import { understand } from '@/lib/hopeGuide/understand';
import type { Lang } from '@/lib/i18n';
import { pathInLang } from '@/lib/intlRoutes';
import { usePageLanguage } from '@/lib/pageLanguage';
import { analyticsService } from '@/services/analyticsService';

/*
 * Hope, the HopeBegins guide: a round button at the bottom of the page that
 * opens a small chat. Hope asks how someone feels, points to the page or
 * tool that fits, answers common questions, and passes longer talks to Hope
 * AI. The rules are in src/lib/hopeGuide.
 *
 * Nothing typed here leaves the device: it is matched in the browser and
 * kept only in this page's memory. We count that Hope was opened (once a
 * visit) and taps on the links Hope offers, never what was picked or typed.
 */

type Entry =
  | { id: number; from: 'hope'; node: NodeId; verse: VerseKey }
  | { id: number; from: 'you'; chip: Chip }
  | { id: number; from: 'you'; text: string };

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

/** Hope's reply at a place, with the verse that fits what was said last. */
function makeHopeEntry(id: number, node: NodeId, before: Entry[]): Entry {
  const context = [...before]
    .reverse()
    .find(
      (entry): entry is Extract<Entry, { from: 'hope' }> =>
        entry.from === 'hope' && Boolean(FLOW[entry.node].verse)
    );
  const verse =
    FLOW[node].verse ??
    (context ? FLOW[context.node].verse : undefined) ??
    DEFAULT_VERSE;
  return { id, from: 'hope', node, verse };
}

/** Where a card goes in the page's language, keeping any #section. */
function cardHref(id: CardId, lang: Lang) {
  const [path, hash] = CARDS[id].href.split('#');
  const local = pathInLang(path, lang) ?? path;
  return hash ? `${local}#${hash}` : local;
}

/** "anxietyPage" as "anxiety_page", for the click count. */
const snake = (id: string) =>
  id.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);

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
  // Where Hope goes next, while the typing dots show.
  const [pending, setPending] = useState<NodeId | null>(null);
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

  const hopeEntry = (node: NodeId, before: Entry[]): Entry =>
    makeHopeEntry(nextId.current++, node, before);

  // Hope's reply arrives after a short pause, or at once with reduced
  // motion. Kept in an effect so the reply can't get lost if the page
  // re-renders while the dots show.
  useEffect(() => {
    if (pending === null) return;
    const timer = window.setTimeout(
      () => {
        setEntries((before) => [
          ...before,
          makeHopeEntry(nextId.current++, pending, before),
        ]);
        setPending(null);
      },
      prefersReducedMotion() ? 0 : 550
    );
    return () => window.clearTimeout(timer);
  }, [pending]);

  const reply = (node: NodeId) => setPending(node);

  const openGuide = () => {
    countOpen();
    setOpen(true);
    if (entries.length === 0) {
      setEntries((before) => [...before, hopeEntry('hello', before)]);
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
    setEntries(() => [hopeEntry('hello', [])]);
  };

  const choose = (chip: Chip) => {
    setEntries((before) => [
      ...before,
      { id: nextId.current++, from: 'you', chip },
    ]);
    reply(choiceTarget(chip));
  };

  const send = (event: React.FormEvent) => {
    event.preventDefault();
    const said = text.trim();
    if (!said || typing) return;
    setEntries((before) => [
      ...before,
      { id: nextId.current++, from: 'you', text: said },
    ]);
    setText('');
    reply(understand(said));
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
  const choices =
    !typing && last?.from === 'hope' ? FLOW[last.node].choices : [];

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
        className="hb-step-in fixed inset-x-0 bottom-0 z-[70] flex h-[88dvh] flex-col overflow-hidden rounded-t-3xl border border-[#E2DFDA] bg-[#FCFDFA] text-[#4F4433] shadow-[0_-12px_40px_rgba(79,68,51,0.18)] focus:outline-none sm:inset-x-auto sm:right-6 sm:bottom-6 sm:h-[min(680px,calc(100dvh-3rem))] sm:w-[400px] sm:rounded-3xl sm:shadow-[0_16px_48px_rgba(79,68,51,0.22)] print:hidden"
      >
        <header className="flex items-center gap-3 border-b border-[#ECEAE4] px-4 py-3">
          <span
            aria-hidden
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DFE7CF] text-[#6E5F47]"
          >
            <Sprout size={20} />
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
              <HopeTurn key={entry.id} entry={entry} lang={lang} t={t} />
            ) : (
              <p
                key={entry.id}
                className="hb-step-in ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-md bg-[#6E5F47] px-4 py-2.5 text-[15px] leading-relaxed text-white"
              >
                <span className="sr-only">{t.ui.you}: </span>
                {'chip' in entry ? t.choices[entry.chip] : entry.text}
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
              {choices.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => choose(chip)}
                  className="inline-flex min-h-11 items-center rounded-full border border-[#AEC488] bg-white px-4 py-2 text-left font-poppins text-sm font-medium text-[#6E5F47] transition-colors hover:bg-[#DFE7CF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40"
                >
                  {t.choices[chip]}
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

/** One reply from Hope: the words, anything to show, and the pages that help. */
function HopeTurn({
  entry,
  lang,
  t,
}: {
  entry: Extract<Entry, { from: 'hope' }>;
  lang: Lang;
  t: GuideCopy;
}) {
  const place = FLOW[entry.node];
  const { say, then } = splitSaid(t.nodes[entry.node]);
  const cards = (place.cards ?? []).filter((id) => cardFits(id, lang));

  return (
    <div data-hope-turn className="hb-step-in space-y-2">
      <span className="sr-only">{t.ui.hope}:</span>
      {say.map((line) => (
        <Bubble key={line}>{line}</Bubble>
      ))}
      {place.show && (
        <Shown show={place.show} verse={entry.verse} lang={lang} t={t} />
      )}
      {then.map((line) => (
        <Bubble key={line}>{line}</Bubble>
      ))}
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

/** The crisis lines, a way to a person or to Hope AI, a verse, a prayer. */
function Shown({
  show,
  verse,
  lang,
  t,
}: {
  show: Show;
  verse: VerseKey;
  lang: Lang;
  t: GuideCopy;
}) {
  switch (show) {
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
