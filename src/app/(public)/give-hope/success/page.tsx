'use client';

import { useState, useSyncExternalStore } from 'react';
import Link from '@/components/ui/LocalLink';
import { OptionPageHeader } from '@/components/layout/OptionPageHeader';
import { primaryClass, secondaryClass } from '@/components/tools/toolStyles';
import { isIntlLang, noTl, withLocale, type PerLangNoTl } from '@/lib/i18n';
import { localizeHref } from '@/lib/intlRoutes';
import { useChosenLanguage } from '@/lib/languagePreference';
import { givingService } from '@/services/givingService';
import { useGiftState } from '../hooks/useGiftState';

const SITE = 'https://hopebegins.today';

const copy: PerLangNoTl<{
  /** What the share sheet sends with the link. */
  shareText: string;
  title: string;
  subtitle: string;
  receipt: string;
  /** While PayMongo is asked whether the gift arrived. */
  checking: string;
  unsure: { title: string; text: string };
  unpaid: { title: string; text: string };
  giveAgain: string;
  know: string;
  share: string;
  home: string;
  copied: (url: string) => string;
  needSupport: string;
}> = {
  en: {
    shareText:
      'Free support when you are not okay: a personal plan, calming tools and e-coaches.',
    title: 'Thank you for your gift',
    subtitle: 'It helps keep HopeBegins free for the next person who needs it.',
    receipt:
      'Your GCash, Maya or bank keeps the record of this gift. Need a receipt from us? Write to connect@hopebegins.today with the date and amount.',
    checking: 'Checking your gift…',
    unsure: {
      title: 'We can’t see your gift yet',
      text: 'Check your GCash, Maya or bank. If the money was taken, don’t give again: write to connect@hopebegins.today and we’ll look for it.',
    },
    unpaid: {
      title: 'Your gift didn’t go through',
      text: 'Nothing was given. If your GCash, Maya or bank shows that money was taken, write to connect@hopebegins.today.',
    },
    giveAgain: 'Back to Give Hope',
    know: 'Know someone who is struggling? Share HopeBegins with them.',
    share: 'Share HopeBegins',
    home: 'Go to the homepage',
    copied: (url) => `Link copied: ${url}`,
    needSupport: 'Need support yourself? Start here',
  },
  fr: {
    shareText:
      'Un soutien gratuit quand ça ne va pas : un plan personnel, des outils pour retrouver le calme et la prière.',
    title: 'Merci pour ton don',
    subtitle:
      'Il aide HopeBegins à rester gratuit pour la prochaine personne qui en a besoin.',
    receipt:
      'Ta banque ou ton appli de paiement garde la trace de ce don. Besoin d’un reçu de notre part ? Écris à connect@hopebegins.today avec la date et le montant, en pesos philippins (₱).',
    checking: 'Vérification de ton don…',
    unsure: {
      title: 'Nous ne voyons pas encore ton don',
      text: 'Vérifie ton compte ou ton appli de paiement. Si l’argent a été débité, ne redonne pas : écris à connect@hopebegins.today et nous chercherons.',
    },
    unpaid: {
      title: 'Ton don n’a pas abouti',
      text: 'Aucun don n’a été fait. Si ton compte montre un débit, écris à connect@hopebegins.today.',
    },
    giveAgain: 'Revenir à la page de don',
    know: 'Tu connais quelqu’un qui traverse une période difficile ? Partage HopeBegins avec cette personne.',
    share: 'Partager HopeBegins',
    home: 'Aller à l’accueil',
    copied: (url) => `Lien copié : ${url}`,
    needSupport: 'Besoin de soutien toi aussi ? Commence ici',
  },
  de: {
    shareText:
      'Kostenlose Hilfe, wenn es dir nicht gut geht: ein persönlicher Plan, Übungen zum Ruhigwerden und Gebet.',
    title: 'Danke für deine Spende',
    subtitle:
      'Damit bleibt HopeBegins kostenlos für den nächsten Menschen, der es braucht.',
    receipt:
      'Deine Bank oder deine Bezahl-App hat diese Spende festgehalten. Brauchst du eine Quittung von uns? Schreib an connect@hopebegins.today, mit Datum und Betrag in philippinischen Pesos (₱).',
    checking: 'Deine Spende wird geprüft…',
    unsure: {
      title: 'Wir sehen deine Spende noch nicht',
      text: 'Schau in deinem Konto oder deiner Bezahl-App nach. Wenn das Geld abgebucht wurde, spende nicht noch einmal: Schreib an connect@hopebegins.today, und wir suchen danach.',
    },
    unpaid: {
      title: 'Deine Spende hat nicht geklappt',
      text: 'Es wurde nichts gespendet. Wenn dein Konto eine Abbuchung zeigt, schreib an connect@hopebegins.today.',
    },
    giveAgain: 'Zurück zur Spendenseite',
    know: 'Kennst du jemanden, der es gerade schwer hat? Teil HopeBegins mit dieser Person.',
    share: 'HopeBegins teilen',
    home: 'Zur Startseite',
    copied: (url) => `Link kopiert: ${url}`,
    needSupport: 'Brauchst du selbst Unterstützung? Fang hier an',
  },
  es: {
    shareText:
      'Apoyo gratuito cuando no estás bien: un plan personal, herramientas para calmarte y oración.',
    title: 'Gracias por tu donación',
    subtitle:
      'Ayuda a que HopeBegins siga siendo gratis para la próxima persona que lo necesite.',
    receipt:
      'Tu banco o tu app de pago guarda el registro de esta donación. ¿Necesitas un recibo nuestro? Escribe a connect@hopebegins.today con la fecha y el monto, en pesos filipinos (₱).',
    checking: 'Revisando tu donación…',
    unsure: {
      title: 'Todavía no vemos tu donación',
      text: 'Revisa tu cuenta o tu app de pago. Si se cobró el dinero, no dones otra vez: escribe a connect@hopebegins.today y la buscaremos.',
    },
    unpaid: {
      title: 'Tu donación no se completó',
      text: 'No se donó nada. Si tu cuenta muestra un cobro, escribe a connect@hopebegins.today.',
    },
    giveAgain: 'Volver a la página para donar',
    know: '¿Conoces a alguien que la esté pasando mal? Comparte HopeBegins con esa persona.',
    share: 'Compartir HopeBegins',
    home: 'Ir al inicio',
    copied: (url) => `Enlace copiado: ${url}`,
    needSupport: '¿Necesitas apoyo tú también? Empieza aquí',
  },
  ko: {
    shareText:
      '힘들 때 받을 수 있는 무료 도움: 나만의 계획, 마음을 가라앉히는 도구, 기도.',
    title: '후원해 주셔서 감사해요',
    subtitle:
      '후원 덕분에 다음에 도움이 필요한 사람도 HopeBegins를 무료로 쓸 수 있어요.',
    receipt:
      '이 후원 내역은 은행이나 결제 앱에 남아 있어요. 저희가 드리는 영수증이 필요하면 날짜와 금액(필리핀 페소 ₱)을 적어 connect@hopebegins.today로 편지해 주세요.',
    checking: '후원을 확인하는 중…',
    unsure: {
      title: '아직 후원이 보이지 않아요',
      text: '은행이나 결제 앱을 확인해 주세요. 돈이 빠져나갔다면 다시 후원하지 말고 connect@hopebegins.today로 편지해 주세요. 저희가 찾아볼게요.',
    },
    unpaid: {
      title: '후원이 완료되지 않았어요',
      text: '후원된 금액은 없어요. 계좌에서 돈이 빠져나갔다면 connect@hopebegins.today로 편지해 주세요.',
    },
    giveAgain: '후원 페이지로 돌아가기',
    know: '주변에 힘든 시간을 보내는 사람이 있나요? HopeBegins를 알려 주세요.',
    share: 'HopeBegins 공유하기',
    home: '홈으로 가기',
    copied: (url) => `링크를 복사했어요: ${url}`,
    needSupport: '나도 도움이 필요하다면 여기서 시작해 보세요',
  },
};

const noChange = () => () => {};

export default function DonationSuccessPage() {
  // PayMongo brings every giver back to this one address, so it speaks the
  // language they picked with the globe, or their phone's.
  const lang = useChosenLanguage();
  const t = noTl(copy, lang);
  const intl = isIntlLang(lang);
  // Links and the shared address follow, so words and pages agree.
  const local = (href: string) => localizeHref(href, lang);
  const url = intl ? `${SITE}${withLocale(lang, '/')}` : SITE;
  const [copied, setCopied] = useState(false);
  // undefined until the page is in the browser, null when no gift is known.
  const gift = useSyncExternalStore(
    noChange,
    givingService.current,
    () => undefined
  );
  const { state, asking } = useGiftState(gift ?? null, 20);

  const share = async () => {
    if (navigator.share) {
      await navigator
        .share({ title: 'HopeBegins', text: t.shareText, url })
        .catch(() => {});
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // Clipboard blocked: the link is shown on the page to copy by hand.
      setCopied(true);
    }
  };

  // Thanks only for a gift PayMongo says was paid.
  const paid = state === 'paid';
  const checking =
    !paid && (gift === undefined || (asking && state !== 'unpaid'));
  const said = paid
    ? { title: t.title, text: t.subtitle }
    : checking
      ? { title: t.checking, text: '' }
      : state === 'unpaid'
        ? t.unpaid
        : t.unsure;

  return (
    <div className="px-6 pt-6 pb-24" lang={intl ? lang : undefined}>
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl">
          {/* One heading through every state, so a screen reader says each. */}
          <div role="status">
            <OptionPageHeader title={said.title} subtitle={said.text} />
          </div>
          {!paid && !checking && (
            <Link href={local('/give-hope')} className={`mt-8 ${primaryClass}`}>
              {t.giveAgain}
            </Link>
          )}
          {paid && (
            <>
              <div className="mt-8 space-y-6 text-[#6E5F47]">
                <p>{t.receipt}</p>
                <div className="border-t border-[#E2DFDA] pt-6">
                  <p>{t.know}</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={share}
                      className={primaryClass}
                    >
                      {t.share}
                    </button>
                    <Link href={local('/')} className={secondaryClass}>
                      {t.home}
                    </Link>
                  </div>
                  {copied && (
                    <p className="mt-3 text-sm" role="status">
                      {t.copied(url)}
                    </p>
                  )}
                </div>
              </div>

              <Link
                href={local('/#start')}
                className="mt-8 inline-flex min-h-11 items-center font-poppins font-medium text-[#6E5F47] underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
              >
                {t.needSupport}
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
