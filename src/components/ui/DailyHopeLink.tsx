import { TrackedLink } from '@/components/ui/TrackedLink';
import type { Lang, PerLang } from '@/lib/i18n';

/*
 * Daily Hope, offered where it fits: after a tool helped and at the end of
 * a story. A link to its page, never a form. The emails go out at 8 AM in
 * Manila (9 AM in Seoul), so English, Taglish and Korean say morning; in
 * Europe and Latin America they arrive at night or in the evening, so those
 * say every day.
 */
const text: PerLang<string> = {
  en: 'A short word of hope each morning, 21 days, free',
  tl: 'Maikling mensahe ng pag-asa tuwing umaga, 21 araw, libre',
  fr: 'Un petit mot d’espoir chaque jour, pendant 21 jours, gratuit',
  de: 'Jeden Tag ein kurzes Wort der Hoffnung, 21 Tage lang, kostenlos',
  es: 'Unas palabras de esperanza cada día, durante 21 días, gratis',
  ko: '매일 아침 짧은 희망의 말, 21일 동안 무료예요',
};

export function DailyHopeLink({
  lang,
  linkName,
  className,
}: {
  lang: Lang;
  linkName: string;
  className?: string;
}) {
  return (
    <TrackedLink href="/daily-hope" linkName={linkName} className={className}>
      {text[lang]}
    </TrackedLink>
  );
}
