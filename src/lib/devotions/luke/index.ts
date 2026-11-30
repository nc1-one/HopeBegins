import type { Devotional } from '../types';
import { DAYS_01_08 } from './days-01-08';
import { DAYS_09_16 } from './days-09-16';
import { DAYS_17_24 } from './days-17-24';
import { DAY_25 } from './day-25';

export const LUKE: Devotional = {
  slug: 'luke',
  book: 'Luke',
  esvBook: 'Luke',
  nasbBook: 'luke',
  title: 'Christmas with Luke',
  tagline:
    'A Christmas devotional: one chapter of Luke a day from December 1 to 24, and on Christmas Day, why we celebrate and who it is all about.',
  intro: [
    'This is a Christmas series for Advent. From December 1 to 24, read one chapter of the Gospel of Luke a day and walk with Jesus from the angel’s first visit to the empty tomb. On December 25, one more reading brings it all together: why we celebrate Christmas, and who it is really about. Not a date on the calendar, but Jesus.',
    'Luke wrote so that we could be sure about Jesus. He tells us about the poor, the sick, the left out and the lost, and how Jesus came close to every one of them.',
    'Each day, read the passage in the ESV or the NASB, then take a few minutes with three things to learn, a reflection, questions to live it out and a prayer. Missed a day? Pick up wherever you are. There is no falling behind.',
  ],
  image: {
    url: '/og/christmas-with-luke.jpg',
    alt: 'Christmas with Luke, December 1 to 25: a free Christmas devotional from HopeBegins',
  },
  published: '2026-11-30',
  metaTitle: 'Christmas with Luke: a free 25-day Christmas devotional',
  metaDescription:
    'A free Advent and Christmas devotional: one chapter of Luke a day from December 1 to 24, then Christmas Day on why and who we celebrate. ESV or NASB, three key points, a reflection, questions and a prayer.',
  keywords: [
    'christmas devotional',
    'advent devotional',
    'luke advent reading plan',
    'luke devotional',
    'one chapter a day bible',
    'daily devotional',
    'free christmas devotional online',
  ],
  verseCounts: [
    80, 52, 38, 44, 39, 49, 50, 56, 62, 42, 54, 59, 35, 35, 32, 31, 37, 43, 48,
    47, 38, 71, 56, 53,
  ],
  month: 'December',
  closing:
    'Merry Christmas! Thank you for walking with Jesus through the whole Gospel of Luke. He is the reason we celebrate, today and every day.',
  days: [...DAYS_01_08, ...DAYS_09_16, ...DAYS_17_24, DAY_25],
};
