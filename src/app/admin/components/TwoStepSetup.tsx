'use client';

import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import {
  Check,
  Copy,
  Download,
  KeyRound,
  Loader2,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { adminService } from '@/services/adminService';
import {
  errorStatus,
  formatSetupKey,
  signInErrorMessage,
  toAppCode,
} from '@/lib/twoStep';
import type { TwoStepConfirmResult, TwoStepSetupKey } from '@/types/admin';

interface Props {
  /** The setup ticket from signing in. Without it, the signed-in admin. */
  ticket?: string;
  /** After the recovery codes are saved. */
  onDone: (result: TwoStepConfirmResult) => void;
  /** The ticket ran out: back to the password. */
  onExpired?: () => void;
  /** Words on the last button. */
  doneLabel?: string;
}

const labelClass =
  'text-[10px] font-bold uppercase tracking-widest text-zinc-600 dark:text-zinc-400 ml-1';
const inputClass =
  'h-12 bg-zinc-50/50 dark:bg-zinc-950/50 border-zinc-200 dark:border-zinc-800 focus:border-brand focus:ring-brand/20 rounded-xl';
const primaryButton =
  'w-full h-12 bg-brand hover:bg-brand-hover text-brand-foreground font-black text-xs uppercase tracking-widest rounded-xl';

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/**
 * Turning on two-step sign-in: a setup key for the authenticator app, the
 * first code to confirm it, then the recovery codes, shown once.
 */
export function TwoStepSetup({
  ticket,
  onDone,
  onExpired,
  doneLabel = 'Done',
}: Props) {
  const [setupKey, setSetupKey] = useState<TwoStepSetupKey | null>(null);
  const [code, setCode] = useState('');
  const [result, setResult] = useState<TwoStepConfirmResult | null>(null);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState<'key' | 'codes' | null>(null);
  const [error, setError] = useState<string | null>(null);

  const showError = (err: unknown, fallback: string) => {
    if (ticket && errorStatus(err) === 401) {
      onExpired?.();
      return;
    }
    setError(signInErrorMessage(err, fallback));
  };

  const start = useMutation({
    mutationFn: () => adminService.startTwoStepSetup(ticket),
    onSuccess: (key) => {
      setSetupKey(key);
      setCode('');
      setError(null);
    },
    onError: (err) => showError(err, "Couldn't start setup. Please try again."),
  });

  const confirm = useMutation({
    mutationFn: () => adminService.confirmTwoStepSetup(code, ticket),
    onSuccess: (confirmed) => {
      setResult(confirmed);
      setError(null);
    },
    onError: (err) =>
      showError(
        err,
        "That code didn't work. Check the key in your app and try the newest code."
      ),
  });

  const copy = async (what: 'key' | 'codes', text: string) => {
    if (await copyText(text)) setCopied(what);
  };

  const downloadCodes = (codes: string[], account: string) => {
    const text = [
      `HopeBegins recovery codes for ${account}`,
      'Each code signs you in once, instead of the code from your app.',
      '',
      ...codes,
      '',
    ].join('\n');
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'hopebegins-recovery-codes.txt';
    link.click();
    // Some browsers read the file after click() returns.
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const errorBox = error && (
    <p
      role="alert"
      className="p-3 rounded-xl bg-rose-50 dark:bg-rose-900/20 border border-rose-100 dark:border-rose-800 text-rose-600 dark:text-rose-400 text-sm font-medium"
    >
      {error}
    </p>
  );

  // ── 3. The recovery codes, shown once ──
  if (result) {
    const account = setupKey?.account ?? '';
    return (
      <div className="space-y-5">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <div>
            <h3 className="font-bold">Two-step sign-in is on.</h3>
            <p className="mt-1 text-sm text-zinc-500 font-medium">
              Save these recovery codes. If you lose your phone, each one signs
              you in once. Keep them somewhere safe, like a password manager.
              You won&apos;t see them again.
            </p>
          </div>
        </div>
        <ul
          aria-label="Recovery codes"
          className="grid grid-cols-2 gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-4 font-mono text-sm"
        >
          {result.recovery_codes.map((recoveryCode) => (
            <li key={recoveryCode} className="text-center tracking-wider">
              {recoveryCode}
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            onClick={() => copy('codes', result.recovery_codes.join('\n'))}
            className="h-11 flex-1 rounded-xl font-bold text-xs"
          >
            {copied === 'codes' ? <Check /> : <Copy />}
            {copied === 'codes' ? 'Copied' : 'Copy codes'}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => downloadCodes(result.recovery_codes, account)}
            className="h-11 flex-1 rounded-xl font-bold text-xs"
          >
            <Download />
            Download codes
          </Button>
        </div>
        <label className="flex items-center gap-3 text-sm font-medium">
          <input
            type="checkbox"
            checked={saved}
            onChange={(event) => setSaved(event.target.checked)}
            className="h-5 w-5 accent-brand"
          />
          I saved my recovery codes
        </label>
        <Button
          type="button"
          disabled={!saved}
          onClick={() => onDone(result)}
          className={primaryButton}
        >
          {doneLabel}
        </Button>
      </div>
    );
  }

  // ── 2. The key for the app, and the first code ──
  if (setupKey) {
    return (
      <form
        className="space-y-5"
        onSubmit={(event) => {
          event.preventDefault();
          if (code.length === 6) confirm.mutate();
        }}
      >
        <ol className="space-y-4 text-sm font-medium text-zinc-600 dark:text-zinc-300">
          <li className="flex gap-3">
            <Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            <span>
              Open an authenticator app on your phone, such as Google
              Authenticator, Microsoft Authenticator or 1Password.
            </span>
          </li>
          <li className="flex gap-3">
            <KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            <div className="min-w-0 flex-1 space-y-2">
              <span>
                Add an account, choose to enter a setup key, and type this key.
                Choose time-based if the app asks.
              </span>
              <div className="flex items-center gap-2">
                <code className="min-w-0 flex-1 break-all rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3 py-2 font-mono text-sm tracking-wider text-zinc-900 dark:text-zinc-100">
                  {formatSetupKey(setupKey.secret)}
                </code>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => copy('key', setupKey.secret)}
                  aria-label="Copy the setup key"
                  className="h-10 rounded-xl text-xs font-bold"
                >
                  {copied === 'key' ? <Check /> : <Copy />}
                  {copied === 'key' ? 'Copied' : 'Copy'}
                </Button>
              </div>
              <p className="text-xs text-zinc-500">
                Account: {setupKey.account}.{' '}
                <a
                  href={setupKey.otpauth_url}
                  className="font-bold text-brand underline underline-offset-2"
                >
                  On this phone? Open it in your app
                </a>
              </p>
            </div>
          </li>
        </ol>

        <div className="space-y-2">
          <label htmlFor="two-step-setup-code" className={labelClass}>
            6-digit code from the app
          </label>
          <Input
            id="two-step-setup-code"
            value={code}
            onChange={(event) => setCode(toAppCode(event.target.value))}
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]*"
            className={`${inputClass} text-center font-mono text-lg tracking-[0.4em]`}
          />
        </div>
        {errorBox}
        <Button
          type="submit"
          disabled={code.length !== 6 || confirm.isPending}
          className={primaryButton}
        >
          {confirm.isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            'Turn on two-step sign-in'
          )}
        </Button>
      </form>
    );
  }

  // ── 1. What it is ──
  return (
    <div className="space-y-5">
      <p className="text-sm font-medium text-zinc-500">
        Each time you sign in, you&apos;ll also type a 6-digit code from an app
        on your phone. Then your password alone can&apos;t open the admin area.
        It takes about two minutes.
      </p>
      {errorBox}
      <Button
        type="button"
        onClick={() => start.mutate()}
        disabled={start.isPending}
        className={primaryButton}
      >
        {start.isPending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          'Set up two-step sign-in'
        )}
      </Button>
    </div>
  );
}
