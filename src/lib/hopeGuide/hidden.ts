import { englishPathOf } from '@/lib/intlRoutes';

/**
 * Pages where Hope's button stays out of the way: forms, sign-in, the
 * games and the plan's questions, and /hope-ai, which is the chat itself.
 * By English address, so /fr/prayers counts as /prayers.
 */
const HIDDEN = [
  '/admin',
  '/carrier',
  '/login',
  '/forgot-password',
  '/reset-password',
  '/check-in',
  '/prayers',
  '/daily-hope',
  '/give-hope',
  '/be-carrier',
  '/hope-ai',
  '/action-plan',
  '/get-started',
  '/laro-muna',
  '/fliptalk',
];

export const guideHiddenOn = (pathname: string) => {
  const english = englishPathOf(pathname);
  return HIDDEN.some(
    (path) => english === path || english.startsWith(`${path}/`)
  );
};
