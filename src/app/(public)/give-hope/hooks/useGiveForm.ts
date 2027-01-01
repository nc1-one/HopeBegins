'use client';

import { useEffect, useState } from 'react';
import {
  FIRST_AMOUNT,
  isGiftAmount,
  QR_SECONDS,
  readPesos,
  type GiftWay,
} from '@/lib/giving';
import type { Lang } from '@/lib/i18n';
import { analyticsService } from '@/services/analyticsService';
import { givingService, type OpenCode } from '@/services/givingService';

/** The gift form's amount, the ways open now and the gift being started. */
export function useGiveForm(lang: Lang) {
  // undefined while asking, null when the answer didn't come.
  const [ways, setWays] = useState<GiftWay[] | null>();
  const [tries, setTries] = useState(0);
  const [picked, setPicked] = useState<number | null>(FIRST_AMOUNT);
  const [typed, setTyped] = useState('');
  const [problem, setProblem] = useState<'amount' | 'start' | null>(null);
  const [starting, setStarting] = useState<GiftWay | null>(null);
  const [code, setCode] = useState<OpenCode | null>(null);

  useEffect(() => {
    let over = false;
    givingService
      .openWays()
      .then((open) => {
        if (over) return;
        setWays(open);
        // A code left open before this page was reloaded.
        setCode(givingService.openCode());
        // The closed form is shorter, so "Give your time" below it moves.
        if (!open.length && window.location.hash === '#time') {
          requestAnimationFrame(() =>
            document.getElementById('time')?.scrollIntoView()
          );
        }
      })
      .catch(() => !over && setWays(null));
    return () => {
      over = true;
    };
  }, [tries]);

  // Once the wallet or card page is on its way, the buttons work again when
  // the giver is back here, or when the next page hasn't come.
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    if (!leaving) return;
    const back = () => {
      if (document.hidden) return;
      setLeaving(false);
      setStarting(null);
    };
    const timer = setTimeout(back, 12_000);
    window.addEventListener('pageshow', back);
    document.addEventListener('visibilitychange', back);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('pageshow', back);
      document.removeEventListener('visibilitychange', back);
    };
  }, [leaving]);

  const amount = picked ?? readPesos(typed);
  const good = isGiftAmount(amount);

  const give = async (way: GiftWay) => {
    if (starting) return;
    if (!good) {
      setProblem('amount');
      document.getElementById('gift-amount')?.focus();
      return;
    }
    setProblem(null);
    setStarting(way);
    // Which way, never how much.
    analyticsService.recordClick(`give_way_${way}`);
    try {
      const gift = await givingService.start(amount, way, lang);
      if ('url' in gift) {
        // The button keeps waiting until the next page is there.
        setLeaving(true);
        window.location.assign(gift.url);
        return;
      }
      setCode({ ...gift, amount, seconds: QR_SECONDS });
    } catch {
      setProblem('start');
    }
    setStarting(null);
  };

  return {
    ways,
    askAgain: () => {
      setWays(undefined);
      setTries((count) => count + 1);
    },
    picked,
    typed,
    pick: (pesos: number) => {
      setPicked(pesos);
      setTyped('');
      setProblem(null);
    },
    type: (text: string) => {
      setPicked(null);
      setTyped(text);
      setProblem(null);
    },
    /** The amount to show on the buttons; null while it isn't one yet. */
    amount: good ? amount : null,
    problem,
    starting,
    give,
    code,
    closeCode: () => {
      givingService.closeCode();
      setCode(null);
      // The button that was pressed is gone with the code.
      requestAnimationFrame(() =>
        document.getElementById('gift-title')?.focus()
      );
    },
  };
}
