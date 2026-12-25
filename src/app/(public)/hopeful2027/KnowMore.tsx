'use client';

import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import { groupClass, rowClass } from '@/components/ui/listStyles';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { BLOG_PATH } from '@/lib/blog/meta';
import { focusRing, quietButton, sectionHeading } from '../2027/parts';

export interface StoryCard {
  href: string;
  title: string;
  photo: string;
}

/** For people who want to look around: the check-in, and a story to read. */
export function KnowMore({ story }: { story: StoryCard }) {
  return (
    <section className="bg-[#fcfdfa] px-6 py-12 text-[#4f4433]">
      <div className="mx-auto max-w-xl">
        <h2 className={sectionHeading}>Want to know more?</h2>
        <div className={`mt-4 ${groupClass}`}>
          <TrackedLink
            href="/check-in"
            linkName="hopeful2027_check_in"
            className={rowClass}
          >
            <span className="flex-1">
              <span className="block font-poppins font-bold">
                Do a quick check-in
              </span>
              <span className="block text-sm">
                Tap how today feels. It takes about 20 seconds.
              </span>
            </span>
            <ChevronRight className="h-5 w-5 shrink-0" aria-hidden />
          </TrackedLink>
        </div>
        <TrackedLink
          href={story.href}
          linkName="hopeful2027_story"
          className={`group mt-8 block rounded-2xl ${focusRing}`}
        >
          <Image
            src={story.photo}
            alt=""
            width={1280}
            height={853}
            sizes="(min-width: 640px) 576px, 90vw"
            className="aspect-[16/9] w-full rounded-2xl object-cover"
          />
          <span className="mt-3 block text-balance font-poppins text-xl font-bold leading-snug underline-offset-4 group-hover:underline">
            {story.title}
          </span>
        </TrackedLink>
        <p className="mt-1 text-sm">
          Written by HopeBegins. Each story is a composite.
        </p>
        <TrackedLink
          href={BLOG_PATH}
          linkName="hopeful2027_stories"
          className={`mt-2 inline-flex items-center ${quietButton}`}
        >
          Read more stories
        </TrackedLink>
      </div>
    </section>
  );
}
