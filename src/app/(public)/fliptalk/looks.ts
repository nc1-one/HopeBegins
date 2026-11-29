import {
  BriefcaseBusiness,
  Heart,
  Sparkles,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { DeckId } from '@/lib/fliptalk/cards';

export interface DeckLook {
  /** The card back: the deck's colour and pattern (globals.css). */
  back: string;
  /** Text on the deck's colour. */
  ink: string;
  /** A light wash of the deck's colour, for chips and the recap. */
  wash: string;
  /** The deck's colour as a solid, for small marks on paper. */
  solid: string;
  icon: LucideIcon;
}

/**
 * Each deck has one loud colour and its own pattern, so a deck is known
 * across the room: mango dots for everyone, rose scallops for couples,
 * cobalt stripes for young professionals, lime checks for youth. The rest
 * of the page stays quiet around them.
 */
export const DECK_LOOKS: Record<DeckId, DeckLook> = {
  all: {
    back: 'ft-back-all',
    ink: 'text-[#2B1D00]',
    wash: 'bg-[#FFF1CC]',
    solid: '#F6B21B',
    icon: Users,
  },
  couples: {
    back: 'ft-back-couples',
    ink: 'text-white',
    wash: 'bg-[#FFE3E8]',
    solid: '#DB3B57',
    icon: Heart,
  },
  singles: {
    back: 'ft-back-singles',
    ink: 'text-white',
    wash: 'bg-[#E3E9FF]',
    solid: '#2F5BEA',
    icon: BriefcaseBusiness,
  },
  youth: {
    back: 'ft-back-youth',
    ink: 'text-[#1C2600]',
    wash: 'bg-[#EEF9CC]',
    solid: '#B5E61D',
    icon: Sparkles,
  },
};

/** Dark text for the card's paper side. */
export const PAPER_INK = 'text-[#241C2B]';
