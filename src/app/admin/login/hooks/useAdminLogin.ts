import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { adminService } from '@/services/adminService';
import { useUserStore } from '@/store/useUserStore';
import { notify } from '@/lib/notifications';
import { isAdminRole } from '@/lib/adminRoles';
import { errorStatus, signInErrorMessage } from '@/lib/twoStep';
import type {
  AdminLoginResult,
  AdminSessionUser,
  TwoStepConfirmResult,
} from '@/types/admin';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

type LoginSchema = z.infer<typeof loginSchema>;

/**
 * Where the sign-in is: the password, then (with two-step on) the code from
 * the authenticator app, or (when two-step is required and not set up yet)
 * the setup.
 */
export type LoginStage =
  | { step: 'password' }
  | { step: 'code'; ticket: string }
  | { step: 'setup'; ticket: string };

const TIMED_OUT = 'Your sign-in timed out. Please enter your password again.';

export function useAdminLogin() {
  const router = useRouter();
  const setUser = useUserStore((state) => state.setUser);
  const [stage, setStage] = useState<LoginStage>({ step: 'password' });
  // Shown above the password after going back to it.
  const [notice, setNotice] = useState<string | null>(null);

  const form = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const finishSignIn = (response: {
    access?: string;
    refresh?: string;
    user?: AdminSessionUser;
  }) => {
    // Robust handling of both direct and wrapped API responses
    const tokenData = (response as any).data || response;
    const accessToken = tokenData.access || tokenData.token;
    const refreshToken = tokenData.refresh;
    const userData = tokenData.user || tokenData;

    if (!isAdminRole(userData.role)) {
      notify.error(
        'Access Denied',
        'Only administrators can access this portal.'
      );
      return;
    }

    if (!accessToken) {
      notify.error('Sign-in failed', 'Please try again.');
      return;
    }

    if (typeof window !== 'undefined') {
      localStorage.setItem('adminToken', accessToken);
      localStorage.setItem('adminRefreshToken', refreshToken || '');
      localStorage.setItem('adminUser', JSON.stringify(userData));
    }

    setUser(userData);

    notify.success('Login Successful', 'Welcome back to the desk.');

    // Redirect to admin dashboard
    router.push('/admin/dashboard');
  };

  const mutation = useMutation({
    mutationFn: (data: LoginSchema) => adminService.login(data),
    onSuccess: (result: AdminLoginResult) => {
      setNotice(null);
      if ('two_step_required' in result) {
        setStage({ step: 'code', ticket: result.ticket });
        return;
      }
      if ('two_step_setup_required' in result) {
        setStage({ step: 'setup', ticket: result.ticket });
        return;
      }
      finishSignIn(result);
    },
    onError: (error: any) => {
      notify.error(
        'Login Failed',
        signInErrorMessage(error, 'Invalid credentials. Please try again.')
      );
      console.error('Login error:', error);
    },
  });

  const codeMutation = useMutation({
    mutationFn: (code: string) => {
      if (stage.step !== 'code') throw new Error(TIMED_OUT);
      return adminService.loginWithCode({ ticket: stage.ticket, code });
    },
    onSuccess: (result) => {
      finishSignIn(result);
      const left = result.recovery_codes_left;
      if (typeof left === 'number' && left <= 3) {
        notify.warning(
          left === 1 ? '1 recovery code left' : `${left} recovery codes left`,
          'To get new ones, turn two-step off and on again under Security.'
        );
      }
    },
    onError: (error: unknown) => {
      if (errorStatus(error) === 401) startOver(TIMED_OUT);
    },
  });

  const startOver = (message: string | null = null) => {
    setStage({ step: 'password' });
    setNotice(message);
    form.resetField('password');
    mutation.reset();
    codeMutation.reset();
  };

  const onSubmit = (data: LoginSchema) => {
    mutation.mutate(data);
  };

  return {
    form,
    onSubmit: form.handleSubmit(onSubmit),
    isSubmitting: mutation.isPending,
    error: mutation.error,
    notice,
    stage,
    submitCode: (code: string) => codeMutation.mutate(code),
    isCheckingCode: codeMutation.isPending,
    codeError: codeMutation.error
      ? signInErrorMessage(
          codeMutation.error,
          "That code didn't work. Please try again."
        )
      : null,
    finishSetup: (result: TwoStepConfirmResult) => finishSignIn(result),
    startOver,
    timedOut: () => startOver(TIMED_OUT),
  };
}
