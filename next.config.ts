import type { NextConfig } from 'next';
import { PRIVATE_PATHS } from './src/lib/privatePaths';
import { TAGLISH_TWINS } from './src/lib/taglishTwins';

// The short addresses for the FlipTalk cards. The first is SHORT_HOST in
// src/lib/fliptalk/deal.ts; the second is from when the game was called
// Kwentuhan, kept so links already shared still open the cards.
const FLIPTALK_HOSTS = [
  'fliptalk.hopebegins.today',
  'kwentuhan.hopebegins.today',
];

// The short address for the devotionals.
const DEVOTIONS_HOST = 'devotions.hopebegins.today';

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  async headers() {
    // Keeps private pages out of search results even when linked elsewhere.
    return PRIVATE_PATHS.map((path) => ({
      source: `${path}/:rest*`,
      headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
    }));
  },
  async redirects() {
    // One address for Google: www.hopebegins.today goes to hopebegins.today.
    return [
      // Our Story became Our approach.
      {
        source: '/our-story',
        destination: '/our-approach',
        permanent: true,
      },
      // Links that asked for Taglish with ?lang=tl, such as saved calendar
      // reminders, go to the Taglish address; the rest of the query stays.
      ...[TAGLISH_TWINS.plan, TAGLISH_TWINS.tools].map((twin) => ({
        source: twin.en,
        has: [{ type: 'query' as const, key: 'lang', value: 'tl' }],
        destination: twin.tl,
        permanent: true,
      })),
      // Hope Unfiltered became the blog, Stories of Hope.
      {
        source: '/hope-unfiltered',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/hope-unfiltered/:path*',
        destination: '/blog/:path*',
        permanent: true,
      },
      {
        source: '/og/hope-unfiltered.jpg',
        destination: '/og/blog.jpg',
        permanent: true,
      },
      {
        source: '/og/hope-unfiltered/:file',
        destination: '/og/blog/:file',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.hopebegins.today' }],
        destination: 'https://hopebegins.today/:path*',
        permanent: true,
      },
      // FlipTalk was called Kwentuhan; its old page keeps working.
      {
        source: '/kwentuhan',
        destination: '/fliptalk',
        permanent: true,
      },
      {
        source: '/:lang(fr|de|es|ko)/kwentuhan',
        destination: '/:lang/fliptalk',
        permanent: true,
      },
      // fliptalk.hopebegins.today is the short address for the FlipTalk
      // cards. It opens the cards on the main site, so search engines and
      // saved settings keep one address, in the language asked for
      // (fliptalk.hopebegins.today/fr). A shared deck's ?deck= stays on.
      // Not permanent, so browsers don't hold on to it if this changes.
      ...FLIPTALK_HOSTS.flatMap((host) => [
        {
          source: '/',
          has: [{ type: 'host' as const, value: host }],
          destination: 'https://hopebegins.today/fliptalk',
          permanent: false,
        },
        {
          source: '/:lang(fr|de|es|ko)',
          has: [{ type: 'host' as const, value: host }],
          destination: 'https://hopebegins.today/:lang/fliptalk',
          permanent: false,
        },
        {
          source: '/:path*',
          has: [{ type: 'host' as const, value: host }],
          destination: 'https://hopebegins.today/:path*',
          permanent: false,
        },
      ]),
      // devotions.hopebegins.today is the short address for the
      // devotionals: it opens them on the main site, so there is one
      // address for search engines. devotions.hopebegins.today/luke/3 opens
      // Day 3 of Luke, and a full path (/devotions/luke) works too. Not
      // permanent, so browsers don't hold on to it if this changes.
      {
        source: '/',
        has: [{ type: 'host', value: DEVOTIONS_HOST }],
        destination: 'https://hopebegins.today/devotions',
        permanent: false,
      },
      {
        source: '/devotions/:path*',
        has: [{ type: 'host', value: DEVOTIONS_HOST }],
        destination: 'https://hopebegins.today/devotions/:path*',
        permanent: false,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: DEVOTIONS_HOST }],
        destination: 'https://hopebegins.today/devotions/:path*',
        permanent: false,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.pravatar.cc',
      },
    ],
  },
};

export default nextConfig;
