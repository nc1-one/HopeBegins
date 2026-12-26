import { ChevronRight } from 'lucide-react';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { groupClass, rowClass } from '@/components/ui/listStyles';
import { pageMetadata } from '@/lib/pageMetadata';
import { LeaveIt } from './LeaveIt';
import { PrayerList } from './PrayerList';

/*
 * Where the New Year ads land (28 December 2026 to 10 January 2027). The
 * ads ask "What are you leaving in 2026?", and the page is where people
 * answer and leave with "2027 is the year I …" and a January to cross off. No sign-up until the prayer list, which opens Prayer War Room.
 * English only, like the ads. Out of search results and the sitemap, as it
 * is only for those two weeks.
 */

export const metadata = {
  ...pageMetadata(
    '/2027',
    'What are you leaving in 2026?',
    'Cross it out, tear off December, and get your own January 2027 calendar. Free, no sign-up.',
    {
      image: {
        url: '/og/leaving-2026.jpg',
        alt: 'What are you leaving in 2026? A December 31 calendar page with things crossed out',
      },
    }
  ),
  robots: { index: false },
};

const MORE = [
  {
    href: '/check-in',
    title: 'Do a quick check-in',
    text: 'Tap how today feels.',
    linkName: '2027_check_in',
  },
  {
    href: '/tools',
    title: 'See all the free tools',
    text: 'For worry, bad sleep and heavy days.',
    linkName: '2027_tools',
  },
];

export default function NewYearPage() {
  return (
    <div lang="en">
      <LeaveIt />
      <PrayerList />
      <section className="px-6 py-12 text-[#6E5F47]">
        <div className="mx-auto max-w-xl">
          <h2 className="text-balance font-poppins text-2xl font-extrabold tracking-[-0.02em]">
            Something else on your mind?
          </h2>
          <div className={`mt-5 ${groupClass}`}>
            {MORE.map((item) => (
              <TrackedLink
                key={item.href}
                href={item.href}
                linkName={item.linkName}
                className={rowClass}
              >
                <span className="flex-1">
                  <span className="block font-poppins font-bold">
                    {item.title}
                  </span>
                  <span className="block text-sm">{item.text}</span>
                </span>
                <ChevronRight className="h-5 w-5 shrink-0" aria-hidden />
              </TrackedLink>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
