import { getStory, storyPath } from '@/lib/blog';
import { pageMetadata } from '@/lib/pageMetadata';
import { HEAVY } from './heavy';
import { Hopeful } from './Hopeful';
import type { StoryCard } from './KnowMore';

/*
 * Where the "Not ready for 2027?" ads land, for people a new year feels
 * heavy to. Prayer War Room is the main thing it leads to; the tools, a
 * person to talk to, the check-in and the stories are all here too, and the
 * crisis line is on the first screen. No giving on this page. English only,
 * like the ads. Out of search results and the sitemap, like /2027.
 */

export const metadata = {
  ...pageMetadata(
    '/hopeful2027',
    'Not ready for 2027? We’re here for you.',
    'Tap what feels hardest about it and get a short prayer, one small thing to do now, and real people to talk to. Free.',
    {
      image: {
        url: '/og/hopeful-2027.jpg',
        alt: 'Not ready for 2027? We’re here for you. A man poling a boat across a lake at sunrise',
      },
    }
  ),
  robots: { index: false },
};

/** The build stops here if a story is renamed or taken down. */
function storyCard(slug: string): StoryCard {
  const story = getStory(slug);
  if (!story) throw new Error(`/hopeful2027 links to a missing story: ${slug}`);
  return {
    href: storyPath(story),
    title: story.title,
    photo: story.photo.src,
  };
}

export default function HopefulPage() {
  const stories = {
    first: storyCard('how-to-get-back-up-again'),
    ...Object.fromEntries(
      HEAVY.map((item) => [item.id, storyCard(item.story)])
    ),
  };
  return (
    <div lang="en">
      <Hopeful stories={stories} />
    </div>
  );
}
