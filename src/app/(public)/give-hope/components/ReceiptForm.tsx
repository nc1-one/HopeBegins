import { useRef, type ComponentProps } from 'react';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { primaryClass, secondaryClass } from '@/components/tools/toolStyles';
import { useReceiptForm } from '../hooks/useReceiptForm';

const fieldClass =
  'h-12 rounded-xl border-zinc-200 bg-white text-base text-[#6E5F47] focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40';
const problemClass = 'text-sm font-medium leading-relaxed text-[#9B3B2E]';

const focusOn = (element: HTMLElement | null) => element?.focus();

/**
 * Where a giver sends the receipt GCash showed them. It goes to Financials
 * in the admin panel and counts once the team has found the gift in GCash.
 */
export function ReceiptForm() {
  const again = useRef(false);
  const { form, picture, pictureProblem, preparing, ...receipt } =
    useReceiptForm();

  if (receipt.isSent) {
    return (
      <div
        ref={focusOn}
        tabIndex={-1}
        className="mt-6 scroll-mt-24 rounded-2xl border border-[#AEC488] bg-white p-5 focus:outline-none"
      >
        <p className="font-playfair text-2xl leading-none tracking-[-0.03em]">
          Thank you. Your receipt is in.
        </p>
        <p className="mt-3">
          We’ll look for your gift in GCash and count it once we find it. To
          correct something, send the same picture again.
        </p>
        <button
          type="button"
          onClick={() => {
            again.current = true;
            receipt.another();
          }}
          className={`mt-4 ${secondaryClass}`}
        >
          Send another receipt
        </button>
      </div>
    );
  }

  const textField = (
    name: 'amount' | 'name' | 'email',
    label: string,
    props: ComponentProps<typeof Input>
  ) => (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-base font-medium text-[#6E5F47]!">
            {label}
          </FormLabel>
          <FormControl>
            <Input className={fieldClass} {...props} {...field} />
          </FormControl>
          <FormMessage className={problemClass} />
        </FormItem>
      )}
    />
  );

  return (
    <Form {...form}>
      <form
        onSubmit={receipt.onSubmit}
        noValidate
        aria-labelledby="receipt-title"
        className="mt-6 space-y-5 border-t border-[#DFE7CF] pt-6"
      >
        <div>
          <h3
            id="receipt-title"
            // The button that was pressed is gone with the thank-you.
            ref={(heading) => {
              if (again.current) heading?.focus();
              if (heading) again.current = false;
            }}
            tabIndex={-1}
            className="scroll-mt-24 focus:outline-none font-playfair text-2xl leading-none tracking-[-0.03em]"
          >
            Sent it? Add your receipt
          </h3>
          <p className="mt-3">
            It’s optional, and it helps us match your gift in our record. Only
            the admins who handle gifts can open the picture, and we delete the
            picture after 12 months.{' '}
            <Link
              href="/privacy"
              target="_blank"
              className="underline underline-offset-4"
            >
              What we keep
            </Link>
          </p>
        </div>

        <div>
          {picture && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={picture}
              alt="The receipt you chose"
              className="mb-3 max-h-64 rounded-xl border border-[#DFE7CF] bg-white"
            />
          )}
          <input
            id="gift-receipt"
            type="file"
            accept="image/*"
            aria-describedby={pictureProblem ? 'receipt-problem' : undefined}
            aria-invalid={!!pictureProblem}
            disabled={receipt.isSending}
            onChange={(event) => {
              void receipt.choose(event.target.files?.[0]);
              // So the same file can be chosen again.
              event.target.value = '';
            }}
            className="peer sr-only"
          />
          <label
            htmlFor="gift-receipt"
            className={`w-full cursor-pointer peer-focus-visible:ring-4 peer-focus-visible:ring-[#91AFAA]/40 peer-disabled:cursor-not-allowed peer-disabled:opacity-50 ${secondaryClass}`}
          >
            <span aria-live="polite">
              {preparing
                ? 'Opening your picture…'
                : picture
                  ? 'Choose another picture'
                  : 'Choose your receipt'}
            </span>
          </label>
          {pictureProblem && (
            <p
              id="receipt-problem"
              role="alert"
              className={`mt-2 ${problemClass}`}
            >
              {pictureProblem}
            </p>
          )}
        </div>

        {textField('amount', 'Amount you sent, in pesos', {
          inputMode: 'decimal',
          autoComplete: 'off',
          maxLength: 12,
        })}
        {textField('name', 'Your name (optional)', {
          autoComplete: 'name',
          maxLength: 100,
        })}
        {textField('email', 'Email, in case we have a question (optional)', {
          type: 'email',
          autoComplete: 'email',
        })}

        {/* Left empty by people; filled in by spam bots. */}
        <div hidden>
          <input
            tabIndex={-1}
            autoComplete="off"
            aria-label="Your website"
            {...form.register('website')}
          />
        </div>

        <div>
          <button
            type="submit"
            disabled={receipt.isSending || preparing}
            className={`w-full ${primaryClass}`}
          >
            {receipt.isSending ? 'Sending…' : 'Send my receipt'}
          </button>
          {receipt.problem && (
            <p role="alert" className={`mt-3 ${problemClass}`}>
              {receipt.problem}
            </p>
          )}
        </div>
      </form>
    </Form>
  );
}
