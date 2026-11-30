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
import { DECK_LOOKS, PAPER, PAPER_INK, PAPER_RING } from './looks';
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

  const DeckIcon = look.icon;
  const softShadow = 'shadow-[0_14px_30px_-18px_rgb(63_54_43/0.45)]';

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
                  className={`mt-6 flex w-full max-w-md items-center gap-3 rounded-2xl p-3 pr-4 text-left font-poppins font-semibold transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40 ${PAPER} ${PAPER_RING} ${PAPER_INK}`}
                >
                  <span
                    aria-hidden
                    className={`h-11 w-8 shrink-0 -rotate-6 rounded-lg ${DECK_LOOKS[saved.deck].back}`}
                  />
                  <span className="flex-1 leading-snug">
                    {saved.phase === 'recap'
                      ? `${t.decks[saved.deck].name}: ${t.recapTitle}`
                      : t.resume(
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
                <div className="mt-4 grid max-w-xl grid-cols-2 gap-3 sm:gap-4">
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
                <h1 className="flex items-center gap-3 font-playfair text-3xl leading-none tracking-[-0.03em] text-[#3F362B]">
                  {t.title.replace(/\.$/, '')}
                  <span
                    className={`whitespace-nowrap rounded-full px-3 py-1 font-poppins text-xs font-semibold tracking-normal ${look.back} ${look.ink}`}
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
                          <span className="block h-1.5 overflow-hidden rounded-full bg-[#EDE6D8]">
                            <span
                              className="block h-full rounded-full transition-[width] duration-300"
                              style={{
                                width: `${(done / (roundSizes[i] || 1)) * 100}%`,
                                backgroundColor: look.deep,
                              }}
                            />
                          </span>
                          <span
                            className={`mt-1.5 block truncate font-poppins text-[11px] font-semibold ${r === round ? 'text-[#3F362B]' : 'text-[#6E5F47]/60'}`}
                          >
                            {t.rounds[r]}
                          </span>
                        </li>
                      );
                    })}
                  </ol>

                  {game.shared && (
                    <p
                      className={`mb-4 rounded-2xl px-4 py-3 text-sm leading-relaxed ${look.wash}`}
                    >
                      {t.sharedNote}
                    </p>
                  )}
                  {deck === 'couples' && !pause && index === 0 && (
                    <p
                      className={`mb-4 rounded-2xl px-4 py-3 text-sm leading-relaxed ${look.wash}`}
                    >
                      {t.couplesTip}
                    </p>
                  )}

                  <div className="relative [perspective:1400px]">
                    {/* The rest of the deck, peeking out under the card. */}
                    {total - index > 1 && (
                      <div
                        aria-hidden
                        className={`absolute inset-0 translate-x-1.5 translate-y-1.5 rotate-[2deg] rounded-3xl ${look.back}`}
                      />
                    )}

                    {pause ? (
                      <div
                        key={`pause-${round}`}
                        className={`relative flex min-h-[20rem] flex-col items-center justify-center rounded-3xl p-5 text-center sm:min-h-[22rem] hb-deal ${softShadow} ${look.back}`}
                      >
                        <div
                          className={`w-full rounded-2xl px-5 py-8 ${PAPER} ${PAPER_INK}`}
                        >
                          <p className="font-playfair text-[1.75rem] leading-tight tracking-[-0.01em]">
                            {t.roundDone(t.rounds[round])}
                          </p>
                          {roundTaps.length > 0 && (
                            <p
                              aria-hidden
                              className="mt-5 flex flex-wrap justify-center gap-1"
                            >
                              {roundTaps.map((f, i) => (
                                <Face key={i} feeling={f} className="h-6 w-6" />
                              ))}
                            </p>
                          )}
                          <p className="mt-5 font-poppins text-sm font-semibold text-[#6E5F47]">
                            {t.upNext(t.rounds[nextRound])}
                          </p>
                        </div>
                      </div>
                    ) : (
                      card && (
                        <div key={`${code}-${id}`} className="ft-card ft-flip">
                          <article
                            className={`ft-side flex min-h-[20rem] flex-col rounded-3xl p-6 sm:min-h-[22rem] sm:p-7 ${softShadow} ${PAPER} ${PAPER_RING} ${PAPER_INK}`}
                          >
                            <div className="flex items-start justify-between gap-3 font-poppins text-xs font-semibold">
                              <span className="flex flex-wrap items-center gap-1.5">
                                <span
                                  className={`rounded-full px-2.5 py-1 ${look.back} ${look.ink}`}
                                >
                                  {t.rounds[round]}
                                </span>
                                {card.kind !== 'ask' && (
                                  <span
                                    className={`rounded-full border-[1.5px] px-2.5 py-[3px] ${look.ink}`}
                                    style={{ borderColor: look.deep }}
                                  >
                                    {t.kinds[card.kind]}
                                  </span>
                                )}
                              </span>
                              <span className="pt-1 tabular-nums text-[#6E5F47]/70">
                                {t.progress(index + 1, total)}
                              </span>
                            </div>
                            <p className="my-auto text-balance py-8 font-playfair text-[1.7rem] leading-[1.25] tracking-[-0.01em] sm:text-[1.9rem]">
                              {text}
                            </p>
                            <p className="flex items-center gap-1.5 font-poppins text-[11px] font-semibold text-[#6E5F47]/65">
                              <DeckIcon
                                className="h-3.5 w-3.5"
                                style={{ color: look.deep }}
                                aria-hidden
                              />
                              FlipTalk · {t.decks[deck].name}
                            </p>
                          </article>
                          <div
                            aria-hidden
                            className={`ft-side ft-side-back flex flex-col items-center justify-center gap-3 rounded-3xl ${look.back} ${look.ink}`}
                          >
                            <span
                              className={`flex h-12 w-12 items-center justify-center rounded-full ${PAPER}`}
                              style={{ color: look.deep }}
                            >
                              <DeckIcon className="h-6 w-6" />
                            </span>
                            <span className="font-playfair text-3xl tracking-[-0.02em]">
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
                      <legend className="font-poppins font-semibold text-[#3F362B]">
                        {t.feelAsk}
                      </legend>
                      <div className="mt-3 grid grid-cols-5 gap-1">
                        {FEELINGS.map((f) => (
                          <button
                            key={f}
                            type="button"
                            onClick={() => tap(f)}
                            aria-pressed={taps[index] === f}
                            className="group flex min-h-[4.75rem] flex-col items-center justify-start gap-1.5 rounded-2xl px-0.5 pt-2 pb-1.5 transition-colors hover:bg-[#F6F1E8] aria-pressed:bg-[#F1EADD] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50"
                          >
                            <Face
                              feeling={f}
                              className="h-11 w-11 transition-transform duration-150 group-hover:-translate-y-0.5 group-active:scale-90 sm:h-12 sm:w-12"
                            />
                            <span className="text-center font-poppins text-[11px] font-medium leading-tight text-[#3F362B]">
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
                    <div
                      className={`mt-6 rounded-3xl p-4 sm:p-5 ${PAPER} ${PAPER_RING}`}
                    >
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
      className={`group flex aspect-[4/5] w-full flex-col rounded-3xl p-4 text-left shadow-[0_8px_20px_-14px_rgb(63_54_43/0.5)] transition duration-200 enabled:hover:-translate-y-0.5 enabled:hover:shadow-[0_14px_26px_-14px_rgb(63_54_43/0.5)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50 disabled:cursor-not-allowed disabled:opacity-50 sm:p-5 ${look.back} ${look.ink}`}
    >
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-full ${PAPER}`}
        style={{ color: look.deep }}
      >
        <Icon className="h-[18px] w-[18px]" aria-hidden />
      </span>
      <span className="mt-auto font-playfair text-[1.45rem] leading-[1.1] tracking-[-0.01em] sm:text-[1.7rem]">
        {words.name}
      </span>
      <span className="mt-1.5 text-[13px] leading-snug">{words.text}</span>
      <span
        className={`mt-3 inline-flex self-start rounded-full px-2.5 py-1 font-poppins text-xs font-semibold ${PAPER}`}
      >
        {forTwo ? t.forTwo : t.cardCount(50)}
      </span>
    </button>
  );
}
