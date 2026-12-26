import { brandName } from '@/lib/brand';
import type { Metadata } from 'next';
import { Poppins, DM_Sans, Playfair_Display } from 'next/font/google';
import './globals.css';
import Providers from '@/components/Providers';
import { HopeGuide } from '@/components/hopeGuide/HopeGuide';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-dm-sans',
});

const SITE_DESCRIPTION =
  'Feeling anxious, low or alone? Free mental health support right now: calming tools, a personal plan, someone to talk to, and the free helplines where you live.';

export const metadata: Metadata = {
  metadataBase: new URL('https://hopebegins.today'),
  // Opens full screen when added to an iPhone home screen.
  appleWebApp: {
    capable: true,
    title: 'HopeBegins',
    statusBarStyle: 'default',
  },
  title: {
    default: brandName(),
    // Short, so each page's own title fits in search results.
    template: '%s | HopeBegins',
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: 'website',
    url: '/',
    siteName: brandName(),
    locale: 'en_US',
    title: brandName(),
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/og/hopebegins.jpg',
        width: 1200,
        height: 630,
        alt: 'Not okay today? HopeBegins',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: brandName(),
    description: SITE_DESCRIPTION,
    images: ['/og/hopebegins.jpg'],
  },
};

import { PopoutWhenNeeded } from '@/components/layout/PopoutWhenNeeded';
import { jsonLdHtml, siteJsonLd } from '@/lib/structuredData';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // English for the site; Taglish pages and parts of a page carry their
    // own lang, since one root layout serves every page. The script below
    // switches it on /fr, /de, /es and /ko pages.
    <html
      lang="en"
      className={`${poppins.variable} ${dmSans.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <body className={dmSans.className} suppressHydrationWarning>
        {/* French, German, Spanish and Korean pages set their language
            before the first paint, for screen readers and Korean type. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              '(function(){var m=location.pathname.match(/^\\/(fr|de|es|ko)(\\/|$)/);if(m)document.documentElement.lang=m[1]==="es"?"es-419":m[1];})();',
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdHtml(siteJsonLd)}
        />
        <Providers>
          {children}
          <PopoutWhenNeeded />
          <HopeGuide />
        </Providers>
      </body>
    </html>
  );
}
