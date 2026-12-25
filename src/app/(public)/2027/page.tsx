import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { groupClass, rowClass } from '@/components/ui/listStyles';
import { pageMetadata } from '@/lib/pageMetadata';
import { PrayerList } from './PrayerList';
import { QuietMinute } from './QuietMinute';

/*
 * Where the New Year ads land (28 December 2026 to 10 January 2027). The
 * minute the ads promise comes first and needs no sign-up; the prayer list
 * after it opens Prayer War Room. English only, like the ads. Out of search
 * results and the sitemap, as it is only for those two weeks.
 */

const PATH = '/2027';
const ink = 'text-[#6E5F47]';

export const metadata = {
  ...pageMetadata(
    PATH,
    'One quiet minute for 2027',
    'Six slow breaths you can take on your phone right now. Free, no sign-up.',
    {
      image: {
        url: '/og/2027.jpg',
        alt: 'Take one quiet minute. 2027, behind a yellow mug held up to the mountains',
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
      <section className="mx-auto max-w-5xl md:grid md:grid-cols-2 md:items-center md:gap-12 md:px-6 md:py-14">
        <Image
          src="/assets/images/photos/2027-quiet-minute.jpg"
          alt="2027, behind a yellow mug held up to the mountains"
          width={1200}
          height={770}
          priority
          sizes="(min-width: 1024px) 464px, (min-width: 768px) 45vw, 100vw"
          className="aspect-[15/7] w-full object-cover object-bottom md:aspect-[1200/770] md:rounded-3xl"
        />
        <div className="mx-auto w-full max-w-md px-6 pb-10 pt-6 text-center md:p-0">
          <h1
            className={`text-balance font-playfair text-3xl leading-tight tracking-[-0.02em] md:text-5xl ${ink}`}
          >
            Here’s your quiet minute.
          </h1>
          <p className={`mt-1 ${ink}`}>Six slow breaths. Follow the circle.</p>
          <QuietMinute />
        </div>
      </section>

      <PrayerList />

      <section className="px-6 py-12">
        <div className="mx-auto max-w-xl">
          <h2
            className={`text-balance font-playfair text-3xl leading-tight tracking-[-0.02em] ${ink}`}
          >
            Something else on your mind?
          </h2>
          <div className={`mt-5 ${groupClass}`}>
            {MORE.map((item) => (
              <TrackedLink
                key={item.href}
                href={item.href}
                linkName={item.linkName}
                className={`${rowClass} ${ink}`}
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
