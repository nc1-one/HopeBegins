'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import Link from '@/components/ui/LocalLink';
// clsx alone: these classes never clash, so tailwind-merge (8 KB) stays
// off every page.
import { clsx as cn } from 'clsx';

export type NavSubLink = { href: string; label: string; note: string };

/**
 * A menu item that opens a short list of pages, such as Stories: the blog
 * and the devotions. Opens on a tap or Enter, closes on Escape, a tap
 * outside, or going to another page.
 */
export function NavMenu({
  label,
  links,
  active,
  isHere,
}: {
  label: string;
  links: NavSubLink[];
  /** The reader is on one of these pages, or a story or day inside one. */
  active: boolean;
  isHere: (href: string) => boolean;
}) {
  const pathname = usePathname() ?? '/';
  // Open on the page it was opened on, so going to another page closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const isOpen = openOn === pathname;
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpenOn(null);
      buttonRef.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpenOn(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [isOpen]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        data-active={active || undefined}
        onClick={() => setOpenOn(isOpen ? null : pathname)}
        className="flex min-h-11 items-center gap-1 whitespace-nowrap rounded-md text-sm font-semibold text-zinc-500 transition-colors hover:text-zinc-900 aria-expanded:text-zinc-900 data-active:text-[#6E5F47] data-active:underline data-active:decoration-[#AEC488] data-active:decoration-2 data-active:underline-offset-8 dark:hover:text-zinc-100 font-poppins focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91AFAA]"
      >
        {label}
        <ChevronDown
          aria-hidden
          className={cn(
            'h-4 w-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none',
            isOpen && 'rotate-180'
          )}
        />
      </button>
      <div
        id={menuId}
        hidden={!isOpen}
        className="absolute left-1/2 top-full z-50 mt-2 w-72 -translate-x-1/2 rounded-2xl border border-[#E2DFDA] bg-[#FCFDFA] p-2 shadow-[0_12px_32px_-16px_rgba(110,95,71,0.35)]"
      >
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isHere(link.href) ? 'page' : undefined}
                onClick={() => setOpenOn(null)}
                className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-[#EFF3E7] aria-[current=page]:bg-[#EFF3E7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91AFAA]"
              >
                <span className="block font-poppins text-[15px] font-bold text-[#6E5F47]">
                  {link.label}
                </span>
                <span className="mt-0.5 block text-sm leading-snug text-[#6E5F47]/85">
                  {link.note}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
