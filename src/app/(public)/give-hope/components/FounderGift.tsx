'use client';

import { useState, type ReactNode } from 'react';
import { GENESIS_NAME, LEGAL_NAME } from '@/lib/founders';
import { FOUNDER_QR } from '@/lib/giving';
import { analyticsService } from '@/services/analyticsService';
import { givingService, type GiverTick } from '@/services/givingService';
import { ReceiptForm } from './ReceiptForm';
import { SaveCode } from './SaveCode';

const EMAIL = 'connect@hopebegins.today';

/**
 * Gifts to a founder's own GCash, until HopeBegins has its account. It says
 * whose account it is first, and the code shows only once the giver has
 * ticked that they know and that they give freely. English only: GCash is for people in the
 * Philippines, who read this page in English. Every promise here is the
 * founder's to keep: change the words if what happens changes.
 */
export function FounderGift({ qr }: { qr: NonNullable<typeof FOUNDER_QR> }) {
  // Phones often reload a page after a visit to GCash, and the giver comes
  // back to add a receipt. This part only ever draws in the browser.
  const [ticks, setTicks] = useState(() => ({
    whose: givingService.ticked('whose'),
    freely: givingService.ticked('freely'),
  }));
  const ready = ticks.whose && ticks.freely;

  const tick = (what: GiverTick, words: ReactNode) => (
    <label className="flex min-h-11 cursor-pointer items-start gap-3 rounded-xl border border-[#AEC488] bg-white p-4">
      <input
        type="checkbox"
        checked={ticks[what]}
        onChange={(event) => {
          const next = { ...ticks, [what]: event.target.checked };
          setTicks(next);
          givingService.keepTick(what, event.target.checked);
          if (next.whose && next.freely) {
            analyticsService.recordClick('give_way_founder');
          }
        }}
        className="mt-0.5 size-5 shrink-0 accent-[#6E5F47]"
      />
      <span>{words}</span>
    </label>
  );

  return (
    <div className="mt-4 leading-relaxed">
      <p className="font-semibold">
        For now, gifts go to the personal GCash account of {GENESIS_NAME},
        co-founder of HopeBegins.
      </p>
      <p className="mt-3">
        The HopeBegins bank account is still being set up. Until it’s ready:
      </p>
      <ul className="mt-3 list-disc space-y-2 pl-5">
        <li>Genesis writes down every gift and uses it only for HopeBegins.</li>
        <li>Whatever is left moves to the HopeBegins account once it opens.</li>
        <li>We can’t give an official receipt for tax purposes yet.</li>
      </ul>
      <p className="mt-3">
        Rather wait for the HopeBegins account? That’s completely fine.
      </p>

      <p className="mt-5 font-semibold">Tick both to see the QR code</p>
      <div className="mt-3 space-y-3">
        {tick(
          'whose',
          <>
            I understand that my gift goes to the personal GCash account of{' '}
            {GENESIS_NAME}, not to an account owned by {LEGAL_NAME}
          </>
        )}
        {tick(
          'freely',
          <>
            I want to support the ministry of HopeBegins. This is my own free
            gift, not a response to a public fundraising campaign
          </>
        )}
      </div>

      {/* Here from the start, so a screen reader says what the tick opens. */}
      <div role="status">
        {ready && (
          <div className="mt-5">
            {/* As it was saved from GCash: resizing could blur the code. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={qr.src}
              alt={`GCash QR code of ${GENESIS_NAME}`}
              width={qr.width}
              height={qr.height}
              className="mx-auto h-auto w-full max-w-[300px] rounded-xl bg-white"
            />
            <ol className="mt-5 list-decimal space-y-2 pl-5">
              <li>
                Scan the code in GCash, Maya or your bank’s app. On this phone,
                save it or take a screenshot first, then upload it where your
                app scans QR codes.
              </li>
              <li>
                Check the name. The code is labelled HopeBegins, and the account
                is Genesis’s own: GE****S A.
              </li>
              <li>
                Type any amount and send. Your app may add a small transfer fee.
              </li>
              <li>
                Take a screenshot of the receipt, then come back and add it
                below.
              </li>
            </ol>
          </div>
        )}
      </div>
      {ready && <SaveCode src={qr.src} />}
      {ready && <ReceiptForm />}
      <p className="mt-5 text-sm">
        Questions, or can’t add a receipt? Write to{' '}
        <a
          href={`mailto:${EMAIL}`}
          className="font-semibold underline underline-offset-4"
        >
          {EMAIL}
        </a>{' '}
        with the date and amount.
      </p>
    </div>
  );
}
