import { isIntlLang, withLocale, type Lang, type PerLang } from '@/lib/i18n';

/*
 * The quiet line that asks people to keep HopeBegins free. It only shows
 * after something has helped: a finished Freedom day, a check-in on a calm
 * day, a story read to the end. It never shows next to crisis help, on a
 * stormy check-in, or before someone has done anything.
 */

interface KeepItFreeCopy {
  /** The link, to the gift on the Give Hope page. */
  cta: string;
  /** Under the daily check-in, on a calm day. */
  checkIn: string;
  /** At the end of a story. */
  story: string;
}

export const KEEP_IT_FREE: PerLang<KeepItFreeCopy> = {
  en: {
    cta: 'Keep HopeBegins free',
    checkIn:
      'The check-in is free, every day. If coming back here helps you, a gift keeps HopeBegins free for the next person.',
    story:
      'HopeBegins is free for anyone who needs it. If this story helped, a gift keeps it free for the next person who finds it.',
  },
  tl: {
    cta: 'Panatilihing libre ang HopeBegins',
    checkIn:
      'Libre ang check-in araw-araw. Kung nakakatulong sa iyo ang pagbalik dito, makakatulong ang isang gift para manatiling libre ang HopeBegins sa susunod na tao.',
    story:
      'Libre ang HopeBegins para sa kahit sinong nangangailangan. Kung nakatulong sa iyo ang kuwentong ito, makakatulong ang isang gift para libre pa rin ito sa susunod na makakahanap nito.',
  },
  fr: {
    cta: 'Garder HopeBegins gratuit',
    checkIn:
      'Ton bilan du jour reste gratuit, chaque jour. Si revenir ici t’aide, un don permet à HopeBegins de rester gratuit pour la prochaine personne.',
    story:
      'HopeBegins est gratuit pour toute personne qui en a besoin. Si cette histoire t’a fait du bien, un don le garde gratuit pour la prochaine personne qui la trouvera.',
  },
  de: {
    cta: 'HopeBegins kostenlos halten',
    checkIn:
      'Der tägliche Check-in ist kostenlos. Wenn es dir hilft, hierher zurückzukommen, sorgt eine Spende dafür, dass HopeBegins auch für den nächsten Menschen kostenlos bleibt.',
    story:
      'HopeBegins ist kostenlos für alle, die es brauchen. Wenn dir diese Geschichte gutgetan hat, sorgt eine Spende dafür, dass es auch für den nächsten Menschen kostenlos bleibt.',
  },
  es: {
    cta: 'Mantener HopeBegins gratis',
    checkIn:
      'El chequeo diario es gratis, todos los días. Si volver aquí te ayuda, una donación hace que HopeBegins siga siendo gratis para la próxima persona.',
    story:
      'HopeBegins es gratis para cualquier persona que lo necesite. Si esta historia te hizo bien, una donación hace que siga siendo gratis para la próxima persona que la encuentre.',
  },
  ko: {
    cta: 'HopeBegins 무료로 지키기',
    checkIn:
      '오늘의 체크인은 매일 무료예요. 여기 다시 오는 게 도움이 된다면, 후원으로 다음 사람도 HopeBegins를 무료로 쓸 수 있어요.',
    story:
      'HopeBegins는 필요한 누구에게나 무료예요. 이 이야기가 도움이 되었다면, 후원으로 다음에 이 이야기를 만날 사람도 무료로 볼 수 있어요.',
  },
};

/** Under a Freedom path, once at least one day is done. */
export const KEEP_IT_FREE_FREEDOM: Record<Lang, string> = {
  en: 'All 21 days are free, for anyone who needs them. If this path is helping you, a gift keeps it free for the next person.',
  tl: 'Libre ang buong 21 araw para sa kahit sinong nangangailangan. Kung nakakatulong sa iyo ang path na ito, makakatulong ang isang gift para libre pa rin ito sa susunod na tao.',
  fr: 'Les 21 jours sont gratuits pour toute personne qui en a besoin. Si ce programme t’aide, un don le garde gratuit pour la prochaine personne.',
  de: 'Alle 21 Tage sind kostenlos, für alle, die sie brauchen. Wenn dir dieses Programm hilft, sorgt eine Spende dafür, dass es auch für den nächsten Menschen kostenlos bleibt.',
  es: 'Los 21 días son gratis para cualquier persona que los necesite. Si este programa te está ayudando, una donación lo mantiene gratis para la próxima persona.',
  ko: '21일 과정은 필요한 누구에게나 전부 무료예요. 이 과정이 도움이 되고 있다면, 후원으로 다음 사람도 무료로 함께할 수 있어요.',
};

/** The gift on the Give Hope page, in the reader's language (Taglish gets the English page). */
export const giveGiftHref = (lang: Lang) =>
  `${isIntlLang(lang) ? withLocale(lang, '/give-hope') : '/give-hope'}#gift`;
