import { hreflang } from '@/lib/hreflang';
import { PageJsonLd } from '@/components/layout/PageJsonLd';
import { pageMetadata } from '@/lib/pageMetadata';
import { FreedomHub } from '@/components/freedom/FreedomCards';
import { FREEDOM_PATH } from '@/lib/freedom';

const TITLE = 'Freedom: 21-day paths from anxiety, shame, porn and more';
const DESCRIPTION =
  'Five free 21-day paths, a few minutes a day: anxiety, overthinking, guilt and shame, unforgiveness and porn. No account, and it stays on your phone.';

export const metadata = pageMetadata(FREEDOM_PATH, TITLE, DESCRIPTION, {
  image: {
    url: '/og/freedom.jpg',
    alt: 'Freedom: 21 days, a few minutes a day',
  },
  keywords: [
    '21 day challenge mental health',
    'how to stop overthinking',
    'how to overcome anxiety',
    'how to stop watching porn',
    'how to forgive someone',
    'how to let go of guilt and shame',
    'CBT self help',
    'free mental health program',
  ],
  languages: hreflang(FREEDOM_PATH),
});

export default function FreedomPage() {
  return (
    <>
      <PageJsonLd
        path={FREEDOM_PATH}
        name={TITLE}
        description={DESCRIPTION}
        lang="en"
        image="/og/freedom.jpg"
        crumb="Freedom"
      />
      <FreedomHub />
    </>
  );
}
