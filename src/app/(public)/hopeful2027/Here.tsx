'use client';

import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import { EcoachLink } from '@/components/ui/EcoachLink';
import { groupClass, rowClass } from '@/components/ui/listStyles';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { foundersAlt, FOUNDERS_PATH, FOUNDERS_PHOTO } from '@/lib/founders';
import { quietButton, sectionHeading } from '../2027/parts';

const row = (title: string, text: string) => (
  <>
    <span className="flex-1">
      <span className="block font-poppins font-bold">{title}</span>
      <span className="block text-sm">{text}</span>
    </span>
    <ChevronRight className="h-5 w-5 shrink-0" aria-hidden />
  </>
);

/**
 * Who "we" are, and the two ways a person answers. Both promises are the
 * ones on the home page, and nothing here says more than they do.
 */
export function Here() {
  return (
    <section className="bg-[#eff3e7] px-6 py-12 text-[#4f4433]">
      <div className="mx-auto max-w-xl">
        <h2 className={sectionHeading}>Who’s here for you</h2>
        <div className={`mt-4 ${groupClass}`}>
          <EcoachLink linkName="ecoach_hopeful2027" className={rowClass}>
            {row(
              'Message an e-coach',
              'A real person from Himala Everyday, on Messenger.'
            )}
          </EcoachLink>
          <TrackedLink
            href="/prayers"
            linkName="hopeful2027_prayers"
            className={rowClass}
          >
            {row(
              'Ask for prayer',
              'A Hope Carrier will pray for you within 24 hours.'
            )}
          </TrackedLink>
        </div>
        <div className="mt-8 flex items-center gap-5">
          <Image
            src={FOUNDERS_PHOTO}
            alt={foundersAlt('en')}
            placeholder="blur"
            sizes="128px"
            className="h-32 w-28 shrink-0 rounded-xl object-cover object-[50%_10%]"
          />
          <div>
            <p className="text-pretty leading-snug">
              Genesis and Hope Alegata, a married couple, started HopeBegins.
              Hope is a registered psychometrician and a certified CBT coach.
            </p>
            <TrackedLink
              href={FOUNDERS_PATH}
              linkName="hopeful2027_who"
              className={`mt-1 inline-flex items-center ${quietButton}`}
            >
              Who runs HopeBegins
            </TrackedLink>
          </div>
        </div>
      </div>
    </section>
  );
}
