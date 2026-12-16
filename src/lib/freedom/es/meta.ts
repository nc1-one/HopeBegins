import type { FreedomMeta } from '../meta';
import type { FreedomSlug } from '../types';

/** The names, promises and search lines of the five programmes, in Spanish. */
export const META_ES: Record<FreedomSlug, FreedomMeta> = {
  anxiety: {
    name: 'Libre de la ansiedad',
    short: 'Ansiedad',
    promise:
      'Qué hacer cuando se te aprieta el pecho, y cómo volver a lo que la ansiedad te hizo evitar.',
  },
  overthinking: {
    name: 'Libre de pensar de más',
    short: 'Pensar de más',
    promise:
      'Reconoce los pensamientos que dan vueltas a las 2 de la mañana, y sal de ellos más rápido.',
  },
  'guilt-and-shame': {
    name: 'Libre de la culpa y la vergüenza',
    short: 'Culpa y vergüenza',
    promise: 'Repara lo que puedas, y deja de dictar sentencia contra ti.',
  },
  unforgiveness: {
    name: 'Libre del rencor',
    short: 'Rencor',
    promise:
      'Suelta una herida vieja por tu propia paz, a tu ritmo y sin bajar tus límites.',
  },
  porn: {
    name: 'Libre del porno',
    short: 'Porno',
    promise:
      'Afloja un hábito que quieres dejar. Un tropiezo nunca te regresa al día 1.',
  },
};
