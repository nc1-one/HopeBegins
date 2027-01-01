import { noTl, type Lang, type PerLangNoTl } from '@/lib/i18n';
import Image from 'next/image';
import { Reveal } from '@/components/ui/Reveal';
import { StoryQuote } from '@/components/ui/testimonial-carousel';
import { storiesIn } from '@/lib/hopeStories';
import { photo, photoTurn } from '@/lib/photos';
import { AllocationBreakdown } from './components/AllocationBreakdown';
import { GiveForm } from './components/GiveForm';
import { GiveTime, GiveTimeLink } from './components/GiveTime';
import { ShareHope } from './components/ShareHope';

const copy: PerLangNoTl<{
  title: string;
  intro: string;
  time: string;
  /** What a gift keeps free. */
  everyGift: string;
  words: string;
}> = {
  en: {
    title: 'Give Hope',
    intro:
      'HopeBegins is free for anyone who feels anxious, low or alone. Your gift keeps it that way.',
    time: 'Give your time instead',
    everyGift:
      'Every gift, big or small, keeps the plan, the tools, prayer and Daily Hope free for anyone who needs them.',
    words: 'In their words',
  },
  fr: {
    title: 'Donner de l’espoir',
    intro:
      'HopeBegins est gratuit pour toute personne qui traverse l’anxiété, la déprime ou la solitude. Ton don le garde gratuit.',
    time: 'Donner plutôt de ton temps',
    everyGift:
      'Chaque don, petit ou grand, garde gratuits le plan, les outils, la prière et Daily Hope pour toutes les personnes qui en ont besoin.',
    words: 'Avec leurs propres mots',
  },
  de: {
    title: 'Hoffnung schenken',
    intro:
      'HopeBegins ist kostenlos für alle, die Angst haben, niedergeschlagen oder einsam sind. Mit deiner Spende bleibt es so.',
    time: 'Lieber Zeit schenken',
    everyGift:
      'Jede Spende, ob groß oder klein, hält den Plan, die Übungen, das Gebet und Daily Hope kostenlos für alle, die sie brauchen.',
    words: 'In ihren eigenen Worten',
  },
  es: {
    title: 'Da esperanza',
    intro:
      'HopeBegins es gratis para cualquier persona que sienta ansiedad, tristeza o soledad. Tu donación lo mantiene así.',
    time: 'Prefiero dar mi tiempo',
    everyGift:
      'Cada donación, grande o pequeña, mantiene gratis el plan, las herramientas, la oración y Daily Hope para quien lo necesite.',
    words: 'En sus propias palabras',
  },
  ko: {
    title: '희망 나누기',
    intro:
      'HopeBegins는 불안하거나 우울하거나 외로운 사람 누구나 무료로 쓸 수 있어요. 후원 덕분에 계속 무료로 지킬 수 있어요.',
    time: '대신 시간으로 함께하기',
    everyGift:
      '크든 작든 모든 후원 덕분에 필요한 누구나 계획, 도구, 기도, Daily Hope를 무료로 받을 수 있어요.',
    words: '직접 들려준 이야기',
  },
};

/*
 * Giving, three ways: a gift that keeps HopeBegins free, your heart and time
 * as a Hope Carrier, or passing the site on. A real story says what it's
 * for; nothing here is made up.
 */
export function GiveHope({ lang }: { lang: Lang }) {
  const t = noTl(copy, lang);
  const turn = photoTurn();
  // One step on from /our-approach's hero, so the two pages differ.
  const hero = photo('hope', turn, 1, lang);
  // One participant's words, taking turns with the photos.
  const stories = storiesIn(lang);
  const story = stories[turn % stories.length];

  return (
    <div className="overflow-x-clip px-6 pt-6 pb-24">
      <div className="max-w-5xl mx-auto">
        <h1 className="max-w-3xl text-balance font-playfair text-5xl md:text-7xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]">
          {t.title}
        </h1>
        <p
          className="mt-5 max-w-2xl font-poppins text-lg md:text-xl text-[#6E5F47] leading-[1.4] tracking-[-0.022em] hb-step-in"
          style={{ animationDelay: '120ms' }}
        >
          {t.intro}
        </p>
        {/* The gift comes first, so a phone opens on it. */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-10">
          <div>
            <GiveForm lang={lang} />
            <GiveTimeLink>{t.time}</GiveTimeLink>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#EFF3E7] md:aspect-auto md:min-h-[420px]">
            <Image
              src={hero.src}
              alt=""
              fill
              preload
              fetchPriority="high"
              loading="eager"
              sizes="(min-width: 1024px) 492px, (min-width: 768px) 50vw, 100vw"
              className="object-cover hb-photo-settle"
            />
          </div>
        </div>

        <div className="mt-16 space-y-20 md:mt-20 md:space-y-28">
          <Reveal className="grid gap-6 md:grid-cols-[1.6fr_1fr] md:items-end md:gap-14">
            <AllocationBreakdown lang={lang} />
            <p className="text-[#6E5F47] leading-relaxed">{t.everyGift}</p>
          </Reveal>

          <Reveal
            as="section"
            className="grid gap-6 border-t border-[#E2DFDA] pt-10 md:grid-cols-[1fr_1.6fr] md:gap-14"
          >
            <h2 className="font-playfair text-3xl md:text-4xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]">
              {t.words}
            </h2>
            <StoryQuote testimonial={story} lang={lang} />
          </Reveal>

          <GiveTime lang={lang} />

          <Reveal>
            <ShareHope lang={lang} />
          </Reveal>
        </div>
      </div>
    </div>
  );
}
