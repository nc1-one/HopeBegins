'use client';

import { useState } from 'react';
import { BreathingExercise } from '@/components/tools/BreathingExercise';
import { useMarkExercise } from '@/lib/exerciseActivity';

/** The minute the ads promise: one tap, then the one-minute breathing. */
export function QuietMinute() {
  const [isRunning, setIsRunning] = useState(false);
  // Hope's chat button steps aside while they breathe.
  useMarkExercise(isRunning);

  if (isRunning) {
    return (
      <BreathingExercise
        minutes={1}
        source="2027"
        doneNote="Your 2027 prayer list is just below."
        onClose={() => setIsRunning(false)}
      />
    );
  }

  return (
    <>
      <div
        aria-hidden
        className="mx-auto mt-5 flex h-44 w-44 items-center justify-center rounded-full bg-[#EFF3E7]"
      >
        <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#AEC488] bg-white font-poppins text-lg font-bold text-[#6E5F47]">
          Ready?
        </div>
      </div>
      <button
        type="button"
        onClick={() => setIsRunning(true)}
        className="mt-5 min-h-14 w-full rounded-2xl bg-[#6E5F47] px-6 font-poppins text-lg font-bold text-white transition-colors hover:bg-[#5c4f3b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50"
      >
        Start my minute
      </button>
      <p className="mt-2 text-sm text-[#6E5F47]">Free. No sign-up.</p>
    </>
  );
}
