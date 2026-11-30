'use client';

import { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';

const outLinkClass =
  'inline-flex min-h-12 items-center gap-2 rounded-2xl px-5 font-poppins font-bold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50';
const smallLinkClass =
  'inline-flex min-h-11 items-center gap-1.5 font-medium underline underline-offset-4 hover:text-[#5c4f3b]';

// Crossway's markup: paragraphs, section headings, verse numbers, poetry
// lines, and the copyright line at the end.
const textClass = [
  'text-[1.0625rem] leading-[1.8] text-[#3F3628]',
  '[&_p]:mt-4 [&_p:first-child]:mt-0',
  '[&_h2]:hidden',
  '[&_h3]:mt-8 [&_h3]:font-poppins [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-[#6E5F47] [&_h3:first-child]:mt-0',
  '[&_.verse-num]:mr-1 [&_.verse-num]:align-super [&_.verse-num]:font-poppins [&_.verse-num]:text-[0.7rem] [&_.verse-num]:font-semibold [&_.verse-num]:text-[#6E5F47]/80',
  '[&_.chapter-num]:mr-1 [&_.chapter-num]:font-playfair [&_.chapter-num]:text-2xl [&_.chapter-num]:text-[#6E5F47]',
  '[&_.line]:block [&_.line]:pl-6 [&_.indent]:pl-10 [&_.line+br]:hidden',
  '[&_p:has(.copyright)]:mt-8 [&_p:has(.copyright)]:border-t [&_p:has(.copyright)]:border-[#E2DFDA] [&_p:has(.copyright)]:pt-4 [&_p:has(.copyright)]:text-xs [&_p:has(.copyright)]:leading-relaxed [&_p:has(.copyright)]:text-[#6E5F47]/85',
  '[&_a]:underline [&_a]:underline-offset-2',
].join(' ');

/**
 * The day's chapter. With the ESV set up on the server, the text is shown
 * here, with Crossway's notice. Without it, or if the API doesn't answer,
 * buttons open the chapter on the publishers' own free readers, as before.
 */
export function Passage({
  plan,
  day,
  passage,
  minutes,
  esvHref,
  nasbHref,
}: {
  plan: string;
  day: number;
  /** "Luke 15" */
  passage: string;
  minutes: number;
  esvHref: string;
  nasbHref: string;
}) {
  const [html, setHtml] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/devotions/${plan}/${day}`, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { html?: unknown } | null) => {
        if (typeof data?.html === 'string') setHtml(data.html);
      })
      .catch(() => {
        // No text: the reader buttons stay.
      });
    return () => controller.abort();
  }, [plan, day]);

  if (html) {
    return (
      <div className="mt-5">
        <div className="rounded-2xl bg-white p-5 ring-1 ring-[#E2DFDA] md:p-7">
          <p className="mb-5 font-poppins text-sm font-medium text-[#6E5F47]/85">
            {passage} · English Standard Version · about {minutes} minutes
          </p>
          <div
            lang="en"
            className={textClass}
            // Crossway's own markup, cleaned on our server (esv.ts).
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
        <p className="mt-3 text-sm text-[#6E5F47]/85">
          Prefer the NASB?{' '}
          <a
            href={nasbHref}
            target="_blank"
            rel="noopener noreferrer"
            className={smallLinkClass}
          >
            Read {passage} on bible.lockman.org
            <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          </a>
        </p>
      </div>
    );
  }

  return (
    <div className="mt-5 rounded-2xl border border-[#AEC488] bg-[#EFF3E7] p-5">
      <div className="flex flex-wrap gap-3">
        <a
          href={esvHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`${outLinkClass} bg-[#6E5F47] text-white hover:bg-[#5c4f3b]`}
        >
          Read in the ESV
          <ExternalLink className="h-4 w-4" aria-hidden />
          <span className="sr-only">(opens esv.org)</span>
        </a>
        <a
          href={nasbHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`${outLinkClass} border border-[#6E5F47]/30 bg-white text-[#6E5F47] hover:bg-[#F7F9F2]`}
        >
          Read in the NASB
          <ExternalLink className="h-4 w-4" aria-hidden />
          <span className="sr-only">(opens bible.lockman.org)</span>
        </a>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-[#6E5F47]/85">
        About {minutes} minutes. Each opens the publisher’s own free Bible in a
        new tab. Come back here when you finish.
      </p>
    </div>
  );
}
