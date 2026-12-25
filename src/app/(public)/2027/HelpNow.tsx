'use client';

import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { ToolExercise } from '@/components/tools/ToolExercise';
import { UrgeWave } from '@/components/tools/UrgeWave';
import { useMarkExercise } from '@/lib/exerciseActivity';
import { HELP, type HelpKind, type Leaving } from './leaving';
import { focusRing, sectionHeading } from './parts';

/** One guided tool for each thing they crossed out, opened right here. */
export function HelpNow({ leaving }: { leaving: Leaving[] }) {
  const [open, setOpen] = useState<HelpKind>();
  const kinds = [...new Set(leaving.map((item) => item.help))];

  return (
    <div className="mt-10">
      <h2 className={sectionHeading}>When it tries to come back</h2>
      <p className="mt-1">
        {kinds.length > 1
          ? 'Try one now. Each takes a few minutes, right here.'
          : 'Try this now. It takes a few minutes, right here.'}
      </p>
      <ul className="mt-3 divide-y divide-[#dfe7cf] overflow-hidden rounded-xl bg-white">
        {kinds.map((kind) => {
          const isOpen = open === kind;
          const close = () => setOpen(undefined);
          return (
            <li key={kind}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? undefined : kind)}
                className={`flex min-h-16 w-full items-center gap-4 px-5 py-4 text-left text-[#4f4433] ${focusRing}`}
              >
                <span className="flex-1">
                  <span className="block font-poppins font-bold">
                    {HELP[kind].title}
                  </span>
                  <span className="block text-sm">{HELP[kind].text}</span>
                </span>
                <ChevronRight
                  className={`h-5 w-5 shrink-0 transition-transform ${isOpen ? 'rotate-90' : ''}`}
                  aria-hidden
                />
              </button>
              {isOpen && (
                <div className="px-3 pb-4">
                  {kind === 'wave' ? (
                    <Wave onClose={close} />
                  ) : (
                    <ToolExercise
                      kind={kind}
                      lang="en"
                      source="2027"
                      onClose={close}
                    />
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Wave({ onClose }: { onClose: () => void }) {
  useMarkExercise();
  return <UrgeWave lang="en" source="2027" onClose={onClose} />;
}
