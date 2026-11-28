import { hreflang } from '@/lib/hreflang';
import { PageJsonLd } from '@/components/layout/PageJsonLd';
import { pageMetadata } from '@/lib/pageMetadata';
import { Kwentuhan } from './Kwentuhan';

const PATH = '/kwentuhan';
const TITLE = 'Kwentuhan: faith talk cards for friends and family';
const DESCRIPTION =
  'Free Christian conversation cards for friends and family: easy laughs, real talk about faith, and prayer. On one phone or a video call. No sign-up.';

export const metadata = pageMetadata(PATH, TITLE, DESCRIPTION, {
  keywords: [
    'kwentuhan',
    'christian conversation cards',
    'faith conversation starters',
    'christian icebreaker questions',
    'small group questions about faith',
    'bible study icebreakers',
  ],
  languages: hreflang(PATH),
});

export default function KwentuhanPage() {
  return (
    <>
      <PageJsonLd
        path={PATH}
        name={TITLE}
        description={DESCRIPTION}
        lang="en"
        crumb="Kwentuhan"
      />
      <Kwentuhan />
    </>
  );
}
