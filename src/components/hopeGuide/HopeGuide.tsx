'use client';

import dynamic from 'next/dynamic';
import { Suspense, useId, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircleHeart } from 'lucide-react';
import { useExerciseRunning } from '@/lib/exerciseActivity';
import { guideCopy } from '@/lib/hopeGuide/copy';
import { guideHiddenOn } from '@/lib/hopeGuide/hidden';
import { LAUNCHER } from '@/lib/hopeGuide/launcher';
import type { Lang } from '@/lib/i18n';
import { usePageLanguage } from '@/lib/pageLanguage';
import { analyticsService } from '@/services/analyticsService';

/*
 * Hope's round button, on every page. The chat itself (HopeChat.tsx, its
 * words in the page's language, the verses and the keyword rules) loads
 * only when someone reaches for the button, so pages stay light for the
 * many who never open it. Once opened, the chat stays mounted for the
 * visit, so the conversation survives closing it and moving between pages.
 */

const HopeChat = dynamic(
  () => import('./HopeChat').then((module) => module.HopeChat),
  { ssr: false, loading: () => <ChatLoading /> }
);

const OPENED_KEY = 'hopebegins.hopeGuideOpened';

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

/** Starts fetching the chat when a finger or pointer comes near the button. */
function preload(lang: Lang) {
  void import('./HopeChat');
  void guideCopy(lang);
}

export function HopeGuide() {
  const pathname = usePathname() ?? '/';
  const lang = usePageLanguage();
  const exerciseRunning = useExerciseRunning();
  const hidden = guideHiddenOn(pathname) || exerciseRunning;

  const [open, setOpen] = useState(false);
  // Set on the first tap; from then on the chat stays loaded.
  const [started, setStarted] = useState(false);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  const openChat = () => {
    countOpen();
    setStarted(true);
    setOpen(true);
  };

  const closeChat = () => {
    setOpen(false);
    requestAnimationFrame(() => launcherRef.current?.focus());
  };

  return (
    <>
      {!open && !hidden && (
        <button
          ref={launcherRef}
          type="button"
          onClick={openChat}
          onPointerEnter={() => preload(lang)}
          onTouchStart={() => preload(lang)}
          onFocus={() => preload(lang)}
          aria-label={LAUNCHER[lang].aria}
          aria-expanded={false}
          aria-controls={panelId}
          className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[60] inline-flex min-h-12 items-center gap-2 rounded-full bg-[#6E5F47] py-2 pr-5 pl-2.5 font-poppins font-bold text-white shadow-[0_8px_24px_rgba(79,68,51,0.28)] transition-colors hover:bg-[#5c4f3b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50 sm:right-6 sm:bottom-6 print:hidden"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DFE7CF] text-[#6E5F47]">
            <MessageCircleHeart size={18} aria-hidden />
          </span>
          {LAUNCHER[lang].label}
        </button>
      )}
      {started && (
        <Suspense fallback={open && !hidden ? <ChatLoading /> : null}>
          <HopeChat
            open={open}
            hidden={hidden}
            panelId={panelId}
            onClose={closeChat}
          />
        </Suspense>
      )}
    </>
  );
}

/** The chat's frame with Hope's typing dots, for the moment it loads. */
function ChatLoading() {
  return (
    <div
      aria-busy="true"
      className="fixed inset-x-0 bottom-0 z-[70] flex h-[88dvh] flex-col rounded-t-3xl border border-[#E2DFDA] bg-[#FCFDFA] p-6 shadow-[0_-12px_40px_rgba(79,68,51,0.18)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:h-[min(700px,calc(100dvh-3rem))] sm:w-[410px] sm:rounded-3xl print:hidden"
    >
      <p className="flex w-fit items-center gap-1 rounded-2xl rounded-tl-md bg-[#EFF3E7] px-4 py-3">
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            aria-hidden
            className="h-1.5 w-1.5 rounded-full bg-[#8A9B6E] motion-safe:animate-pulse"
            style={{ animationDelay: `${dot * 150}ms` }}
          />
        ))}
      </p>
    </div>
  );
}
