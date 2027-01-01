import type { NextConfig } from 'next';
import { HIDDEN_FROM_GOOGLE, LANG_INFO } from './src/lib/i18n';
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
    return [
      // Basic protection on every page. HTTPS is remembered for 6 months on
      // hopebegins.today only (not its subdomains). Pages may be framed only
      // by the site itself. Camera and location are never used.
      {
        source: '/:path*',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=15552000',
          },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          {
            key: 'Content-Security-Policy',
            value: "frame-ancestors 'self'",
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), geolocation=()',
          },
        ],
      },
      // The Korean fonts never change, so phones keep them for a year.
      {
        source: '/fonts/ko/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      // The language of the /fr, /de, /es and /ko pages, for search engines
      // and AI crawlers that don't run the script that sets <html lang>.
      ...(['fr', 'de', 'es', 'ko'] as const).flatMap((lang) =>
        [`/${lang}`, `/${lang}/:path*`].map((source) => ({
          source,
          headers: [
            { key: 'Content-Language', value: LANG_INFO[lang].htmlLang },
          ],
        }))
      ),
      // Languages waiting for a native speaker's check stay out of Google
      // only; visitors and other search engines still get them.
      ...HIDDEN_FROM_GOOGLE.flatMap((lang) =>
        [`/${lang}`, `/${lang}/:path*`].map((source) => ({
          source,
          headers: [{ key: 'X-Robots-Tag', value: 'googlebot: noindex' }],
        }))
      ),
      // Keeps private pages out of search results even when linked elsewhere.
      ...PRIVATE_PATHS.map((path) => ({
        source: `${path}/:rest*`,
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      })),
    ];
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
      // The short addresses people type or hear: hopebegins.today/give.
      // Not permanent, so browsers don't hold on to it if this changes.
      ...['/give', '/donate'].map((source) => ({
        source,
        destination: '/give-hope',
        permanent: false,
      })),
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
      // Addresses Search Console reported as 404 (last crawled 25 to 29
      // November 2026): three linked from the HopeBegins Instagram profile
      // and one from the first site. They go to Stories.
      ...[
        '/finding-light',
        '/the-silence-after-goodbye',
        '/when-one-verse',
        '/hope-unfolded',
      ].map((source) => ({ source, destination: '/blog', permanent: true })),
      // "Stories like this" once added the language twice
      // (/ko/ko/blog/...), and Google found those links.
      {
        source: '/:lang(fr|de|es|ko)/(fr|de|es|ko)/:path*',
        destination: '/:lang/:path*',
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
