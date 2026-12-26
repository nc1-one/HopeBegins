'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { isCalmPage } from '@/lib/calmPages';

const EngagementPopout = dynamic(() => import('./EngagementPopout'));

/**
 * The pop-up never shows on the calm pages (the feeling pages, the tools,
 * the plan and the rest) or in the admin, so its code loads only once
 * someone opens another page. From then on it stays for the visit, as
 * before, and hides itself where it should.
 */
export function PopoutWhenNeeded() {
  const pathname = usePathname();
  const isNeeded =
    !!pathname && !pathname.startsWith('/admin') && !isCalmPage(pathname);
  const [wasNeeded, setWasNeeded] = useState(isNeeded);
  if (isNeeded && !wasNeeded) setWasNeeded(true);
  return wasNeeded ? <EngagementPopout /> : null;
}
