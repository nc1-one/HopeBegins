import type { FreedomMeta } from '../meta';
import type { FreedomSlug } from '../types';

/** The names, promises and search lines of the five programmes, in German. */
export const META_DE: Record<FreedomSlug, FreedomMeta> = {
  anxiety: {
    name: 'Frei von Angst',
    short: 'Angst',
    promise:
      'Was hilft, wenn die Brust eng wird, und wie du zurückholst, was du wegen der Angst gemieden hast.',
  },
  overthinking: {
    name: 'Frei vom Grübeln',
    short: 'Grübeln',
    promise:
      'Erkenne die Gedankenschleifen, die nachts um zwei laufen, und komm schneller wieder raus.',
  },
  'guilt-and-shame': {
    name: 'Frei von Schuld und Scham',
    short: 'Schuld und Scham',
    promise:
      'Mach wieder gut, was du kannst, und hör auf, dich selbst zu verurteilen.',
  },
  unforgiveness: {
    name: 'Frei von Groll',
    short: 'Groll',
    promise:
      'Leg eine alte Verletzung ab, für deinen eigenen Frieden, in deinem Tempo und mit klaren Grenzen.',
  },
  porn: {
    name: 'Frei von Pornos',
    short: 'Pornos',
    promise:
      'Lockere eine Gewohnheit, die du loswerden willst. Ein Ausrutscher wirft dich nie auf Tag 1 zurück.',
  },
};
