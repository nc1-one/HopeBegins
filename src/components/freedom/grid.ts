/**
 * Where each of the five paths sits in a six-column grid: three across,
 * then two of the same width, centred. On a tablet, two across with the
 * last one centred at the same width. Same-width cards keep the photos the
 * same size.
 */
export const freedomCellClass = (index: number) =>
  index === 3
    ? 'lg:col-span-2 lg:col-start-2'
    : index === 4
      ? 'sm:col-span-2 sm:w-full sm:max-w-[calc(50%-0.625rem)] sm:justify-self-center lg:col-span-2 lg:max-w-none'
      : 'lg:col-span-2';
