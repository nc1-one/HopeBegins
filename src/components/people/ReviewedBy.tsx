import Link from '@/components/ui/LocalLink';
import { FOUNDERS_PATH, HOPE_NAME, isReviewed } from '@/lib/founders';
import type { Lang } from '@/lib/i18n';

const words: Partial<Record<Lang, { before: string; after: string }>> = {
  en: {
    before: 'Reviewed by',
    after: 'registered psychometrician and certified CBT coach.',
  },
  tl: {
    before: 'Sinuri ni',
    after: 'registered psychometrician at certified CBT coach.',
  },
};

/**
 * "Reviewed by Hope Alegata, RPm", on the feeling and guide pages Hope has
 * reviewed, linking to "Who runs HopeBegins" on /our-approach. Nothing in
 * other languages.
 */
export function ReviewedBy({ lang }: { lang: Lang }) {
  const w = words[lang];
  if (!w || !isReviewed(lang)) return null;
  return (
    <p>
      {w.before}{' '}
      <Link
        href={FOUNDERS_PATH}
        className="underline underline-offset-4 hover:text-[#5c4f3b]"
      >
        {HOPE_NAME}, RPm
      </Link>
      , {w.after}
    </p>
  );
}
