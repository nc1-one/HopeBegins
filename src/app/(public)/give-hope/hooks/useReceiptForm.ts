import { useEffect, useRef, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { readReceiptAmount } from '@/lib/giving';
import { smallPicture } from '@/lib/receiptPicture';
import { givingService } from '@/services/givingService';

const schema = z.object({
  amount: z.string().refine((typed) => readReceiptAmount(typed) !== null, {
    error: 'Type the amount on your receipt, such as 300 or 1,500.50.',
  }),
  name: z.string().trim().max(100, 'Use a shorter name.'),
  email: z.union([
    z.literal(''),
    z.email('Check the email address, or leave it empty.'),
  ]),
  website: z.string(),
});
type ReceiptFields = z.infer<typeof schema>;

const NO_PICTURE = 'Choose the picture of your receipt.';
const NOT_A_PICTURE =
  'That file didn’t open as a picture. Take a screenshot of the receipt and choose that.';

/** A giver's receipt: the picture, the amount and, if they like, who they are. */
export function useReceiptForm() {
  const form = useForm<ReceiptFields>({
    resolver: zodResolver(schema),
    defaultValues: { amount: '', name: '', email: '', website: '' },
  });
  const [picture, setPicture] = useState<{ blob: Blob; url: string } | null>(
    null
  );
  const [pictureProblem, setPictureProblem] = useState<string | null>(null);
  const [preparing, setPreparing] = useState(false);
  const latest = useRef(0);
  useEffect(() => {
    if (picture) return () => URL.revokeObjectURL(picture.url);
  }, [picture]);

  const sending = useMutation({
    mutationFn: givingService.sendReceipt,
    // With no signal, say so now; the default waits without a word.
    networkMode: 'always',
    onSuccess: () => {
      form.reset();
      setPicture(null);
    },
  });

  const choose = async (file: File | undefined) => {
    // Closing the picker without choosing keeps the picture there was.
    if (!file || sending.isPending) return;
    sending.reset();
    // A big photo takes a moment. The one chosen last is the one that counts.
    const mine = ++latest.current;
    setPicture(null);
    setPictureProblem(null);
    setPreparing(true);
    const blob = await smallPicture(file).catch(() => null);
    if (mine !== latest.current) return;
    setPreparing(false);
    if (blob) setPicture({ blob, url: URL.createObjectURL(blob) });
    else setPictureProblem(NOT_A_PICTURE);
  };

  const send = form.handleSubmit(({ amount, ...rest }) => {
    if (!picture) return;
    sending.mutate({
      ...rest,
      amount: readReceiptAmount(amount) ?? 0,
      picture: picture.blob,
    });
  });

  return {
    form,
    picture: picture?.url ?? null,
    pictureProblem,
    preparing,
    choose,
    onSubmit: (event: React.FormEvent) => {
      if (!picture) {
        event.preventDefault();
        setPictureProblem((problem) => problem ?? NO_PICTURE);
        document.getElementById('gift-receipt')?.focus();
        return;
      }
      void send(event);
    },
    isSending: sending.isPending,
    isSent: sending.isSuccess,
    /** Why it didn't go through, in words for the giver. */
    problem: sending.error?.message ?? null,
    another: sending.reset,
  };
}
