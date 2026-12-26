import { ExternalLink } from 'lucide-react';
import type { ReaderCopy } from '@/lib/devotions/copy';

/**
 * The day's chapter in French, German, Spanish and Korean: a button to the
 * Bible's own reader, in a new tab (lib/devotions/reader.ts).
 */
export function ReaderLink({
  copy,
  reading,
  minutes,
  href,
}: {
  copy: ReaderCopy;
  /** "Luc 1" */
  reading: string;
  minutes: number;
  href: string;
}) {
  return (
    <div className="mt-5 rounded-2xl bg-white p-5 ring-1 ring-[#E2DFDA]">
      <p className="font-poppins text-sm font-medium text-[#6E5F47]/85">
        {reading} · {copy.version} · {copy.minutes(minutes)}
      </p>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-2xl bg-[#6E5F47] px-6 font-poppins font-bold text-white transition-colors hover:bg-[#5c4f3b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50"
      >
        {copy.open(reading)}
        <ExternalLink className="h-4 w-4" aria-hidden />
      </a>
      <p className="mt-3 text-sm text-[#6E5F47]/85">{copy.newTab}</p>
    </div>
  );
}
