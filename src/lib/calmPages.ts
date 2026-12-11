import { feelingSlugs } from './feelingPages';
import { guideSlugs } from './guidePages';
import { englishPathOf } from './intlRoutes';

/**
 * Pages for people who are struggling right now: the door and menu, the
 * daily check-in, the feeling pages and guides, the plan, the safety plan,
 * the journey, prayer, Hope AI, the tools, the games and the devotionals. Also the pages where someone is giving, signing up or signing in.
 * They stay free of pop-ups so nothing covers the help or the form. Hope's
 * chat button has its own list (src/lib/hopeGuide/flow.ts): it shows on
 * these pages too, except forms, games and while a tool is running.
 */
const CALM_PAGES = new Set([
  '/',
  '/check-in',
  '/action-plan',
  '/tools',
  '/laro-muna',
  '/fliptalk',
  '/get-started',
  '/prayers',
  '/hope-ai',
  '/daily-hope',
  '/give-hope',
  '/give-hope/success',
  '/help',
  '/safety-plan',
  '/be-carrier',
  '/login/carrier',
  '/forgot-password',
  '/reset-password',
  ...feelingSlugs,
  ...guideSlugs,
]);

export const isCalmPage = (pathname: string | null) => {
  if (pathname === null) return false;
  // The same page in any language: /fr/tools and /mga-tool-para-kumalma
  // are /tools.
  const english = englishPathOf(pathname);
  // The devotionals and every day of them: time to read and pray.
  return CALM_PAGES.has(english) || english.startsWith('/devotions');
};
