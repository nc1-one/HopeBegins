'use client';

import dynamic from 'next/dynamic';

/*
 * The 404 page's header, footer and message. Every page carries the 404
 * page's code in case a link turns out to be missing; loaded this way,
 * that's a few lines instead of a second copy of the header, the footer
 * and the crisis lines. They still render on the server, so the 404 page
 * looks and works the same.
 */
export const Header = dynamic(() =>
  import('./Header').then((module) => module.Header)
);
export const FooterContent = dynamic(() =>
  import('./FooterContent').then((module) => module.FooterContent)
);
export const NotFoundMessage = dynamic(() =>
  import('./NotFoundMessage').then((module) => module.NotFoundMessage)
);
