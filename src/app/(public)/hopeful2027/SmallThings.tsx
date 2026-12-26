'use client';

import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { ToolExercise } from '@/components/tools/ToolExercise';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { focusRing, quietButton, sectionHeading } from '../2027/parts';
import { FIRST_TOOLS, TOOLS, type Tool } from './heavy';

/** Free tools that open right here. The one that fits their tap comes first. */
export function SmallThings({ first }: { first?: Tool }) {
  const [open, setOpen] = useState<Tool>();
  const tools = first
    ? [first, ...FIRST_TOOLS.filter((tool) => tool !== first)].slice(0, 4)
    : FIRST_TOOLS;

  return (
    <section className="bg-[#eff3e7] px-6 py-12 text-[#4f4433]">
      <div className="mx-auto max-w-xl">
        <h2 className={sectionHeading}>Try one small thing now</h2>
        <p className="mt-1">Each takes a few minutes, right here.</p>
        <ul className="mt-4 divide-y divide-[#dfe7cf] overflow-hidden rounded-xl bg-white">
          {tools.map((tool) => {
            const isOpen = open === tool;
            return (
              <li key={tool}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? undefined : tool)}
                  className={`flex min-h-16 w-full items-center gap-4 px-5 py-4 text-left focus-visible:ring-inset ${focusRing}`}
                >
                  <span className="flex-1">
                    <span className="block font-poppins font-bold">
                      {TOOLS[tool].title}
                    </span>
                    <span className="block text-sm">{TOOLS[tool].text}</span>
                  </span>
                  <ChevronRight
                    className={`h-5 w-5 shrink-0 transition-transform ${isOpen ? 'rotate-90' : ''}`}
                    aria-hidden
                  />
                </button>
                {isOpen && (
                  <div className="px-3 pb-4">
                    <ToolExercise
                      kind={tool}
                      lang="en"
                      source="hopeful2027"
                      onClose={() => setOpen(undefined)}
                    />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        <TrackedLink
          href="/tools"
          linkName="hopeful2027_tools"
          className={`mt-3 inline-flex items-center ${quietButton}`}
        >
          See all the free tools
        </TrackedLink>
      </div>
    </section>
  );
}
