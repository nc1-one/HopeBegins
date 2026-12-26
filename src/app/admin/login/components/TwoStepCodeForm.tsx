'use client';

import { useState } from 'react';
import { AlertCircle, ArrowLeft, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toAppCode } from '@/lib/twoStep';

interface Props {
  onSubmit: (code: string) => void;
  onBack: () => void;
  isSubmitting: boolean;
  error: string | null;
}

/** Step two of signing in: the code from the app, or a recovery code. */
export function TwoStepCodeForm({
  onSubmit,
  onBack,
  isSubmitting,
  error,
}: Props) {
  const [useRecoveryCode, setUseRecoveryCode] = useState(false);
  const [code, setCode] = useState('');

  const ready = useRecoveryCode
    ? code.replace(/[\s-]/g, '').length === 12
    : code.length === 6;

  return (
    <form
      className="space-y-5"
      onSubmit={(event) => {
        event.preventDefault();
        if (ready && !isSubmitting) onSubmit(code);
      }}
    >
      {error && (
        <div
          role="alert"
          className="p-4 rounded-xl bg-rose-50 dark:bg-rose-900/20 border border-rose-100 dark:border-rose-800 flex items-center gap-3 text-rose-600 dark:text-rose-400 text-sm font-medium"
        >
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <p>{error}</p>
        </div>
      )}

      <div className="space-y-2">
        <label
          htmlFor="two-step-code"
          className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 ml-1"
        >
          {useRecoveryCode ? 'Recovery code' : '6-digit code'}
        </label>
        {useRecoveryCode ? (
          <Input
            key="recovery"
            id="two-step-code"
            value={code}
            onChange={(event) => setCode(event.target.value.slice(0, 16))}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            autoFocus
            placeholder="xxxx-xxxx-xxxx"
            className="h-12 text-center font-mono text-lg tracking-widest bg-zinc-50/50 dark:bg-zinc-950/50 border-zinc-200 dark:border-zinc-800 focus:border-brand focus:ring-brand/20 rounded-xl"
          />
        ) : (
          <Input
            key="app"
            id="two-step-code"
            value={code}
            onChange={(event) => setCode(toAppCode(event.target.value))}
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]*"
            autoFocus
            className="h-12 text-center font-mono text-lg tracking-[0.4em] bg-zinc-50/50 dark:bg-zinc-950/50 border-zinc-200 dark:border-zinc-800 focus:border-brand focus:ring-brand/20 rounded-xl"
          />
        )}
      </div>

      <Button
        type="submit"
        disabled={!ready || isSubmitting}
        className="w-full h-12 bg-brand hover:bg-brand-hover text-brand-foreground font-black text-xs uppercase tracking-widest rounded-xl shadow-lg shadow-brand/10"
      >
        {isSubmitting ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          'Verify and sign in'
        )}
      </Button>

      <div className="flex flex-col items-center gap-3 text-sm">
        <button
          type="button"
          onClick={() => {
            setUseRecoveryCode(!useRecoveryCode);
            setCode('');
          }}
          className="font-bold text-brand hover:underline underline-offset-2"
        >
          {useRecoveryCode
            ? 'Use the code from my app'
            : 'Lost your phone? Use a recovery code'}
        </button>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 font-medium text-zinc-500 hover:text-brand"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to email and password
        </button>
      </div>
    </form>
  );
}
