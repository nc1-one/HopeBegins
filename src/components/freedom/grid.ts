/**
 * Where each of the five paths sits in a six-column grid: three across,
 * then two wider ones, so no row is left with a gap. Two across on a
 * tablet, with the last one full width.
 */
export const freedomCellClass = (index: number) =>
  index < 3
    ? 'lg:col-span-2'
    : index === 4
      ? 'sm:col-span-2 lg:col-span-3'
      : 'lg:col-span-3';
