'use client';

import { ChevronRight } from 'lucide-react';
import { CallCrisisButton, CrisisSentence } from '@/components/help/Crisis';
import { MessageSomeone } from '@/components/tools/MessageSomeone';
import { messageWords } from '@/components/tools/toolWords';
import { groupClass, rowClass } from '@/components/ui/listStyles';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { focusRing, quietButton, sectionHeading } from '../2027/parts';

/** The site's usual message says "sometime this week". This one can't wait. */
const MESSAGE = {
  ...messageWords.en,
  intro: 'Pick someone who can answer now, and send them this.',
  message: 'Hi, I’m not okay right now. Can you call me or come over?',
};

const NEXT = [
  {
    href: '/safety-plan',
    title: 'Make your safety plan',
    text: 'What to do and who to call when it gets bad again.',
    linkName: 'hopeful2027_safety_plan',
  },
  {
    href: '/prayers',
    title: 'Ask for prayer',
    text: 'A Hope Carrier will pray for you within 24 hours.',
    linkName: 'hopeful2027_prayers',
  },
];

/**
 * After "I can't see myself in it": the crisis line before anything else,
 * then one person to text. The rest of the page waits.
 */
export function CrisisFirst({ onBack }: { onBack: () => void }) {
  return (
    <section
      aria-label="Get help now"
      className="h-full bg-[#fcfdfa] px-6 pb-12 pt-6 text-[#4f4433] md:pt-14"
    >
      <div className="mx-auto max-w-xl">
        <p className="text-pretty text-lg leading-snug">
          If you’re thinking of ending your life, get help now. Stay near
          someone you trust while you do.
        </p>
        <CallCrisisButton
          lang="en"
          className={`mt-5 flex min-h-16 w-full items-center justify-center rounded-xl bg-[#5c4f3b] px-6 font-poppins text-xl font-bold text-white transition-colors hover:bg-[#4f4433] ${focusRing}`}
        />
        <p className="mt-4 leading-relaxed">
          <CrisisSentence lang="en" />
        </p>
        <h2 className={`mt-10 ${sectionHeading}`}>
          Hard to call? Text someone you trust.
        </h2>
        <div className="mt-3">
          <MessageSomeone words={MESSAGE} />
        </div>
        <div className={`mt-10 ${groupClass}`}>
          {NEXT.map((item) => (
            <TrackedLink
              key={item.href}
              href={item.href}
              linkName={item.linkName}
              className={rowClass}
            >
              <span className="flex-1">
                <span className="block font-poppins font-bold">
                  {item.title}
                </span>
                <span className="block text-sm">{item.text}</span>
              </span>
              <ChevronRight className="h-5 w-5 shrink-0" aria-hidden />
            </TrackedLink>
          ))}
        </div>
        <button
          type="button"
          onClick={onBack}
          className={`mt-6 ${quietButton}`}
        >
          Go back to the start
        </button>
      </div>
    </section>
  );
}
