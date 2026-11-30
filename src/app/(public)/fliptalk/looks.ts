import {
  BriefcaseBusiness,
  Heart,
  Sparkles,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { DeckId } from '@/lib/fliptalk/cards';

export interface DeckLook {
  /** The card back and the deck tile: a soft linen colour (globals.css). */
  back: string;
  /** Text on the deck's colour. */
  ink: string;
  /** The deck's colour, deeper: small marks, the progress bar. */
  deep: string;
  /** A paler wash of the deck's colour, for notes and the recap. */
  wash: string;
  icon: LucideIcon;
}

/**
 * Each deck is a soft, warm colour from the HopeBegins palette, like
 * cards cut from coloured linen: honey for everyone, blush for couples,
 * sea glass for young professionals, sage for youth. Calm enough to sit
 * with for an hour, still easy to tell apart across a table.
 */
export const DECK_LOOKS: Record<DeckId, DeckLook> = {
  all: {
    back: 'ft-back-all',
    ink: 'text-[#5B3F0B]',
    deep: '#B07A1E',
    wash: 'bg-[#FBF1DC]',
    icon: Users,
  },
  couples: {
    back: 'ft-back-couples',
    ink: 'text-[#6B2E1C]',
    deep: '#B35A3C',
    wash: 'bg-[#FCEDE6]',
    icon: Heart,
  },
  singles: {
    back: 'ft-back-singles',
    ink: 'text-[#234541]',
    deep: '#4A7A73',
    wash: 'bg-[#E9F1EF]',
    icon: BriefcaseBusiness,
  },
  youth: {
    back: 'ft-back-youth',
    ink: 'text-[#34451F]',
    deep: '#67823F',
    wash: 'bg-[#EFF3E7]',
    icon: Sparkles,
  },
};

/** Warm dark brown for words on the card's paper side. */
export const PAPER_INK = 'text-[#3F362B]';
/** The paper the questions are printed on. */
export const PAPER = 'bg-[#FFFDF8]';
/** A thin warm line around paper cards and panels. */
export const PAPER_RING = 'ring-1 ring-[#EDE5D6]';
