'use client';

import dynamic from 'next/dynamic';

/*
 * The home page's start menu for the /fr, /de, /es and /ko home pages,
 * which share a route with the feeling pages. Loaded this way, the feeling
 * pages don't download the home page's code. It still renders on the server.
 */
export const LookingForHope = dynamic(() =>
  import('./LookingForHope').then((module) => module.LookingForHope)
);
