import { hreflang } from '@/lib/hreflang';
import { PageJsonLd } from '@/components/layout/PageJsonLd';
import { pageMetadata } from '@/lib/pageMetadata';
import { FlipTalk } from './FlipTalk';

const PATH = '/fliptalk';
const TITLE = 'FlipTalk: faith talk cards for groups, couples and youth';
const DESCRIPTION =
  'Free Christian conversation cards in four decks: friends and family, couples, young professionals and youth. Tap how each card felt and see your recap. No sign-up.';

export const metadata = pageMetadata(PATH, TITLE, DESCRIPTION, {
  keywords: [
    'fliptalk',
    'christian conversation cards',
    'faith conversation starters',
    'christian icebreaker questions',
    'small group questions about faith',
    'bible study icebreakers',
    'christian couples questions',
    'youth group questions',
  ],
  languages: hreflang(PATH),
});

export default function FlipTalkPage() {
  return (
    <>
      <PageJsonLd
        path={PATH}
        name={TITLE}
        description={DESCRIPTION}
        lang="en"
        crumb="FlipTalk"
      />
      <FlipTalk />
    </>
  );
}
