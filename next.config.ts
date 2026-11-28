import type { NextConfig } from 'next';
import { PRIVATE_PATHS } from './src/lib/privatePaths';
import { TAGLISH_TWINS } from './src/lib/taglishTwins';

// The same address as SHORT_HOST in src/lib/kwentuhanDeck.ts.
const KWENTUHAN_HOST = 'kwentuhan.hopebegins.today';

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
      // kwentuhan.hopebegins.today is the short address for the Kwentuhan
      // cards. It opens the cards on the main site, so search engines and
      // saved settings keep one address, in the language asked for
      // (kwentuhan.hopebegins.today/fr). A shared deck's ?deck= stays on.
      // Not permanent, so browsers don't hold on to it if this changes.
      {
        source: '/',
        has: [{ type: 'host', value: KWENTUHAN_HOST }],
        destination: 'https://hopebegins.today/kwentuhan',
        permanent: false,
      },
      {
        source: '/:lang(fr|de|es|ko)',
        has: [{ type: 'host', value: KWENTUHAN_HOST }],
        destination: 'https://hopebegins.today/:lang/kwentuhan',
        permanent: false,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: KWENTUHAN_HOST }],
        destination: 'https://hopebegins.today/:path*',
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
