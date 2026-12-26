'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Check, Copy } from 'lucide-react';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { WAR_ROOM_URL } from '@/lib/planBasics';
import { analyticsService } from '@/services/analyticsService';

/**
 * Opens War Room's sign-up in the browser (web=1), as its app can't be
 * installed from inside Facebook or Instagram. After sign-up, `next` opens
 * a new prayer.
 */
const SIGN_UP = `${WAR_ROOM_URL}/auth?mode=signup&web=1&next=${encodeURIComponent('/battles?new=1&kind=burden')}`;

const ring =
  'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white';

/**
 * Prayer War Room, the main thing this page leads to. Before they tap, it
 * says what the app is; after, it opens with a prayer about what they
 * tapped and sits right under the photo.
 */
export function WarRoomBand({ prayer }: { prayer?: string }) {
  const [copied, setCopied] = useState<string>();
  const [isBlocked, setIsBlocked] = useState(false);

  const copy = async () => {
    if (!prayer) return;
    try {
      await navigator.clipboard.writeText(prayer);
      setIsBlocked(false);
      setCopied(prayer);
      analyticsService.recordClick('hopeful2027_copied');
    } catch {
      setIsBlocked(true);
    }
  };
  const isCopied = copied !== undefined && copied === prayer;

  return (
    <section
      aria-labelledby="war-room"
      className="h-full overflow-hidden bg-[#5c4f3b] px-6 pt-6 text-white md:pt-14"
    >
      <div className="mx-auto max-w-xl">
        {prayer ? (
          <>
            <h2 id="war-room" className="font-poppins font-bold text-[#dfe7cf]">
              Pray this now
            </h2>
            <p className="mt-2 text-pretty font-poppins text-[1.375rem] font-semibold leading-[1.4] tracking-[-0.01em] md:text-2xl md:leading-[1.4]">
              {prayer}
            </p>
          </>
        ) : (
          <>
            <h2
              id="war-room"
              className="text-balance font-poppins text-[1.75rem] font-extrabold leading-[1.1] tracking-[-0.03em] md:text-4xl"
            >
              Pray about 2027 in War Room
            </h2>
            <p className="mt-3 text-pretty text-lg leading-snug">
              Prayer War Room is our free prayer app. Write down what you’re
              asking God for, pray through it all year, and look back in
              December to see what happened.
            </p>
          </>
        )}
        <TrackedLink
          href={SIGN_UP}
          linkName="war_room"
          onClick={() => analyticsService.recordClick('war_room_hopeful2027')}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-5 flex min-h-16 items-center justify-center gap-3 rounded-xl bg-[#aec488] px-5 font-poppins text-lg font-bold text-[#3f3629] transition-colors hover:bg-[#c3d4a4] ${ring}`}
        >
          <Image
            src="/assets/images/war-room-icon.png"
            alt=""
            width={36}
            height={36}
            className="rounded-lg"
          />
          Open Prayer War Room
          <span className="sr-only">(opens in a new tab)</span>
        </TrackedLink>
        {prayer ? (
          <>
            <p className="mt-4 text-pretty leading-snug">
              Add this prayer in our free prayer app, pray through it all year,
              and look back in December to see what happened. You’ll make a free
              account so it’s saved.
            </p>
            <button
              type="button"
              onClick={copy}
              className={`-ml-3 mt-2 inline-flex min-h-11 items-center gap-2 rounded-xl px-3 font-semibold underline underline-offset-4 hover:bg-white/10 ${ring}`}
            >
              {isCopied ? (
                <Check className="h-4 w-4" aria-hidden />
              ) : (
                <Copy className="h-4 w-4" aria-hidden />
              )}
              {isCopied ? 'Copied' : 'Copy the prayer'}
            </button>
            <p role="status" className="text-sm">
              {isBlocked && 'Press and hold the prayer to copy it.'}
            </p>
          </>
        ) : (
          <p className="mt-3 text-center text-sm text-[#eff3e7]">
            You’ll make a free account so it’s all saved.
          </p>
        )}
        <Image
          src="/assets/images/war-room/prayers.jpg"
          alt="Prayer War Room on a phone: a list of prayers, such as a board exam next month and healing for a knee"
          width={780}
          height={1016}
          sizes="320px"
          className="mx-auto mt-7 h-60 w-[17rem] rounded-t-[1.75rem] border-x-[6px] border-t-[6px] border-[#3f3629] object-cover object-top md:h-72 md:w-80"
        />
      </div>
    </section>
  );
}
