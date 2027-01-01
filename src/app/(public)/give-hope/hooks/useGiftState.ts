'use client';

import { useEffect, useState } from 'react';
import type { GiftState } from '@/lib/giving';
import { givingService } from '@/services/givingService';

/** Failed answers to sit through once the time is up. */
const LAST_TRIES = 5;

/**
 * Asks where a gift stands every few seconds until it is paid or the time
 * is up, and again the moment the giver comes back from their wallet app.
 * It stops on an answer, not on a lost connection.
 */
export function useGiftState(id: string | null, seconds: number) {
  const [answer, setAnswer] = useState<{ id: string; state: GiftState }>();
  const [stopped, setStopped] = useState<string>();

  useEffect(() => {
    if (!id) return;
    let over = false;
    let asking = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const until = Date.now() + seconds * 1000;
    let failed = 0;

    const ask = async () => {
      if (over || asking) return;
      clearTimeout(timer);
      asking = true;
      const state = await givingService.state(id).catch(() => undefined);
      asking = false;
      if (over) return;
      if (state) setAnswer({ id, state });
      if (state === 'paid') return;
      const late = Date.now() > until;
      if (late && !state) failed += 1;
      if (late && (state || failed >= LAST_TRIES)) setStopped(id);
      else timer = setTimeout(ask, 3000);
    };
    const back = () => {
      if (!document.hidden) void ask();
    };
    void ask();
    document.addEventListener('visibilitychange', back);
    return () => {
      over = true;
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', back);
    };
  }, [id, seconds]);

  return {
    state: answer && answer.id === id ? answer.state : undefined,
    /** Still asking; false once the time is up. */
    asking: id !== null && stopped !== id,
  };
}
