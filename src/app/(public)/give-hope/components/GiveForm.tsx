'use client';

import { chipClass, inputClass } from '@/components/tools/toolStyles';
import { primaryClass, secondaryClass } from '@/components/tools/toolStyles';
import {
  FOUNDER_QR,
  GIFT_AMOUNTS,
  LEAST_GIFT,
  MOST_GIFT,
  pesos,
  SOLICITATION_PERMIT,
  type GiftWay,
} from '@/lib/giving';
import { isIntlLang, noTl, type Lang, type PerLangNoTl } from '@/lib/i18n';
import { useGiveForm } from '../hooks/useGiveForm';
import { FounderGift } from './FounderGift';
import { GiftCode } from './GiftCode';

const EMAIL = 'connect@hopebegins.today';

const copy: PerLangNoTl<{
  title: string;
  amounts: string;
  other: string;
  /** The button for each way; the amount is empty until there is one. */
  give: Record<GiftWay, (amount: string) => string>;
  opening: string;
  note: string;
  /** Said only while that way is open. */
  code: string;
  card: string;
  badAmount: (least: string, most: string) => string;
  failed: string;
  asking: string;
  lost: string;
  again: string;
  closed: [string, string];
  permit: (number: string, until: string, area: string) => string;
}> = {
  en: {
    title: 'Give a gift',
    amounts: 'Choose an amount',
    other: 'Or type any amount, in pesos',
    give: {
      gcash: (amount) => `Give ${amount} with GCash`,
      paymaya: (amount) => `Give ${amount} with Maya`,
      qrph: (amount) => `Give ${amount} by QR code`,
      card: (amount) => `Give ${amount} by card`,
    },
    opening: 'Opening…',
    note: 'A one-time gift, with no sign-up. PayMongo handles the payment.',
    code: 'The QR code works with GCash, Maya and Philippine bank apps.',
    card: 'Cards are charged in Philippine pesos (₱). If yours is from another country, your bank converts the amount.',
    badAmount: (least, most) =>
      `Type an amount in whole pesos, from ${least} to ${most}.`,
    failed:
      'That way to give didn’t open. Nothing was taken. Try again, or pick another way.',
    asking: 'Getting the ways to give…',
    lost: 'The ways to give didn’t load. Check your connection.',
    again: 'Try again',
    closed: [
      'Online giving isn’t open yet. We’re setting up GCash, Maya and cards. To help before then, write to us at ',
      '.',
    ],
    permit: (number, until, area) =>
      `DSWD public solicitation permit ${number}, valid until ${until}, ${area}.`,
  },
  fr: {
    title: 'Faire un don',
    amounts: 'Choisis un montant',
    other: 'Ou écris le montant de ton choix, en pesos',
    give: {
      gcash: (amount) => `Donner ${amount} avec GCash`,
      paymaya: (amount) => `Donner ${amount} avec Maya`,
      qrph: (amount) => `Donner ${amount} par QR code`,
      card: (amount) => `Donner ${amount} par carte`,
    },
    opening: 'Ouverture…',
    note: 'Un don unique, sans inscription. PayMongo s’occupe du paiement.',
    code: 'Le QR code marche avec les applis des banques philippines, GCash et Maya.',
    card: 'Les cartes sont débitées en pesos philippins (₱). Ta banque convertit le montant.',
    badAmount: (least, most) =>
      `Écris un montant en pesos entiers, de ${least} à ${most}.`,
    failed:
      'Ce moyen de paiement ne s’est pas ouvert. Rien n’a été débité. Réessaie ou choisis un autre moyen.',
    asking: 'Chargement des moyens de paiement…',
    lost: 'Les moyens de paiement ne se sont pas chargés. Vérifie ta connexion.',
    again: 'Réessayer',
    closed: [
      'Les dons en ligne ne sont pas encore ouverts : nous préparons le paiement par carte. Pour aider d’ici là, écris-nous à ',
      '.',
    ],
    permit: (number, until, area) =>
      `Permis de collecte publique du DSWD ${number}, valable jusqu’au ${until}, ${area}.`,
  },
  de: {
    title: 'Spenden',
    amounts: 'Wähl einen Betrag',
    other: 'Oder gib einen eigenen Betrag ein, in Pesos',
    give: {
      gcash: (amount) => `${amount} mit GCash spenden`,
      paymaya: (amount) => `${amount} mit Maya spenden`,
      qrph: (amount) => `${amount} per QR-Code spenden`,
      card: (amount) => `${amount} per Karte spenden`,
    },
    opening: 'Wird geöffnet…',
    note: 'Eine einmalige Spende, ohne Anmeldung. PayMongo wickelt die Zahlung ab.',
    code: 'Der QR-Code geht mit GCash, Maya und philippinischen Bank-Apps.',
    card: 'Karten werden in philippinischen Pesos (₱) belastet. Deine Bank rechnet den Betrag um.',
    badAmount: (least, most) =>
      `Gib einen Betrag in ganzen Pesos ein, von ${least} bis ${most}.`,
    failed:
      'Dieser Zahlungsweg ließ sich nicht öffnen. Es wurde nichts abgebucht. Versuch es noch einmal oder wähl einen anderen Weg.',
    asking: 'Die Zahlungswege werden geladen…',
    lost: 'Die Zahlungswege wurden nicht geladen. Prüf deine Verbindung.',
    again: 'Noch einmal versuchen',
    closed: [
      'Online spenden geht noch nicht: Wir richten gerade die Kartenzahlung ein. Wenn du vorher helfen möchtest, schreib uns an ',
      '.',
    ],
    permit: (number, until, area) =>
      `Genehmigung des DSWD für öffentliche Spendenaufrufe ${number}, gültig bis ${until}, ${area}.`,
  },
  es: {
    title: 'Hacer una donación',
    amounts: 'Elige un monto',
    other: 'O escribe el monto que quieras, en pesos',
    give: {
      gcash: (amount) => `Donar ${amount} con GCash`,
      paymaya: (amount) => `Donar ${amount} con Maya`,
      qrph: (amount) => `Donar ${amount} con código QR`,
      card: (amount) => `Donar ${amount} con tarjeta`,
    },
    opening: 'Abriendo…',
    note: 'Una donación única, sin registrarte. PayMongo se encarga del pago.',
    code: 'El código QR funciona con GCash, Maya y apps de bancos filipinos.',
    card: 'Las tarjetas se cobran en pesos filipinos (₱). Tu banco convierte el monto.',
    badAmount: (least, most) =>
      `Escribe un monto en pesos enteros, de ${least} a ${most}.`,
    failed:
      'Esa forma de pago no se abrió. No se cobró nada. Inténtalo otra vez o elige otra forma.',
    asking: 'Cargando las formas de pago…',
    lost: 'Las formas de pago no cargaron. Revisa tu conexión.',
    again: 'Intentar otra vez',
    closed: [
      'Las donaciones en línea aún no están abiertas: estamos preparando el pago con tarjeta. Si quieres ayudar antes, escríbenos a ',
      '.',
    ],
    permit: (number, until, area) =>
      `Permiso de colecta pública del DSWD ${number}, válido hasta ${until}, ${area}.`,
  },
  ko: {
    title: '후원하기',
    amounts: '금액을 골라 주세요',
    other: '원하는 금액을 페소로 직접 적어도 돼요',
    give: {
      gcash: (amount) => `GCash로 ${amount} 후원하기`,
      paymaya: (amount) => `Maya로 ${amount} 후원하기`,
      qrph: (amount) => `QR 코드로 ${amount} 후원하기`,
      card: (amount) => `카드로 ${amount} 후원하기`,
    },
    opening: '여는 중…',
    note: '가입 없이 한 번만 후원해요. 결제는 PayMongo가 처리해요.',
    code: 'QR 코드는 GCash, Maya, 필리핀 은행 앱에서 쓸 수 있어요.',
    card: '카드는 필리핀 페소(₱)로 결제되고, 은행이 금액을 환산해요.',
    badAmount: (least, most) =>
      `${least}부터 ${most}까지, 소수점 없이 적어 주세요.`,
    failed:
      '이 방법이 열리지 않았어요. 결제된 금액은 없어요. 다시 해 보거나 다른 방법을 골라 주세요.',
    asking: '후원 방법을 불러오는 중…',
    lost: '후원 방법을 불러오지 못했어요. 인터넷 연결을 확인해 주세요.',
    again: '다시 해 보기',
    closed: [
      '아직 온라인 후원을 받지 않아요. 카드 결제를 준비하고 있어요. 그 전에 돕고 싶다면 이 주소로 편지해 주세요: ',
      '',
    ],
    permit: (number, until, area) =>
      `DSWD 공개 모금 허가 ${number}, ${until}까지 유효, ${area}.`,
  },
};

const focusOn = (element: HTMLElement | null) => element?.focus();

/**
 * The gift, in two taps: an amount, then the way. GCash and Maya open
 * straight from here; a card is typed on PayMongo's own page. We ask for no
 * name and no email.
 */
export function GiveForm({ lang }: { lang: Lang }) {
  const t = noTl(copy, lang);
  const form = useGiveForm(lang);
  const { ways, amount, problem, starting } = form;
  const shown = amount === null ? '' : pesos(amount, lang);
  // Readers of the four other languages pay by card first.
  const inOrder =
    ways && isIntlLang(lang)
      ? [...ways].sort((a, b) => Number(b === 'card') - Number(a === 'card'))
      : ways;

  return (
    <section
      id="gift"
      aria-labelledby="gift-title"
      className="min-w-0 scroll-mt-24 rounded-2xl border border-[#E6EBDD] bg-[#F7F9F3] p-5 text-[#6E5F47] sm:p-7"
    >
      <h2
        id="gift-title"
        tabIndex={-1}
        className="font-playfair text-3xl leading-none tracking-[-0.03em] focus:outline-none"
      >
        {t.title}
      </h2>

      {FOUNDER_QR && !isIntlLang(lang) && ways === undefined ? (
        // Not the amounts: the founder's own way may be the one that opens.
        <p role="status" className="mt-4 min-h-[420px]">
          {t.asking}
        </p>
      ) : FOUNDER_QR && !isIntlLang(lang) && ways?.length === 0 ? (
        <FounderGift qr={FOUNDER_QR} />
      ) : inOrder?.length === 0 ? (
        <p className="mt-4 leading-relaxed">
          {t.closed[0]}
          <a
            href={`mailto:${EMAIL}`}
            className="font-semibold underline underline-offset-4"
          >
            {EMAIL}
          </a>
          {t.closed[1]}
        </p>
      ) : inOrder === null ? (
        <div className="mt-4" role="alert">
          <p className="leading-relaxed">{t.lost}</p>
          <button
            type="button"
            onClick={form.askAgain}
            className={`mt-4 ${secondaryClass}`}
          >
            {t.again}
          </button>
        </div>
      ) : form.code ? (
        <GiftCode {...form.code} lang={lang} onClose={form.closeCode} />
      ) : (
        <>
          <fieldset className="mt-5">
            <legend className="font-poppins font-semibold">{t.amounts}</legend>
            <div className="mt-3 grid grid-cols-2 gap-2 min-[360px]:grid-cols-4">
              {GIFT_AMOUNTS.map((one) => (
                <button
                  key={one}
                  type="button"
                  aria-pressed={form.picked === one}
                  onClick={() => form.pick(one)}
                  className={`${chipClass} justify-center px-0! text-base! tabular-nums`}
                >
                  {pesos(one, lang)}
                </button>
              ))}
            </div>
            <label htmlFor="gift-amount" className="mt-4 block text-sm">
              {t.other}
            </label>
            <input
              id="gift-amount"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              maxLength={12}
              value={form.typed}
              onChange={(event) => form.type(event.target.value)}
              aria-invalid={problem === 'amount'}
              aria-describedby={
                problem === 'amount' ? 'gift-problem' : undefined
              }
              className={`mt-1 text-base ${inputClass}`}
            />
          </fieldset>
          {problem === 'amount' && (
            <p
              id="gift-problem"
              role="alert"
              className="mt-3 text-sm font-medium leading-relaxed text-[#9B3B2E]"
            >
              {t.badAmount(pesos(LEAST_GIFT, lang), pesos(MOST_GIFT, lang))}
            </p>
          )}

          {inOrder ? (
            <div className="mt-5 grid gap-3">
              {inOrder.map((way, index) => (
                <button
                  key={way}
                  type="button"
                  disabled={starting !== null}
                  onClick={() => form.give(way)}
                  className={`w-full ${index === 0 ? primaryClass : secondaryClass} px-3!`}
                >
                  {starting === way
                    ? t.opening
                    : t.give[way](shown).replace(/ {2,}/g, ' ')}
                </button>
              ))}
            </div>
          ) : (
            <p role="status" className="mt-5 min-h-[228px] text-sm">
              {t.asking}
            </p>
          )}
          {problem === 'start' && (
            // By the buttons, and brought into view on a small phone.
            <p
              ref={focusOn}
              tabIndex={-1}
              role="alert"
              className="mt-3 text-sm font-medium leading-relaxed text-[#9B3B2E] focus:outline-none"
            >
              {t.failed}
            </p>
          )}
          <p className="mt-4 text-sm leading-relaxed">
            {t.note}
            {inOrder?.includes('qrph') && ` ${t.code}`}
            {inOrder?.includes('card') && ` ${t.card}`}
          </p>
        </>
      )}
      {SOLICITATION_PERMIT && (
        <p className="mt-4 text-sm leading-relaxed">
          {t.permit(
            SOLICITATION_PERMIT.number,
            SOLICITATION_PERMIT.validUntil,
            SOLICITATION_PERMIT.area
          )}
        </p>
      )}
    </section>
  );
}
