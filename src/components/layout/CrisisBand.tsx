'use client';

import { usePathname } from 'next/navigation';
import Link from '@/components/ui/LocalLink';
import { feelingPaths } from '@/lib/pagePaths';
import { storySlugAt } from '@/lib/blog/meta';
import { usePageLanguage } from '@/lib/pageLanguage';
import { englishPathOf } from '@/lib/intlRoutes';
import { CrisisSentence } from '@/components/help/Crisis';

const label = {
  en: 'Crisis support',
  tl: 'Tulong sa crisis',
  fr: 'Aide en cas de crise',
  de: 'Hilfe in der Krise',
  es: 'Ayuda en crisis',
  ko: '위기 지원',
};

// After the number, a next step: a plan to keep for the next hard moment.
const planLink = {
  en: 'Make your safety plan',
  tl: 'Gumawa ng safety plan mo',
  fr: 'Fais ton plan de sécurité',
  de: 'Mach deinen Sicherheitsplan',
  es: 'Haz tu plan de seguridad',
  ko: '내 안전 계획 만들기',
};

// Help pages where someone in distress may land straight from a link.
const HELP_PAGES = [
  '/get-started',
  '/action-plan',
  '/prayers',
  '/hope-ai',
  '/hopecasts',
  '/daily-hope',
  '/2027',
  '/hopeful2027',
  ...feelingPaths,
];

export function CrisisBand() {
  const pathname = usePathname();
  const lang = usePageLanguage();
  // Every blog story is about a hard season, so they get it too.
  const english = englishPathOf(pathname ?? '/');
  if (!HELP_PAGES.includes(english) && !storySlugAt(english)) return null;

  return (
    <aside
      aria-label={label[lang]}
      lang={lang}
      className="bg-[#EFF3E7] px-6 py-6 print:hidden"
    >
      <div className="mx-auto max-w-5xl text-sm leading-relaxed text-[#6E5F47]">
        <p>
          <CrisisSentence lang={lang} lead />
        </p>
        <Link
          href="/safety-plan"
          className="-ml-2 mt-1 inline-flex min-h-11 items-center rounded-xl px-2 font-bold underline underline-offset-4 hover:bg-[#DFE7CF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91AFAA]"
        >
          {planLink[lang]}
        </Link>
      </div>
    </aside>
  );
}
