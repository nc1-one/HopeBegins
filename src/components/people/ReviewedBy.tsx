import Link from '@/components/ui/LocalLink';
import { FOUNDERS_PATH, HOPE_NAME, isReviewed } from '@/lib/founders';
import type { Lang } from '@/lib/i18n';

/**
 * The words around Hope's linked name. `after` carries its own punctuation,
 * so Korean can put the name in the middle of a sentence.
 */
type Words = { before: string; after: string };

/** English and Taglish: Hope reviewed these pages herself. */
const reviewed: Partial<Record<Lang, Words>> = {
  en: {
    before: 'Reviewed by',
    after: ', registered psychometrician and certified CBT coach.',
  },
  tl: {
    before: 'Sinuri ni',
    after: ', registered psychometrician at certified CBT coach.',
  },
};

/**
 * French, German, Spanish and Korean: each page is written from an English
 * page Hope reviewed (its `pair`), and says so. She has not reviewed these
 * translations, so they never say "reviewed by" outright.
 */
const fromEnglish: Partial<Record<Lang, Words>> = {
  fr: {
    before: 'Rédigé à partir de la version anglaise relue par',
    after:
      ', psychométricienne agréée aux Philippines et coach certifiée en TCC.',
  },
  de: {
    before: 'Geschrieben auf Grundlage der englischen Fassung, geprüft von',
    after:
      ', mit Zulassung als Psychometrikerin auf den Philippinen und Zertifikat als KVT-Coach.',
  },
  es: {
    before: 'Escrito a partir de la versión en inglés revisada por',
    after:
      ', psicometrista con licencia en Filipinas y coach certificada en TCC.',
  },
  ko: {
    before: '필리핀 공인 심리측정사이자 인증받은 CBT 코치인',
    after: '이 검토한 영어판을 바탕으로 썼어요.',
  },
};

/**
 * Who stands behind a feeling or guide page, linking to "Who runs
 * HopeBegins" on /our-approach: "Reviewed by Hope Alegata, RPm" in English
 * and Taglish, "written from the English page she reviewed" in the others.
 */
const wordsFor = (lang: Lang) =>
  isReviewed(lang) ? reviewed[lang] : fromEnglish[lang];

/** Whether a page in this language shows a reviewer line. */
export const showsReviewer = (lang: Lang) => wordsFor(lang) !== undefined;

export function ReviewedBy({ lang }: { lang: Lang }) {
  const w = wordsFor(lang);
  if (!w) return null;
  return (
    <p>
      {w.before}{' '}
      <Link
        href={FOUNDERS_PATH}
        className="underline underline-offset-4 hover:text-[#5c4f3b]"
      >
        {HOPE_NAME}, RPm
      </Link>
      {w.after}
    </p>
  );
}
