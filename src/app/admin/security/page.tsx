'use client';

import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { format } from 'date-fns';
import {
  AlertCircle,
  Loader2,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { adminService } from '@/services/adminService';
import { notify } from '@/lib/notifications';
import { signInErrorMessage } from '@/lib/twoStep';
import type { TwoStepStatus } from '@/types/admin';
import { TwoStepSetup } from '../components/TwoStepSetup';

const twoStepKey = ['admin', 'two-step'];

/** Two-step sign-in for the signed-in admin: turn it on, or off. */
export default function SecurityPage() {
  const queryClient = useQueryClient();
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: twoStepKey,
    queryFn: adminService.getTwoStep,
  });
  const [offCode, setOffCode] = useState('');

  const turnOff = useMutation({
    mutationFn: () => adminService.turnOffTwoStep(offCode.trim()),
    onSuccess: (status) => {
      queryClient.setQueryData<TwoStepStatus>(twoStepKey, status);
      setOffCode('');
      notify.success('Two-step sign-in is off');
    },
    onError: (error) => {
      notify.error(
        "Couldn't turn it off",
        signInErrorMessage(error, 'Please try again.')
      );
    },
  });

  return (
    <div className="p-4 sm:p-8 lg:p-12 space-y-8 max-w-2xl">
      <header>
        <h1 className="text-3xl font-black italic tracking-tighter">
          Security
        </h1>
        <p className="mt-2 text-zinc-500 font-medium text-sm sm:text-base">
          The admin area holds prayer requests and people&apos;s details.
          Two-step sign-in keeps them safe even if someone learns your password.
        </p>
      </header>

      <Card className="border-none shadow-2xl bg-white dark:bg-zinc-900 p-6 space-y-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-black italic tracking-tighter uppercase">
            Two-step sign-in
          </h2>
          {data && (
            <span
              className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest ${
                data.enabled
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400'
                  : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300'
              }`}
            >
              {data.enabled ? 'On' : 'Off'}
            </span>
          )}
        </div>

        {isLoading && (
          <div className="flex items-center gap-2 text-sm text-zinc-500">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading
          </div>
        )}

        {isError && (
          <div className="flex items-center gap-3">
            <AlertCircle className="h-5 w-5 shrink-0 text-red-500" />
            <p className="flex-1 text-sm font-medium">
              Couldn&apos;t load your two-step setting.
            </p>
            <Button
              variant="outline"
              onClick={() => refetch()}
              className="h-10 rounded-xl font-bold text-xs"
            >
              <RefreshCw className="mr-2 h-4 w-4" /> Try again
            </Button>
          </div>
        )}

        {data && !data.enabled && (
          <>
            {data.required && (
              <div className="flex items-start gap-3 rounded-xl border border-amber-100 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20 p-4 text-sm font-medium text-amber-700 dark:text-amber-300">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                <p>
                  The admin team must use two-step sign-in. Set it up now, or
                  you&apos;ll be asked to the next time you sign in.
                </p>
              </div>
            )}
            <TwoStepSetup
              onDone={(result) => {
                queryClient.setQueryData<TwoStepStatus>(twoStepKey, {
                  enabled: result.enabled,
                  enabled_at: result.enabled_at,
                  recovery_codes_left: result.recovery_codes_left,
                  required: result.required,
                });
                notify.success('Two-step sign-in is on');
              }}
            />
          </>
        )}

        {data && data.enabled && (
          <>
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div className="text-sm font-medium text-zinc-600 dark:text-zinc-300 space-y-1">
                <p>
                  You sign in with your password and a code from your
                  authenticator app
                  {data.enabled_at
                    ? `, since ${format(new Date(data.enabled_at), 'd MMM yyyy')}`
                    : ''}
                  .
                </p>
                <p>
                  {data.recovery_codes_left === 1
                    ? '1 recovery code left.'
                    : `${data.recovery_codes_left} recovery codes left.`}{' '}
                  {data.recovery_codes_left <= 3 &&
                    'To get 8 new ones, turn two-step off and set it up again.'}
                </p>
              </div>
            </div>

            <form
              className="space-y-3 border-t border-zinc-100 dark:border-zinc-800 pt-5"
              onSubmit={(event) => {
                event.preventDefault();
                if (offCode.trim()) turnOff.mutate();
              }}
            >
              <h3 className="font-bold">Turn off two-step sign-in</h3>
              <p className="text-sm text-zinc-500 font-medium">
                For a new phone: turn it off here, then set it up again on the
                new phone.
                {data.required &&
                  " The team requires it, so you'll be asked to set it up again the next time you sign in."}
              </p>
              <label
                htmlFor="two-step-off-code"
                className="block text-[10px] font-bold uppercase tracking-widest text-zinc-600 dark:text-zinc-400 ml-1"
              >
                Current code from your app, or a recovery code
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Input
                  id="two-step-off-code"
                  value={offCode}
                  onChange={(event) =>
                    setOffCode(event.target.value.slice(0, 16))
                  }
                  autoComplete="one-time-code"
                  autoCapitalize="none"
                  spellCheck={false}
                  className="h-12 flex-1 font-mono tracking-widest bg-zinc-50/50 dark:bg-zinc-950/50 border-zinc-200 dark:border-zinc-800 rounded-xl"
                />
                <Button
                  type="submit"
                  variant="destructive"
                  disabled={!offCode.trim() || turnOff.isPending}
                  className="h-12 rounded-xl px-6 font-bold text-xs uppercase tracking-widest"
                >
                  {turnOff.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    'Turn off two-step'
                  )}
                </Button>
              </div>
            </form>
          </>
        )}
      </Card>
    </div>
  );
}
