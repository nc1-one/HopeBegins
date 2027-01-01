import { Receipt } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Modal } from '@/components/ui/modal';
import type { Donation } from '@/types/admin';
import { useReceipt } from '../hooks/useReceipt';

interface ReceiptModalProps {
  donation: Donation;
  onDecide: (payload: Partial<Donation>) => void;
  onClose: () => void;
  isPending: boolean;
}

export function ReceiptModal({
  donation,
  onDecide,
  onClose,
  isPending,
}: ReceiptModalProps) {
  const receipt = useReceipt(donation);
  const inputClass =
    'h-12 rounded-2xl border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 text-base font-semibold';

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title={`Receipt from ${donation.name}`}
      description="Find this gift in your GCash history first. A screenshot can be edited, so the picture alone isn’t proof."
      icon={<Receipt className="h-6 w-6 text-brand" />}
    >
      <div className="space-y-5">
        {receipt.proof ? (
          <a
            href={receipt.proof.picture}
            download={`receipt-${donation.date}.jpg`}
            title="Save the picture"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={receipt.proof.picture}
              alt={`Receipt uploaded by ${donation.name}`}
              className="mx-auto w-full max-w-sm rounded-2xl border border-zinc-200 dark:border-zinc-800"
            />
          </a>
        ) : !donation.has_proof ? (
          <p className="text-sm">
            The picture was deleted after 12 months. The gift can still be
            checked against GCash.
          </p>
        ) : receipt.failed ? (
          <div role="alert" className="text-sm">
            <p>The picture didn’t load.</p>
            <Button
              type="button"
              variant="outline"
              onClick={receipt.tryAgain}
              className="mt-2 h-11 rounded-xl"
            >
              Try again
            </Button>
          </div>
        ) : (
          <p role="status" className="py-16 text-center text-sm text-zinc-500">
            Opening the picture…
          </p>
        )}

        {!!receipt.proof?.counted.length && (
          <div
            role="status"
            className="rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:bg-amber-900/20 dark:text-amber-200"
          >
            <p className="font-semibold">
              Already counted: ₱{donation.amount} from
            </p>
            <ul>
              {receipt.proof.counted.map((gift) => (
                <li key={gift.id}>
                  {gift.name}, {gift.date}
                </li>
              ))}
            </ul>
            <p className="mt-1">Make sure this isn’t the same gift.</p>
          </div>
        )}

        <p className="text-sm">
          The amount typed with it:{' '}
          <span className="font-semibold">₱{donation.amount}</span>
        </p>

        {donation.email && (
          <p className="text-sm wrap-anywhere">
            Email:{' '}
            <a
              href={`mailto:${encodeURIComponent(donation.email)}`}
              className="font-semibold underline underline-offset-4"
            >
              {donation.email}
            </a>
          </p>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-sm font-medium">
            <span className="block">Amount in GCash (₱)</span>
            <Input
              type="number"
              min="0.01"
              step="0.01"
              inputMode="decimal"
              value={receipt.amount}
              onChange={(event) => receipt.setAmount(event.target.value)}
              className={inputClass}
            />
          </label>
          <label className="space-y-2 text-sm font-medium">
            <span className="block">Day it arrived</span>
            <Input
              type="date"
              value={receipt.date}
              onChange={(event) => receipt.setDate(event.target.value)}
              className={inputClass}
            />
          </label>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row-reverse">
          <Button
            type="button"
            disabled={isPending || !receipt.found || !receipt.canDecide}
            onClick={() =>
              receipt.found &&
              onDecide({ ...receipt.found, status: 'COMPLETED' })
            }
            className="h-12 rounded-2xl bg-brand font-bold text-brand-foreground hover:bg-brand-hover sm:flex-1"
          >
            {donation.status === 'COMPLETED' ? 'Save' : 'Found it, count it'}
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={
              isPending || !receipt.canDecide || donation.status === 'FAILED'
            }
            onClick={() => onDecide({ status: 'FAILED' })}
            className="h-12 rounded-2xl font-bold sm:flex-1"
          >
            {donation.status === 'FAILED' ? 'Not received' : 'Not in GCash'}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
