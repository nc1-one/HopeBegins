'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { secondaryClass } from '@/components/tools/toolStyles';
import { pesos } from '@/lib/giving';
import { noTl, type Lang, type PerLangNoTl } from '@/lib/i18n';
import { givingService, type OpenCode } from '@/services/givingService';
import { useGiftState } from '../hooks/useGiftState';

const copy: PerLangNoTl<{
  scan: (amount: string) => string;
  alt: (amount: string) => string;
  same: string;
  waiting: string;
  ended: string;
  /** The time is up and no answer says whether it was paid. */
  unsure: string;
  other: string;
}> = {
  en: {
    scan: (amount) =>
      `Scan this with GCash, Maya or your bank app. The ${amount} is already in the code.`,
    alt: (amount) => `QR code to give ${amount}`,
    same: 'Giving on this phone? Take a screenshot of the code, then upload it where your app scans QR codes.',
    waiting: 'Keep this page open. It changes once your gift arrives.',
    ended: 'This code can’t be paid any more. Go back to make a new one.',
    unsure:
      'We can’t see your gift yet. If the money was taken, don’t give again: write to connect@hopebegins.today and we’ll look for it.',
    other: 'Back to the ways to give',
  },
  fr: {
    scan: (amount) =>
      `Scanne ce code avec GCash, Maya ou l’appli d’une banque philippine. Le montant de ${amount} est déjà dans le code.`,
    alt: (amount) => `QR code pour donner ${amount}`,
    same: 'Tu donnes depuis ce téléphone ? Fais une capture d’écran du code, puis importe-la là où ton appli scanne les QR codes.',
    waiting: 'Garde cette page ouverte. Elle change dès que ton don arrive.',
    ended:
      'Ce code ne peut plus être payé. Reviens en arrière pour en créer un nouveau.',
    unsure:
      'Nous ne voyons pas encore ton don. Si l’argent a été débité, ne redonne pas : écris à connect@hopebegins.today et nous chercherons.',
    other: 'Revenir aux moyens de paiement',
  },
  de: {
    scan: (amount) =>
      `Scann den Code mit GCash, Maya oder der App einer philippinischen Bank. Die ${amount} stehen schon im Code.`,
    alt: (amount) => `QR-Code, um ${amount} zu spenden`,
    same: 'Spendest du mit diesem Handy? Mach einen Screenshot vom Code und lade ihn in deiner App dort hoch, wo sie QR-Codes scannt.',
    waiting:
      'Lass diese Seite offen. Sie ändert sich, sobald deine Spende ankommt.',
    ended:
      'Dieser Code kann nicht mehr bezahlt werden. Geh zurück und erstell einen neuen.',
    unsure:
      'Wir sehen deine Spende noch nicht. Wenn das Geld abgebucht wurde, spende nicht noch einmal: Schreib an connect@hopebegins.today, und wir suchen danach.',
    other: 'Zurück zu den Zahlungswegen',
  },
  es: {
    scan: (amount) =>
      `Escanea este código con GCash, Maya o la app de un banco filipino. El monto de ${amount} ya está en el código.`,
    alt: (amount) => `Código QR para donar ${amount}`,
    same: '¿Donas desde este teléfono? Haz una captura del código y súbela donde tu app escanea códigos QR.',
    waiting: 'Deja esta página abierta. Cambia cuando llega tu donación.',
    ended: 'Este código ya no se puede pagar. Vuelve atrás para crear otro.',
    unsure:
      'Todavía no vemos tu donación. Si se cobró el dinero, no dones otra vez: escribe a connect@hopebegins.today y la buscaremos.',
    other: 'Volver a las formas de pago',
  },
  ko: {
    scan: (amount) =>
      `GCash, Maya 또는 필리핀 은행 앱으로 스캔해 주세요. ${amount}가 이미 코드에 들어 있어요.`,
    alt: (amount) => `${amount} 후원 QR 코드`,
    same: '이 휴대폰으로 후원하나요? 코드를 캡처한 다음, 앱의 QR 스캔 화면에서 그 사진을 올려 주세요.',
    waiting: '이 페이지를 열어 두세요. 후원이 도착하면 화면이 바뀌어요.',
    ended: '이 코드로는 더 이상 결제할 수 없어요. 돌아가서 새로 만들어 주세요.',
    unsure:
      '아직 후원이 보이지 않아요. 돈이 빠져나갔다면 다시 후원하지 말고 connect@hopebegins.today로 편지해 주세요. 저희가 찾아볼게요.',
    other: '후원 방법으로 돌아가기',
  },
};

/** A QR Ph code for one gift, and a wait for it to be paid. */
export function GiftCode({
  id,
  qr,
  amount,
  seconds,
  lang,
  onClose,
}: OpenCode & {
  lang: Lang;
  onClose: () => void;
}) {
  const t = noTl(copy, lang);
  const router = useRouter();
  const { state, asking } = useGiftState(id, seconds);
  const ended = state === 'unpaid' || !asking;
  const words = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    words.current?.focus();
  }, []);
  useEffect(() => {
    if (state !== 'paid') return;
    givingService.closeCode();
    router.push(`/give-hope/success?gift=${id}`);
  }, [state, router, id]);

  return (
    <div className="mt-4">
      <p
        ref={words}
        tabIndex={-1}
        className="leading-relaxed focus:outline-none"
      >
        {t.scan(pesos(amount, lang))}
      </p>
      {!ended && (
        // The picture is in the page already, so there is nothing to resize.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={qr}
          alt={t.alt(pesos(amount, lang))}
          width={280}
          height={280}
          className="mx-auto mt-5 h-auto w-full max-w-[280px] rounded-xl bg-white"
        />
      )}
      <p role="status" className="mt-5 text-sm font-medium leading-relaxed">
        {state === 'unpaid' ? t.ended : ended ? t.unsure : t.waiting}
      </p>
      {!ended && <p className="mt-2 text-sm leading-relaxed">{t.same}</p>}
      <button
        type="button"
        onClick={onClose}
        className={`mt-5 w-full ${secondaryClass}`}
      >
        {t.other}
      </button>
    </div>
  );
}
