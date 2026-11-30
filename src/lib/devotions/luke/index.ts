import type { Devotional } from '../types';
import { DAYS_01_08 } from './days-01-08';
import { DAYS_09_16 } from './days-09-16';
import { DAYS_17_24 } from './days-17-24';

export const LUKE: Devotional = {
  slug: 'luke',
  book: 'Luke',
  esvBook: 'Luke',
  nasbBook: 'luke',
  title: 'Luke, one chapter a day',
  tagline:
    'Walk with Jesus through the Gospel of Luke in 24 days: one chapter, three things to learn, a reflection, questions and a prayer.',
  intro: [
    'Luke wrote his Gospel so that we could be sure about Jesus. He tells us about the poor, the sick, the left out and the lost, and how Jesus came close to every one of them.',
    'Read one chapter a day, in the ESV or the NASB. Then take a few minutes with three things to learn, a reflection, questions to live it out and a prayer. Missed a day? Pick up wherever you are. There is no falling behind.',
  ],
  metaTitle: 'Luke, one chapter a day: a free 24-day devotional',
  metaDescription:
    'A free daily devotional through the Gospel of Luke. Read one chapter in the ESV or NASB, then three key points, a reflection, application questions and a prayer.',
  keywords: [
    'luke devotional',
    'gospel of luke reading plan',
    'one chapter a day bible',
    'daily devotional',
    'bible reading plan',
    'christian devotional',
    'free devotional online',
  ],
  verseCounts: [
    80, 52, 38, 44, 39, 49, 50, 56, 62, 42, 54, 59, 35, 35, 32, 31, 37, 43, 48,
    47, 38, 71, 56, 53,
  ],
  days: [...DAYS_01_08, ...DAYS_09_16, ...DAYS_17_24],
};
