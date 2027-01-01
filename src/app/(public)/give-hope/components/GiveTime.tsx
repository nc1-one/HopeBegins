'use client';

import { FadeImage } from '@/components/ui/FadeImage';
import { usePhoto } from '@/components/ui/PhotoTurn';
import { noTl, type Lang, type PerLangNoTl } from '@/lib/i18n';
import { distinctPhotos } from '@/lib/photos';
import { analyticsService } from '@/services/analyticsService';
import { CarrierForm } from '../../be-carrier/components/CarrierForm';
import { CarrierSteps } from '../../be-carrier/components/CarrierSteps';

const copy: PerLangNoTl<{ title: string; text: string; signUp: string }> = {
  en: {
    title: 'Give your time',
    text: 'Pray for people as a Hope Carrier.',
    signUp: 'Sign up to be a Hope Carrier',
  },
  fr: {
    title: 'Donner ton cœur et ton temps',
    text: 'Prie pour les autres comme Hope Carrier.',
    signUp: 'Devenir Hope Carrier',
  },
  de: {
    title: 'Dein Herz und deine Zeit schenken',
    text: 'Bete als Hope Carrier für andere.',
    signUp: 'Als Hope Carrier anmelden',
  },
  es: {
    title: 'Dar tu corazón y tu tiempo',
    text: 'Ora por otras personas como Hope Carrier.',
    signUp: 'Inscríbete como Hope Carrier',
  },
  ko: {
    title: '마음과 시간 나누기',
    text: 'Hope Carrier가 되어 사람들을 위해 기도해요.',
    signUp: 'Hope Carrier 신청하기',
  },
};

/** From the gift to "Give your time", counted as a way chosen. */
export function GiveTimeLink({ children }: { children: string }) {
  return (
    <a
      href="#time"
      onClick={() => analyticsService.recordClick('give_way_time')}
      className="mt-3 inline-flex min-h-11 items-center font-poppins font-medium text-[#6E5F47] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40"
    >
      {children}
    </a>
  );
}

/** Your heart and time, as a Hope Carrier. /give-hope#time lands here. */
export function GiveTime({ lang }: { lang: Lang }) {
  const t = noTl(copy, lang);
  // Never the same photo as the page's own, above.
  const hero = usePhoto('hope');
  const care = usePhoto('care');
  const photo = distinctPhotos([care], lang, [hero.src])[0] ?? care;

  return (
    <section
      id="time"
      aria-labelledby="time-title"
      className="scroll-mt-24 border-t border-[#E2DFDA] pt-10"
    >
      <h2
        id="time-title"
        className="font-playfair text-3xl md:text-5xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]"
      >
        {t.title}
      </h2>
      <p className="mt-4 font-poppins text-lg text-[#6E5F47]">{t.text}</p>
      <div className="mt-8 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-14">
        <div>
          <div className="relative mb-8 aspect-[4/3] overflow-hidden rounded-xl bg-[#EFF3E7]">
            <FadeImage
              src={photo.src}
              alt=""
              fill
              sizes="(min-width: 768px) 480px, 100vw"
              className="object-cover"
            />
          </div>
          <CarrierSteps headingLevel="h3" />
        </div>
        <div>
          <h3 className="font-playfair text-2xl md:text-3xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]">
            {t.signUp}
          </h3>
          <div className="mt-6">
            <CarrierForm />
          </div>
        </div>
      </div>
    </section>
  );
}
