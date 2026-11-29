import { CARDS, ROUNDS, type CardId, type Round } from './cards';
import type { Feeling, Reading } from './words';

/** What someone tapped on a card: a feeling, or 0 when they passed it. */
export type Tap = Feeling | 0;

export interface Recap {
  felt: number;
  passed: number;
  /** The feeling tapped most often (the warmer one on a tie). */
  most?: { feeling: Feeling; times: number };
  /** The warmest card, the deeper one on a tie. */
  best?: { id: CardId; feeling: Feeling };
  /** The heaviest card, only when one felt uneasy or heavy. */
  heaviest?: { id: CardId; feeling: Feeling };
  /** Each round's average, rounded to the nearest face. */
  rounds: Partial<Record<Round, Feeling>>;
  /** How many times each feeling was tapped, for the bar. */
  counts: Record<Feeling, number>;
  reading?: Reading;
}

const mean = (values: number[]) =>
  values.reduce((sum, v) => sum + v, 0) / values.length;

/**
 * The recap at the end of a deck, from the cards in play order and what
 * was tapped on each (null: not reached). Heavy comes first, so someone
 * who struggled always sees the gentle words and the help.
 */
export function recapOf(order: CardId[], taps: (Tap | null)[]): Recap {
  const felt = order
    .map((id, i) => ({ id, feeling: taps[i] }))
    .filter((x): x is { id: CardId; feeling: Feeling } => !!x.feeling);
  const passed = taps.filter((tap) => tap === 0).length;
  const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } as Record<Feeling, number>;
  for (const { feeling } of felt) counts[feeling]++;
  const recap: Recap = { felt: felt.length, passed, rounds: {}, counts };
  if (!felt.length) return recap;

  const feelings = felt.map((x) => x.feeling);
  const mostFeeling = ([5, 4, 3, 2, 1] as Feeling[]).reduce((a, b) =>
    counts[b] > counts[a] ? b : a
  );
  recap.most = { feeling: mostFeeling, times: counts[mostFeeling] };

  const top = Math.max(...feelings) as Feeling;
  recap.best = [...felt].reverse().find((x) => x.feeling === top);
  const low = Math.min(...feelings) as Feeling;
  if (low <= 2) recap.heaviest = felt.find((x) => x.feeling === low);

  const byRound = (round: Round) =>
    felt.filter((x) => CARDS[x.id].round === round).map((x) => x.feeling);
  for (const round of ROUNDS) {
    const values = byRound(round);
    if (values.length)
      recap.rounds[round] = Math.round(mean(values)) as Feeling;
  }

  const average = mean(feelings);
  const heavyShare = feelings.filter((f) => f <= 2).length / feelings.length;
  const first = byRound(1);
  const third = byRound(3);
  recap.reading =
    average < 2.6 || heavyShare >= 0.4
      ? 'heavy'
      : average >= 3.8
        ? 'bright'
        : first.length >= 3 &&
            third.length >= 3 &&
            mean(third) - mean(first) >= 0.6
          ? 'rising'
          : 'mixed';
  return recap;
}
