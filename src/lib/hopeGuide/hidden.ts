import { englishPathOf } from '@/lib/intlRoutes';

/**
 * Pages where Hope's button stays out of the way: forms, sign-in, the
 * games, the plan and the safety plan, where people are writing, the New
 * Year ads' pages (/2027 and /hopeful2027), where it would sit on the
 * buttons, and /hope-ai, which is the chat itself.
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
  '/safety-plan',
  '/get-started',
  '/laro-muna',
  '/fliptalk',
  '/2027',
  '/hopeful2027',
];

export const guideHiddenOn = (pathname: string) => {
  const english = englishPathOf(pathname);
  return HIDDEN.some(
    (path) => english === path || english.startsWith(`${path}/`)
  );
};
