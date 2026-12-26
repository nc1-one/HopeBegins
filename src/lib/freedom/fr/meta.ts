import type { FreedomMeta } from '../meta';
import type { FreedomSlug } from '../types';

/** The names, promises and search lines of the five programmes, in French. */
export const META_FR: Record<FreedomSlug, FreedomMeta> = {
  anxiety: {
    name: 'Se libérer de l’anxiété',
    short: 'Anxiété',
    promise:
      'Que faire quand ta poitrine se serre, et comment reprendre ce que l’anxiété t’a fait éviter.',
  },
  overthinking: {
    name: 'Se libérer des ruminations',
    short: 'Ruminations',
    promise:
      'Repère les pensées qui tournent en boucle à 2 h du matin, et sors-en plus vite.',
  },
  'guilt-and-shame': {
    name: 'Se libérer de la culpabilité et de la honte',
    short: 'Culpabilité et honte',
    promise: 'Répare ce qui peut l’être, et arrête de te condamner toi-même.',
  },
  unforgiveness: {
    name: 'Se libérer de la rancune',
    short: 'Rancune',
    promise:
      'Pose une vieille blessure pour ta propre paix, à ton rythme, en gardant tes limites.',
  },
  porn: {
    name: 'Se libérer du porno',
    short: 'Porno',
    promise:
      'Desserre une habitude que tu veux quitter. Un écart ne te renvoie jamais au jour 1.',
  },
};
