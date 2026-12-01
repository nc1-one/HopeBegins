import type { Lang } from '@/lib/i18n';
import { de } from './de';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { ko } from './ko';
import { tl } from './tl';
import type { GuideCopy, Said } from './types';

export type { GuideCopy, Said };

export const GUIDE_COPY: Record<Lang, GuideCopy> = { en, tl, fr, de, es, ko };

/** A place's lines before and after what Hope shows there. */
export const splitSaid = (said: Said) =>
  Array.isArray(said) ? { say: said, then: [] } : said;
