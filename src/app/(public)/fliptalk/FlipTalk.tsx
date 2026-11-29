'use client';

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { ArrowRight, ChevronLeft, Share2, User, Users } from 'lucide-react';
import Link from '@/components/ui/LocalLink';
import { OptionPageHeader } from '@/components/layout/OptionPageHeader';
import { LanguageSwitch } from '@/components/ui/LanguageSwitch';
import {
  chipClass,
  primaryClass,
  quietClass,
  secondaryClass,
} from '@/components/tools/toolStyles';
import {
  CARDS,
  DECK_IDS,
  ROUNDS,
  hasSolo,
  type CardId,
  type DeckId,
} from '@/lib/fliptalk/cards';
import {
  dealDeck,
  deckLink,
  isDeckCode,
  isDeckId,
  newDeckCode,
} from '@/lib/fliptalk/deal';
import { PACKS, cardText } from '@/lib/fliptalk/lang';
import type { Tap } from '@/lib/fliptalk/recap';
import { FEELINGS, type Feeling, type FlipWords } from '@/lib/fliptalk/words';
import { setLanguage, useLanguage } from '@/lib/languagePreference';
import { analyticsService } from '@/services/analyticsService';
import { Face } from './Face';
import { DECK_LOOKS, PAPER_INK } from './looks';
import { Recap } from './Recap';

type Phase = 'setup' | 'table' | 'recap';

interface Game {
  phase: Phase;
  deck: DeckId;
  solo: boolean;
  /** Shuffles the deck: the same code deals the same order everywhere. */
  code: string;
  /** Opened from a friend's link, for a video call. */
  shared: boolean;
  /** The card in play, in the whole deck's order. */
  index: number;
  /** What was tapped on each card: a feeling, 0 for a pass, null not yet. */
  taps: (Tap | null)[];
  /** Between rounds: the round just finished is on the table. */
  pause: boolean;
}

const START: Game = {
  phase: 'setup',
  deck: 'all',
  solo: false,
  code: '',
  shared: false,
  index: 0,
  taps: [],
  pause: false,
};

/** The deck a friend's link (?deck=…&set=…) opens: the same cards. */
function linkedGame(search: string): Game | null {
  const params = new URLSearchParams(search);
  const code = params.get('deck');
  if (!isDeckCode(code)) return null;
  const set = params.get('set');
  return {
    ...START,
    phase: 'table',
    code,
    deck: isDeckId(set) ? set : 'all',
    shared: true,
  };
}

// The game in progress is kept on this phone only, so a reload or a locked
// screen doesn't lose the faces tapped so far.
const SAVE_KEY = 'hopebegins.fliptalk';

function savedGame(raw: string | null): Game | null {
  if (!raw) return null;
  try {
    const game = JSON.parse(raw) as Partial<Game>;
    if (
      (game.phase !== 'table' && game.phase !== 'recap') ||
      !isDeckId(game.deck) ||
      !isDeckCode(game.code) ||
      typeof game.index !== 'number' ||
      !Array.isArray(game.taps)
    ) {
      return null;
    }
    return { ...START, ...game, shared: false } as Game;
  } catch {
    return null;
  }
}

const readSave = () => {
  try {
    return localStorage.getItem(SAVE_KEY);
  } catch {
    return null;
  }
};
const onStorage = (change: () => void) => {
  window.addEventListener('storage', change);
  return () => window.removeEventListener('storage', change);
};
const noSubscribe = () => () => {};

export function FlipTalk() {
  const lang = useLanguage();
  const pack = PACKS[lang];
  const t = pack.ui;
  // The address and the saved game are read in the browser only, so the
  // server sends the deck picker and they take over once the page runs.
  const search = useSyncExternalStore(
    noSubscribe,
    () => window.location.search,
    () => ''
  );
  const savedRaw = useSyncExternalStore(onStorage, readSave, () => null);
  const linked = useMemo(() => linkedGame(search), [search]);
  const saved = useMemo(() => savedGame(savedRaw), [savedRaw]);
  const [own, setGame] = useState<Game | null>(null);
  const game = own ?? linked ?? START;
  const [copied, setCopied] = useState(false);
  const [manualLink, setManualLink] = useState('');
  const tableRef = useRef<HTMLDivElement>(null);
  const { phase, deck, solo, code, index, taps, pause } = game;
  const look = DECK_LOOKS[deck];

  const order = useMemo(() => (code ? dealDeck(deck, code) : []), [deck, code]);
  const id: CardId | undefined = order[index];
  const card = id ? CARDS[id] : undefined;
  const total = order.length;

  // Links from Taglish pages open in Taglish (?lang=tl).
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('lang');
    if (requested === 'tl' || requested === 'en') setLanguage(requested);
  }, []);

  useEffect(() => {
    if (linked) analyticsService.recordClick('talk_shared_open');
  }, [linked]);

  useEffect(() => {
    if (!own || own.phase === 'setup') return;
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(own));
    } catch {
      // Storage blocked: the game still plays, it just won't resume.
    }
  }, [own]);

  // A new screen: move focus to it and, once the page has settled into its
  // new height, bring its top into view under the header.
  useEffect(() => {
    if (phase === 'setup') return;
    tableRef.current?.focus({ preventScroll: true });
    const frame = requestAnimationFrame(() =>
      tableRef.current?.scrollIntoView({ block: 'start' })
    );
    return () => cancelAnimationFrame(frame);
  }, [phase]);

  const update = (next: Partial<Game>) => setGame({ ...game, ...next });

  const start = (which: DeckId) => {
    setCopied(false);
    setManualLink('');
    analyticsService.recordClick('tool_talk_start_page');
    analyticsService.recordClick(`talk_deck_${which}`);
    setGame({
      ...START,
      phase: 'table',
      deck: which,
      solo: solo && hasSolo(which),
      code: newDeckCode(),
    });
  };

  const finish = (latest: (Tap | null)[]) => {
    analyticsService.recordClick('tool_talk_done_page');
    update({ phase: 'recap', taps: latest, pause: false });
  };

  const tap = (value: Tap) => {
    if (!id) return;
    const latest = [...taps];
    latest[index] = value;
    if (index >= total - 1) return finish(latest);
    const roundEnds = CARDS[order[index + 1]].round !== CARDS[id].round;
    update(
      roundEnds
        ? { taps: latest, pause: true }
        : { taps: latest, index: index + 1 }
    );
  };
  const keepGoing = () => update({ pause: false, index: index + 1 });
  const back = () =>
    pause
      ? update({ pause: false })
      : update({ index: Math.max(index - 1, 0) });

  const share = async () => {
    const url = deckLink(window.location, {
      code,
      deck,
      taglish: lang === 'tl',
    });
    analyticsService.recordClick('talk_share_deck');
    if (navigator.share) {
      try {
        await navigator.share({ title: t.title.replace(/\.$/, ''), url });
        return;
      } catch (error) {
        if ((error as DOMException).name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setManualLink(url);
    }
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (phase !== 'table' || pause) return;
    if (event.target instanceof HTMLInputElement) return;
    const n = Number(event.key);
    if (n >= 1 && n <= 5) tap(n as Feeling);
    if (event.key === 'ArrowRight') tap(0);
    if (event.key === 'ArrowLeft' && index > 0) back();
  };

  const round = card?.round ?? 1;
  const text = id ? cardText(pack, id, solo) : '';
  const label = !card
    ? ''
    : card.kind === 'ask'
      ? t.rounds[round]
      : t.kinds[card.kind];
  const roundSizes = ROUNDS.map(
    (r) => order.filter((cardId) => CARDS[cardId].round === r).length
  );
  const roundStart = (r: number) =>
    roundSizes.slice(0, r - 1).reduce((a, b) => a + b, 0);
  const roundTaps = taps
    .slice(roundStart(round), roundStart(round) + roundSizes[round - 1])
    .filter((x): x is Feeling => !!x);
  const nextRound = ROUNDS[round] ?? round;

  return (
    <div lang={lang} className="px-6 pt-6 pb-16">
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl">
          <div className="ft-no-print mb-6 flex justify-end">
            <LanguageSwitch />
          </div>

          {phase === 'setup' ? (
            <>
              <OptionPageHeader title={t.title} subtitle={t.subtitle} />

              {saved && (
                <button
                  type="button"
                  onClick={() => setGame(saved)}
                  className="mt-6 flex w-full max-w-md items-center gap-3 rounded-2xl border border-[#E3DED3] bg-white p-3 pr-4 text-left font-poppins font-bold text-[#241C2B] shadow-sm transition hover:border-[#6E5F47] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40"
                >
                  <span
                    aria-hidden
                    className={`h-11 w-8 shrink-0 -rotate-6 rounded-md shadow-sm ${DECK_LOOKS[saved.deck].back}`}
                  />
                  <span className="flex-1 leading-snug">
                    {t.resume(
                      t.decks[saved.deck].name,
                      Math.min(saved.index + 1, 50),
                      50
                    )}
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
                </button>
              )}

              <section className="mt-8 text-[#6E5F47]">
                <fieldset>
                  <legend className="font-poppins font-bold">{t.who}</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      aria-pressed={!solo}
                      onClick={() => update({ solo: false })}
                      className={`${chipClass} gap-2`}
                    >
                      <Users className="h-4 w-4" aria-hidden />
                      {t.group}
                    </button>
                    <button
                      type="button"
                      aria-pressed={solo}
                      onClick={() => update({ solo: true })}
                      className={`${chipClass} gap-2`}
                    >
                      <User className="h-4 w-4" aria-hidden />
                      {t.solo}
                    </button>
                  </div>
                  {solo && (
                    <p className="mt-3 text-sm leading-relaxed">{t.soloHint}</p>
                  )}
                </fieldset>

                <h2 className="mt-8 font-poppins font-bold">{t.pickDeck}</h2>
                <div className="mt-4 grid max-w-xl grid-cols-2 gap-x-4 gap-y-5 sm:gap-x-6">
                  {DECK_IDS.map((which) => (
                    <DeckTile
                      key={which}
                      deck={which}
                      t={t}
                      forTwo={solo && !hasSolo(which)}
                      onPick={() => start(which)}
                    />
                  ))}
                </div>
              </section>

              <section className="mt-12 text-[#6E5F47]">
                <h2 className="font-poppins text-lg font-bold">{t.howTitle}</h2>
                <ol className="mt-4 space-y-3">
                  {t.how.map((step, i) => (
                    <li key={step} className="flex gap-3 leading-relaxed">
                      <span
                        aria-hidden
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#DFE7CF] font-poppins text-sm font-bold"
                      >
                        {i + 1}
                      </span>
                      <span className="pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              </section>
            </>
          ) : (
            <div
              ref={tableRef}
              tabIndex={-1}
              onKeyDown={onKeyDown}
              className="scroll-mt-24 text-[#6E5F47] focus:outline-none"
            >
              <div className="ft-no-print flex max-w-md flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <h1 className="flex items-center gap-2.5 font-poppins text-2xl font-extrabold leading-none tracking-[-0.02em] text-[#241C2B]">
                  {t.title.replace(/\.$/, '')}
                  <span
                    className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold tracking-normal shadow-sm ${look.back} ${look.ink}`}
                  >
                    {t.decks[deck].name}
                  </span>
                </h1>
                <button
                  type="button"
                  onClick={() => update({ phase: 'setup', shared: false })}
                  className={`${quietClass} -mr-3 ml-auto shrink-0 text-sm`}
                >
                  {t.change}
                </button>
              </div>

              {phase === 'recap' ? (
                <Recap
                  pack={pack}
                  deck={deck}
                  order={order}
                  taps={taps}
                  solo={solo}
                  onAgain={() => start(deck)}
                  onPick={() => update({ phase: 'setup', shared: false })}
                />
              ) : (
                <div className="mt-5 max-w-md">
                  <ol
                    aria-label={`${t.rounds[round]}, ${t.progress(index + 1, total)}`}
                    className="mb-5 grid gap-2"
                    style={{
                      gridTemplateColumns: roundSizes
                        .map((n) => `${n}fr`)
                        .join(' '),
                    }}
                  >
                    {ROUNDS.map((r, i) => {
                      const done = Math.min(
                        Math.max(index + (pause ? 1 : 0) - roundStart(r), 0),
                        roundSizes[i]
                      );
                      return (
                        <li key={r} aria-hidden>
                          <span className="block h-2 overflow-hidden rounded-full bg-[#E9E4DA]">
                            <span
                              className="block h-full rounded-full transition-[width] duration-300"
                              style={{
                                width: `${(done / (roundSizes[i] || 1)) * 100}%`,
                                backgroundColor: look.solid,
                              }}
                            />
                          </span>
                          <span
                            className={`mt-1.5 block truncate font-poppins text-[11px] font-bold ${r === round ? 'text-[#241C2B]' : 'text-[#6E5F47]/70'}`}
                          >
                            {t.rounds[r]}
                          </span>
                        </li>
                      );
                    })}
                  </ol>

                  {game.shared && (
                    <p className="mb-4 rounded-xl bg-[#EFF3E7] px-4 py-3 text-sm leading-relaxed">
                      {t.sharedNote}
                    </p>
                  )}
                  {deck === 'couples' && !pause && index === 0 && (
                    <p className="mb-4 rounded-xl bg-[#FFE3E8] px-4 py-3 text-sm font-medium leading-relaxed text-[#241C2B]">
                      {t.couplesTip}
                    </p>
                  )}

                  <div className="relative [perspective:1400px]">
                    {/* The rest of the deck, under the card. */}
                    {total - index > 2 && (
                      <div
                        aria-hidden
                        className={`absolute inset-0 translate-x-2 translate-y-2 rotate-[2.5deg] rounded-3xl ${look.back}`}
                      />
                    )}
                    {total - index > 1 && (
                      <div
                        aria-hidden
                        className={`absolute inset-0 -translate-x-1 translate-y-1 -rotate-[1.5deg] rounded-3xl ${look.back}`}
                      />
                    )}

                    {pause ? (
                      <div
                        key={`pause-${round}`}
                        className={`relative flex min-h-[20rem] sm:min-h-[23rem] flex-col items-center justify-center rounded-3xl p-6 text-center shadow-lg hb-deal ${look.back} ${look.ink}`}
                      >
                        <div className="w-full rounded-2xl bg-[#FFFDF8] px-5 py-7 text-[#241C2B] shadow-sm">
                          <p className="font-poppins text-2xl font-extrabold leading-tight">
                            {t.roundDone(t.rounds[round])}
                          </p>
                          {roundTaps.length > 0 && (
                            <p
                              aria-hidden
                              className="mt-4 flex flex-wrap justify-center gap-1"
                            >
                              {roundTaps.map((f, i) => (
                                <Face key={i} feeling={f} className="h-6 w-6" />
                              ))}
                            </p>
                          )}
                          <p className="mt-4 font-poppins font-bold text-[#6E5F47]">
                            {t.upNext(t.rounds[nextRound])}
                          </p>
                        </div>
                      </div>
                    ) : (
                      card && (
                        <div key={`${code}-${id}`} className="ft-card ft-flip">
                          <article
                            className={`ft-side flex min-h-[20rem] sm:min-h-[23rem] flex-col overflow-hidden rounded-3xl bg-[#FFFDF8] shadow-[0_14px_34px_-14px_rgb(36_28_43/0.45)] ring-1 ring-black/5 ${PAPER_INK}`}
                          >
                            <div
                              className={`flex items-center justify-between gap-3 px-5 py-3 font-poppins text-sm font-bold ${look.back} ${look.ink}`}
                            >
                              <span>{t.rounds[round]}</span>
                              <span className="tabular-nums">
                                {t.progress(index + 1, total)}
                              </span>
                            </div>
                            {card.kind !== 'ask' && (
                              <span
                                className={`ml-6 mt-6 inline-flex -rotate-2 self-start rounded-full px-3 py-1 font-poppins text-xs font-extrabold uppercase tracking-[0.08em] shadow-sm ${look.back} ${look.ink}`}
                              >
                                {t.kinds[card.kind]}
                              </span>
                            )}
                            <p className="my-auto text-balance px-6 py-7 font-poppins text-[1.55rem] font-bold leading-[1.2] tracking-[-0.015em] sm:text-[1.75rem]">
                              {text}
                            </p>
                            <p className="flex items-center justify-between px-5 pb-4 font-poppins text-[11px] font-bold uppercase tracking-[0.14em] text-[#241C2B]/45">
                              <span>FlipTalk</span>
                              <span>{t.decks[deck].name}</span>
                            </p>
                          </article>
                          <div
                            aria-hidden
                            className={`ft-side ft-side-back flex items-center justify-center rounded-3xl ${look.back}`}
                          >
                            <span className="-rotate-3 rounded-2xl bg-[#FFFDF8] px-5 py-2.5 font-poppins text-2xl font-black tracking-[-0.03em] text-[#241C2B] shadow-md">
                              FlipTalk
                            </span>
                          </div>
                        </div>
                      )
                    )}
                  </div>

                  <p className="sr-only" aria-live="polite">
                    {pause
                      ? `${t.roundDone(t.rounds[round])}. ${t.upNext(t.rounds[nextRound])}`
                      : `${label}. ${text}`}
                  </p>

                  {pause ? (
                    <div className="mt-6 flex gap-2">
                      <button
                        type="button"
                        onClick={back}
                        aria-label={t.back}
                        title={t.back}
                        className={iconButtonClass}
                      >
                        <ChevronLeft className="h-5 w-5" aria-hidden />
                      </button>
                      <button
                        type="button"
                        onClick={keepGoing}
                        className={`${primaryClass} flex-1 gap-2`}
                      >
                        {t.keepGoing}
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </button>
                    </div>
                  ) : (
                    <fieldset className="mt-6">
                      <legend className="font-poppins font-bold text-[#241C2B]">
                        {t.feelAsk}
                      </legend>
                      <div className="mt-3 grid grid-cols-5 gap-1">
                        {FEELINGS.map((f) => (
                          <button
                            key={f}
                            type="button"
                            onClick={() => tap(f)}
                            aria-pressed={taps[index] === f}
                            className="group flex min-h-[4.75rem] flex-col items-center justify-start gap-1.5 rounded-2xl px-0.5 pt-2 pb-1.5 transition-colors hover:bg-[#F3EFE7] aria-pressed:bg-[#F3EFE7] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50"
                          >
                            <Face
                              feeling={f}
                              className="h-11 w-11 transition-transform duration-150 group-hover:-translate-y-0.5 group-active:scale-90 sm:h-12 sm:w-12"
                            />
                            <span className="text-center font-poppins text-[11px] font-semibold leading-tight text-[#241C2B]">
                              {t.feelings[f]}
                            </span>
                          </button>
                        ))}
                      </div>
                      <div className="mt-3 flex gap-2">
                        <button
                          type="button"
                          onClick={back}
                          disabled={index === 0}
                          aria-label={t.back}
                          title={t.back}
                          className={iconButtonClass}
                        >
                          <ChevronLeft className="h-5 w-5" aria-hidden />
                        </button>
                        <button
                          type="button"
                          onClick={() => tap(0)}
                          className={`${secondaryClass} flex-1`}
                        >
                          {t.pass}
                        </button>
                      </div>
                    </fieldset>
                  )}

                  <button
                    type="button"
                    onClick={() => finish(taps)}
                    className={`${quietClass} mt-2 w-full text-sm`}
                  >
                    {t.endNow}
                  </button>

                  <p className="mt-5 text-sm leading-relaxed">
                    {solo
                      ? t.soloNote
                      : deck === 'youth'
                        ? t.youthNote
                        : t.note}{' '}
                    <Link
                      href="/help"
                      className="font-medium underline underline-offset-4 hover:text-[#5c4f3b]"
                    >
                      {t.help}
                    </Link>
                  </p>

                  {!solo && (
                    <div className="mt-6 rounded-2xl border border-[#E6EBDD] bg-white p-4 sm:p-5">
                      <p className="font-poppins font-bold">{t.shareTitle}</p>
                      <p className="mt-1 text-sm leading-relaxed">
                        {t.shareText}
                      </p>
                      <button
                        type="button"
                        onClick={share}
                        className={`${secondaryClass} mt-3`}
                      >
                        <Share2 className="h-4 w-4" aria-hidden />
                        {copied ? t.copied : t.share}
                      </button>
                      {manualLink && (
                        <input
                          readOnly
                          value={manualLink}
                          aria-label={t.share}
                          onFocus={(event) => event.currentTarget.select()}
                          className="mt-3 w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm"
                        />
                      )}
                      <p className="sr-only" aria-live="polite">
                        {copied ? t.copied : ''}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** A square button with only an icon, the size of the buttons beside it. */
const iconButtonClass =
  'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#AEC488] bg-white text-[#6E5F47] transition-colors hover:bg-[#DFE7CF] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40';

/** A deck on the table: its colour, name and who it's for. Tap to play. */
function DeckTile({
  deck,
  t,
  forTwo,
  onPick,
}: {
  deck: DeckId;
  t: FlipWords;
  forTwo: boolean;
  onPick: () => void;
}) {
  const look = DECK_LOOKS[deck];
  const Icon = look.icon;
  const words = t.decks[deck];
  return (
    <button
      type="button"
      onClick={onPick}
      disabled={forTwo}
      className="group relative block aspect-[4/5] w-full text-left focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-55"
    >
      <span
        aria-hidden
        className={`absolute inset-0 translate-x-1.5 translate-y-1 rotate-[5deg] rounded-2xl opacity-70 transition-transform duration-200 group-hover:rotate-[8deg] group-enabled:group-hover:translate-x-2.5 ${look.back}`}
      />
      <span
        className={`relative flex h-full flex-col rounded-2xl p-4 shadow-[0_10px_24px_-12px_rgb(36_28_43/0.5)] transition-transform duration-200 group-enabled:group-hover:-translate-y-1 group-enabled:group-hover:-rotate-1 group-focus-visible:ring-4 group-focus-visible:ring-[#91AFAA]/60 ${look.back} ${look.ink}`}
      >
        <Icon className="h-5 w-5" aria-hidden />
        <span className="mt-auto font-poppins text-[1.4rem] font-extrabold leading-[1.05] tracking-[-0.025em] sm:text-[1.65rem]">
          {words.name}
        </span>
        <span className="mt-1.5 text-[13px] font-semibold leading-snug">
          {words.text}
        </span>
        <span className="mt-3 inline-flex self-start rounded-full bg-[#FFFDF8] px-2.5 py-1 font-poppins text-xs font-bold text-[#241C2B]">
          {forTwo ? t.forTwo : t.cardCount(50)}
        </span>
      </span>
    </button>
  );
}
