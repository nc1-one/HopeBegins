import type { Lang } from '../../i18n';
import type { CardId } from '../cards';
import type { LangPack } from '../words';
import { de } from './de';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { ko } from './ko';
import { tl } from './tl';

/** FlipTalk's words in every language the site speaks. */
export const PACKS: Record<Lang, LangPack> = { en, tl, fr, de, es, ko };

/** A card's words: its solo version when someone plays alone and it has one. */
export function cardText(pack: LangPack, id: CardId, solo: boolean) {
  const alone = (pack.solo as Partial<Record<CardId, string>>)[id];
  return (solo && alone) || pack.cards[id];
}
