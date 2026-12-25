'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { CrisisSentence } from '@/components/help/Crisis';
import { analyticsService } from '@/services/analyticsService';
import { focusRing } from '../2027/parts';
import { CrisisFirst } from './CrisisFirst';
import { GoodThing } from './GoodThing';
import { HEAVY, NO_FUTURE } from './heavy';
import { Here } from './Here';
import { KnowMore, type StoryCard } from './KnowMore';
import { chip, SUNRISE } from './look';
import { SmallThings } from './SmallThings';
import { WarRoomBand } from './WarRoomBand';

const CRISIS = 'crisis';

/**
 * "Not ready for 2027? We're here for you." One tap on what feels hardest,
 * and the morning in the photo clears, with a prayer for it and War Room
 * right under. Everything else on the page works without tapping.
 *
 * We count that someone tapped, never what they tapped.
 */
export function Hopeful({
  stories,
}: {
  /** One for each thing in HEAVY, by its id, plus "first" for before a tap. */
  stories: Record<string, StoryCard>;
}) {
  const [picked, setPicked] = useState<string>();
  const topRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const hasTapped = useRef(false);
  const heavy = HEAVY.find((item) => item.id === picked);
  const isCrisis = picked === CRISIS;

  // The answer starts at the photo, for eyes and for screen readers.
  useEffect(() => {
    if (!hasTapped.current) return;
    topRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    headingRef.current?.focus({ preventScroll: true });
  }, [picked]);

  const pick = (id?: string) => {
    if (!hasTapped.current) analyticsService.recordClick('hopeful2027_tapped');
    hasTapped.current = true;
    setPicked(id);
  };

  return (
    <>
      <div
        ref={topRef}
        className="scroll-mt-20 md:grid md:min-h-[38rem] md:grid-cols-2"
      >
        <section
          aria-labelledby="hopeful-title"
          className={`relative overflow-hidden md:h-auto ${picked ? 'h-[15.5rem]' : 'h-[21.5rem]'}`}
        >
          <Image
            src={SUNRISE}
            alt=""
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 768px) 75vw, 150vw"
            className={`object-cover object-[31%_100%] transition-[filter] duration-[1800ms] ease-out motion-reduce:transition-none ${
              picked ? '' : 'brightness-[1.05] contrast-[0.86] saturate-[0.55]'
            }`}
          />
          <div className="relative mx-auto max-w-xl px-6 pt-5 text-[#3a3125] md:pt-14">
            <h1
              id="hopeful-title"
              ref={headingRef}
              tabIndex={-1}
              key={picked ?? 'start'}
              className={`font-poppins font-extrabold tracking-[-0.035em] focus:outline-none ${
                picked ? 'hb-step-in' : ''
              }`}
            >
              {heavy || isCrisis ? (
                <span className="block text-balance text-[1.75rem] leading-[1.1] md:text-4xl">
                  {heavy ? heavy.reply : 'Please talk to someone now.'}
                </span>
              ) : (
                <>
                  <span className="block text-[2.375rem] leading-[1] md:text-6xl">
                    Not ready <br />
                    for 2027?
                  </span>{' '}
                  <span className="mt-2 block text-[1.375rem] font-bold leading-tight tracking-[-0.02em] md:text-3xl">
                    We’re here for you.
                  </span>
                </>
              )}
            </h1>
          </div>
          {heavy && (
            <button
              type="button"
              onClick={() => pick()}
              className={`absolute bottom-4 left-6 min-h-11 rounded-full bg-white px-5 font-poppins text-sm font-bold text-[#4f4433] hover:bg-[#eff3e7] ${focusRing}`}
            >
              Pick something else
            </button>
          )}
        </section>

        {heavy ? (
          <WarRoomBand prayer={heavy.prayer} />
        ) : isCrisis ? (
          <CrisisFirst onBack={() => pick()} />
        ) : (
          <section
            aria-labelledby="hardest"
            className="flex flex-col justify-center bg-[#fcfdfa] px-6 pb-9 pt-6 text-[#4f4433] md:px-12"
          >
            <div className="mx-auto w-full max-w-xl">
              <h2
                id="hardest"
                className="font-poppins text-xl font-extrabold tracking-[-0.02em] md:text-2xl"
              >
                What feels hardest about it?
              </h2>
              <div className="mt-3.5 flex flex-wrap gap-2.5">
                {HEAVY.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => pick(item.id)}
                    className={chip}
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => pick(CRISIS)}
                  className={chip}
                >
                  {NO_FUTURE}
                </button>
              </div>
              <p className="mt-3 text-sm">
                Nobody sees what you tap. It isn’t saved.
              </p>
              <p className="mt-5 border-t border-[#dfe7cf] pt-4 text-sm leading-relaxed">
                <CrisisSentence lang="en" lead />
              </p>
            </div>
          </section>
        )}
      </div>

      {!isCrisis && (
        <>
          {!heavy && <WarRoomBand />}
          <SmallThings key={picked} first={heavy?.tool} />
          <GoodThing />
          <Here />
          <KnowMore story={stories[picked ?? 'first'] ?? stories.first} />
        </>
      )}
    </>
  );
}
