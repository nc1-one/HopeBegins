'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from '@/components/ui/LocalLink';
import { usePathname } from 'next/navigation';
import headerLogo from '@/assets/images/header-logo.png';
import { Menu, Phone, X } from 'lucide-react';
// clsx alone: these classes never clash, so tailwind-merge (8 KB) stays
// off every page.
import { clsx as cn } from 'clsx';
import { usePageLanguage } from '@/lib/pageLanguage';
import { pathIn } from '@/lib/taglishTwins';
import { englishPathOf, localizeHref } from '@/lib/intlRoutes';
import { FIND_A_HELPLINE } from '@/lib/helplines';
import type { Lang, PerLang } from '@/lib/i18n';
import { useCrisisLine } from '@/components/help/Crisis';
import { LanguagePicker } from './LanguagePicker';
import { NavMenu, type NavSubLink } from './NavMenu';
import { analyticsService } from '@/services/analyticsService';
import { START_HASH, closeStartMenu } from '@/lib/startMenu';
import { freedomHref } from '@/lib/freedom/meta';

const crisisWord: PerLang<string> = {
  en: 'Crisis?',
  tl: 'Crisis?',
  fr: 'Crise\u00a0?',
  de: 'Krise?',
  es: '¿Crisis?',
  ko: '위기?',
};
const callWord: PerLang<(number: string) => string> = {
  en: (n) => `Call ${n}`,
  tl: (n) => `Tumawag sa ${n}`,
  fr: (n) => `Appelle le ${n}`,
  de: (n) => `Ruf ${n} an`,
  es: (n) => `Llama al ${n}`,
  ko: (n) => `${n}에 전화`,
};

const navCopy: PerLang<{
  home: string;
  checkIn: string;
  tools: string;
  stories: string;
  approach: string;
  give: string;
  menu: string;
}> = {
  en: {
    home: 'Home',
    checkIn: 'Check-in',
    tools: 'Tools',
    stories: 'Stories',
    approach: 'Our approach',
    give: 'Give',
    menu: 'Menu',
  },
  tl: {
    home: 'Home',
    checkIn: 'Check-in',
    tools: 'Tools',
    stories: 'Stories',
    approach: 'Our approach',
    give: 'Give',
    menu: 'Buksan o isara ang menu',
  },
  fr: {
    home: 'Accueil',
    checkIn: 'Bilan du jour',
    tools: 'Outils',
    stories: 'Histoires',
    approach: 'Notre approche',
    give: 'Faire un don',
    menu: 'Ouvrir ou fermer le menu',
  },
  de: {
    home: 'Start',
    checkIn: 'Check-in',
    tools: 'Übungen',
    stories: 'Geschichten',
    approach: 'Unser Ansatz',
    give: 'Spenden',
    menu: 'Menü öffnen oder schließen',
  },
  es: {
    home: 'Inicio',
    checkIn: 'Chequeo',
    tools: 'Herramientas',
    stories: 'Historias',
    approach: 'Nuestro enfoque',
    give: 'Donar',
    menu: 'Abrir o cerrar el menú',
  },
  ko: {
    home: '홈',
    checkIn: '체크인',
    tools: '도구',
    stories: '이야기',
    approach: '돕는 방식',
    give: '후원하기',
    menu: '메뉴 열기 또는 닫기',
  },
};

// Stories opens on the blog and the devotions, in every language.
const storiesMenu: Record<
  Lang,
  Record<'blog' | 'devotions', Omit<NavSubLink, 'href'>>
> = {
  en: {
    blog: { label: 'Blog', note: 'Honest stories from hard seasons' },
    devotions: { label: 'Devotions', note: 'Read the Bible a little each day' },
  },
  tl: {
    blog: {
      label: 'Blog',
      note: 'Mga tapat na kuwento mula sa mabibigat na panahon',
    },
    devotions: {
      label: 'Devotions',
      note: 'Kaunting Bibliya bawat araw, sa English',
    },
  },
  fr: {
    blog: {
      label: 'Blog',
      note: 'Des histoires vraies de périodes difficiles',
    },
    devotions: {
      label: 'Méditations',
      note: 'Lire la Bible un peu chaque jour',
    },
  },
  de: {
    blog: { label: 'Blog', note: 'Ehrliche Geschichten aus schweren Zeiten' },
    devotions: { label: 'Andachten', note: 'Jeden Tag ein Stück Bibel' },
  },
  es: {
    blog: { label: 'Blog', note: 'Historias sinceras de tiempos difíciles' },
    devotions: { label: 'Devocionales', note: 'Un poco de Biblia cada día' },
  },
  ko: {
    blog: { label: '블로그', note: '힘든 시기를 지나온 솔직한 이야기' },
    devotions: { label: '묵상', note: '매일 조금씩 성경 읽기' },
  },
};

// Tools opens on the tools and on Freedom, the 21-day paths.
const toolsMenu: Record<
  Lang,
  Record<'all' | 'freedom', Omit<NavSubLink, 'href'>>
> = {
  fr: {
    all: {
      label: 'Tous les outils',
      note: 'Une aide rapide pour un moment difficile',
    },
    freedom: {
      label: 'Liberté',
      note: 'Cinq programmes de 21 jours, quelques minutes par jour',
    },
  },
  de: {
    all: {
      label: 'Alle Übungen',
      note: 'Schnelle Hilfe für einen schweren Moment',
    },
    freedom: {
      label: 'Freiheit',
      note: 'Fünf 21-Tage-Programme, ein paar Minuten am Tag',
    },
  },
  es: {
    all: {
      label: 'Todas las herramientas',
      note: 'Ayuda rápida para un momento difícil',
    },
    freedom: {
      label: 'Libertad',
      note: 'Cinco programas de 21 días, unos minutos al día',
    },
  },
  ko: {
    all: {
      label: '모든 도구',
      note: '힘든 순간에 바로 쓰는 도움',
    },
    freedom: {
      label: '자유',
      note: '21일 과정 다섯 가지, 하루 몇 분',
    },
  },
  en: {
    all: { label: 'All tools', note: 'Quick help for a hard moment' },
    freedom: {
      label: 'Freedom',
      note: 'Five 21-day paths, a few minutes a day',
    },
  },
  tl: {
    all: {
      label: 'Lahat ng tools',
      note: 'Mabilis na tulong sa mabigat na sandali',
    },
    freedom: {
      label: 'Freedom',
      note: 'Limang 21-araw na path, ilang minuto kada araw',
    },
  },
};

type NavItem =
  | { href: string; label: string }
  | { label: string; links: NavSubLink[] };

export function Header() {
  const pathname = usePathname();
  const lang = usePageLanguage();
  const nav = navCopy[lang];
  const { line } = useCrisisLine(lang);
  // A long number reads "Krise?" on a phone; the full number shows wider.
  const crisisShort =
    line && line.number.length <= 6
      ? `${crisisWord[lang]} ${line.number}`
      : crisisWord[lang];
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // On Taglish pages, Tools and the blog go to their Taglish addresses.
  const blog = pathIn('/blog', lang);
  const stories = storiesMenu[lang];
  const tools = toolsMenu[lang];
  const navItems: NavItem[] = [
    { href: '/', label: nav.home },
    { href: '/check-in', label: nav.checkIn },
    tools
      ? {
          label: nav.tools,
          links: [
            { href: pathIn('/tools', lang), ...tools.all },
            { href: freedomHref(lang), ...tools.freedom },
          ],
        }
      : { href: pathIn('/tools', lang), label: nav.tools },
    {
      label: nav.stories,
      links: [
        { href: blog, ...stories.blog },
        { href: '/devotions', ...stories.devotions },
      ],
    },
    { href: '/our-approach', label: nav.approach },
    { href: '/give-hope', label: nav.give },
  ];
  const home = localizeHref('/', lang);
  // The page they are on, in any language, is marked in the menu.
  const here = englishPathOf(pathname ?? '/');
  // A link's ?lang=tl (Freedom from a Taglish page) is the same page.
  const pathOf = (href: string) => englishPathOf(href.split('?')[0]);
  const isHere = (href: string) => pathOf(href) === here;
  // Stories is marked on a story or a devotional day too.
  const isWithin = (links: NavSubLink[]) =>
    links.some((link) => {
      const path = pathOf(link.href);
      return here === path || here.startsWith(`${path}/`);
    });

  const handleHomeClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== home) return;

    event.preventDefault();
    setIsMenuOpen(false);
    // On the menu (/#start), Home goes back to "Not okay today?".
    if (window.location.hash === START_HASH) closeStartMenu();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // The mobile menu closes on Escape or a tap anywhere outside it.
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsMenuOpen(false);
      toggleRef.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setIsMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-50">
      {/* Navigation */}
      <nav
        ref={navRef}
        className={cn(
          'border-b bg-[#FCFDFA] transition-colors duration-300 dark:bg-zinc-950',
          hasScrolled || isMenuOpen
            ? 'border-[#E2DFDA] dark:border-zinc-800'
            : 'border-transparent'
        )}
      >
        {/* 64rem of content plus the 1.5rem gutters: the same edges as every page. */}
        <div className="max-w-[67rem] mx-auto px-6 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Link
              href={home}
              className="flex min-h-11 items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91AFAA]"
              onClick={handleHomeClick}
            >
              <Image
                src={headerLogo}
                alt="HopeBegins"
                width={170}
                height={62}
                // At the top of every page, so never lazy.
                loading="eager"
                className="w-[136px] sm:w-[170px]"
                style={{ height: 'auto' }}
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navItems.map((link) =>
              'links' in link ? (
                <NavMenu
                  key={link.label}
                  label={link.label}
                  links={link.links}
                  active={isWithin(link.links)}
                  isHere={isHere}
                />
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={
                    link.href.startsWith('http')
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  aria-current={isHere(link.href) ? 'page' : undefined}
                  className="flex min-h-11 items-center whitespace-nowrap rounded-md text-sm font-semibold text-zinc-500 hover:text-zinc-900 aria-[current=page]:text-[#6E5F47] aria-[current=page]:underline aria-[current=page]:decoration-[#AEC488] aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8 dark:hover:text-zinc-100 transition-colors font-poppins focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91AFAA]"
                  onClick={(e) => {
                    if (link.href === '/') {
                      handleHomeClick(e as any);
                    }
                  }}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          <div className="flex items-center gap-2 lg:ml-6">
            {/* One tap to the crisis line from every page. */}
            <a
              href={line ? `tel:${line.tel}` : FIND_A_HELPLINE}
              lang={lang}
              {...(!line && { target: '_blank', rel: 'noopener noreferrer' })}
              onClick={() => analyticsService.recordClick('header_crisis_call')}
              className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#DFE7CF] bg-[#EFF3E7] px-3 text-sm font-bold text-[#6E5F47] transition-colors hover:bg-[#DFE7CF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91AFAA]"
            >
              <Phone className="h-4 w-4 shrink-0" />
              <span className="sm:hidden">{crisisShort}</span>
              <span className="hidden sm:inline">
                {crisisWord[lang]}{' '}
                {line ? callWord[lang](line.number) : 'findahelpline.com'}
              </span>
              {line && <span className="sr-only">, {line.name}</span>}
            </a>

            <LanguagePicker />

            {/* Mobile Menu Button */}
            <button
              ref={toggleRef}
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={nav.menu}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation: slides open and closed. */}
        <div
          id="mobile-menu"
          inert={!isMenuOpen}
          className={cn(
            'lg:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--hb-ease-out)]',
            isMenuOpen
              ? 'grid-rows-[1fr] opacity-100'
              : 'grid-rows-[0fr] opacity-0'
          )}
        >
          <div className="overflow-hidden">
            <div className="bg-white dark:bg-zinc-950 border-b border-zinc-100 dark:border-zinc-900 py-4 px-6">
              <div className="flex flex-col gap-1">
                {navItems.map((link, index) =>
                  'links' in link ? (
                    <div
                      key={link.label}
                      role="group"
                      aria-labelledby={`mobile-group-${index}`}
                      className="py-1"
                    >
                      <p
                        id={`mobile-group-${index}`}
                        className="px-2 -mx-2 pt-2 pb-1 font-poppins text-xs font-semibold uppercase tracking-[0.08em] text-zinc-500"
                      >
                        {link.label}
                      </p>
                      <div className="ml-1 flex flex-col gap-1 border-l-2 border-[#DFE7CF] pl-3">
                        {link.links.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            aria-current={isHere(sub.href) ? 'page' : undefined}
                            onClick={() => setIsMenuOpen(false)}
                            className="flex min-h-12 flex-col justify-center rounded-lg px-2 py-1.5 font-poppins transition-colors hover:bg-[#F7F9F2] aria-[current=page]:bg-[#EFF3E7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91AFAA]"
                          >
                            <span className="text-base font-semibold text-zinc-600 dark:text-zinc-300">
                              {sub.label}
                            </span>
                            <span className="text-sm leading-snug text-[#6E5F47]/85">
                              {sub.note}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      key={link.href}
                      href={link.href}
                      target={
                        link.href.startsWith('http') ? '_blank' : undefined
                      }
                      rel={
                        link.href.startsWith('http')
                          ? 'noopener noreferrer'
                          : undefined
                      }
                      aria-current={isHere(link.href) ? 'page' : undefined}
                      className="flex min-h-12 items-center rounded-lg px-2 -mx-2 text-base font-semibold text-zinc-600 hover:text-zinc-900 aria-[current=page]:bg-[#EFF3E7] aria-[current=page]:text-[#6E5F47] dark:hover:text-zinc-100 transition-colors font-poppins focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91AFAA]"
                      onClick={(e) => {
                        if (link.href === '/') {
                          handleHomeClick(e as any);
                        } else {
                          setIsMenuOpen(false);
                        }
                      }}
                    >
                      {link.label}
                    </Link>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
