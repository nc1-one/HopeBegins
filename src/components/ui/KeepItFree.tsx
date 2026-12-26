import { ArrowRight } from 'lucide-react';
import { TrackedLink } from '@/components/ui/TrackedLink';

/**
 * One quiet line, set apart by a hairline: why HopeBegins is free, and a
 * link to keep it that way. The copy and the rules for where it shows are
 * in lib/keepItFree.ts.
 */
export function KeepItFree({
  lead,
  cta,
  href,
  linkName,
  className = '',
}: {
  lead: string;
  cta: string;
  href: string;
  /** Counted anonymously, like every other link. */
  linkName: string;
  className?: string;
}) {
  return (
    <aside
      aria-label={cta}
      className={`flex flex-col gap-1 border-t border-[#E2DFDA] pt-6 text-[#6E5F47] sm:flex-row sm:items-center sm:justify-between sm:gap-8 ${className}`}
    >
      <p className="max-w-[56ch] text-sm leading-relaxed">{lead}</p>
      <TrackedLink
        href={href}
        linkName={linkName}
        className="inline-flex min-h-11 shrink-0 items-center gap-1.5 self-start font-poppins text-sm font-semibold underline underline-offset-4 hover:text-[#5c4f3b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91AFAA] sm:self-auto"
      >
        {cta}
        <ArrowRight aria-hidden className="h-4 w-4" />
      </TrackedLink>
    </aside>
  );
}
