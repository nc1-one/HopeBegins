import { hreflang } from '@/lib/hreflang';
import { PageJsonLd } from '@/components/layout/PageJsonLd';
import { pageMetadata } from '@/lib/pageMetadata';
import { OurApproach } from './OurApproach';

const PATH = '/our-approach';

const TITLE = 'Our approach';

// What people search for when they check who is behind a site like this.
const SEARCH_TITLE = 'Who runs HopeBegins and how it helps';

const DESCRIPTION =
  'Run by Genesis and Hope Alegata, RPm, HopeBegins helps from the moment something feels wrong to months later: why we exist, the six steps and every free tool.';

export const metadata = pageMetadata(PATH, SEARCH_TITLE, DESCRIPTION, {
  keywords: [
    'how HopeBegins helps',
    'faith-driven mental health support',
    'Christian mental health support Philippines',
    'free mental health support Philippines',
    'hope stories',
    'e-coaching',
  ],
  languages: hreflang(PATH),
});

export default function Page() {
  return (
    <>
      <PageJsonLd
        path={PATH}
        name={TITLE}
        description={DESCRIPTION}
        lang="en"
        crumb={TITLE}
        about
      />
      <OurApproach lang="en" />
    </>
  );
}
