'use client';

import { MotionConfig } from 'framer-motion';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  ShieldAlert,
  Radio,
  BarChart3,
  LogOut,
  Heart,
  Users,
  Menu,
  X,
  Building2,
  MousePointer2,
  UserCog,
  ShieldCheck,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { adminService } from '@/services/adminService';
import { clearStoredAuth } from '@/services/api';
import { useUserStore } from '@/store/useUserStore';
import { notify } from '@/lib/notifications';
import { AdminAuthGuard } from './components/AdminAuthGuard';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout: clearUserStore } = useUserStore();
  const queryClient = useQueryClient();
  const isSuperAdmin = (user as { role?: string } | null)?.role === 'admin';
  // The page the mobile menu was opened on: moving to another page, signing
  // out included, closes it.
  const [menuOpenOn, setMenuOpenOn] = useState<string | null>(null);
  const isMobileMenuOpen = menuOpenOn === pathname;
  const setIsMobileMenuOpen = (open: boolean) =>
    setMenuOpenOn(open ? pathname : null);
  const isLoginPage = pathname === '/admin/login';

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const logoutMutation = useMutation({
    mutationFn: () => {
      const accessToken = localStorage.getItem('adminToken') || '';
      const refreshToken = localStorage.getItem('adminRefreshToken') || '';
      return adminService.logout(accessToken, refreshToken);
    },
    onSuccess: () => {
      notify.success('Logged out successfully');
    },
    onError: (error: any) => {
      console.error('Logout error:', error);
    },
  });

  const handleLogout = () => {
    // Forget the sign-in and everything loaded with it, so the next person
    // to sign in on this device doesn't see the last one's prayers, team or
    // financials.
    const clearLocalAuth = () => {
      clearStoredAuth('admin');
      clearUserStore();
      queryClient.clear();
      setIsMobileMenuOpen(false);
      router.push('/admin/login');
    };

    const accessToken = localStorage.getItem('adminToken');
    const refreshToken = localStorage.getItem('adminRefreshToken');

    if (!accessToken || !refreshToken) {
      clearLocalAuth();
      return;
    }

    // Attempt server-side logout, but clear local state regardless
    logoutMutation.mutate(undefined, {
      onSettled: () => {
        clearLocalAuth();
      },
    });
  };

  const MENU_ITEMS = [
    { label: 'Overview', href: '/admin/dashboard', icon: LayoutDashboard },
    {
      label: 'Manage Prayers',
      href: '/admin/manage-prayers',
      icon: ShieldAlert,
    },
    {
      label: 'Organizations',
      href: '/admin/manage-organizations',
      icon: Building2,
    },
    { label: 'Manage Hopecasts', href: '/admin/manage-hopecasts', icon: Radio },
    {
      label: 'Manage Hope Carriers',
      href: '/admin/manage-carriers',
      icon: Heart,
    },
    {
      label: 'Daily Hope',
      href: '/admin/daily-hope',
      icon: Users,
    },
    {
      label: 'Hope Stories',
      href: '/admin/manage-stories',
      icon: Heart,
    },
    { label: 'Pop-outs', href: '/admin/manage-popouts', icon: MousePointer2 },
    {
      label: 'Financials',
      href: '/admin/donations',
      icon: BarChart3,
      superAdminOnly: true,
    },
    {
      label: 'Admin team',
      href: '/admin/team',
      icon: UserCog,
      superAdminOnly: true,
    },
    { label: 'Security', href: '/admin/security', icon: ShieldCheck },
  ].filter((item) => isSuperAdmin || !item.superAdminOnly);

  if (isLoginPage) {
    return <AdminAuthGuard>{children}</AdminAuthGuard>;
  }

  // Animations in the admin follow the phone's reduce-motion setting.
  return (
    <MotionConfig reducedMotion="user">
      <AdminAuthGuard>
        <div className="flex min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 font-dm-sans print:block print:min-h-0 print:bg-white">
          {/* ── Desktop Sidebar Overlay (Mobile) ── */}
          {isMobileMenuOpen && (
            <div
              className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm print:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
          )}

          {/* ── Sidebar ── */}
          <aside
            className={`fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-zinc-900 border-r flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static lg:h-screen print:hidden ${
              isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            <div className="p-6 flex items-center justify-between lg:justify-start gap-3">
              <h2 className="text-xl font-black italic tracking-tighter text-brand">
                Hope Admin
              </h2>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="lg:hidden p-2 rounded-xl text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 px-4 space-y-2">
              {MENU_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 text-sm font-bold tracking-tight rounded-2xl transition-all ${
                    pathname === item.href
                      ? 'bg-brand-muted text-brand'
                      : 'text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:text-brand'
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="p-6 border-t border-zinc-100 dark:border-zinc-800">
              <button
                onClick={handleLogout}
                disabled={logoutMutation.isPending}
                className="w-full bg-brand-muted/50 p-4 rounded-2xl flex items-center justify-between group cursor-pointer border border-brand/10 hover:bg-rose-50 dark:hover:bg-rose-900/10 hover:border-rose-200 dark:hover:border-rose-800 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-brand-muted/50 disabled:hover:border-brand/10"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-brand flex items-center justify-center text-brand-foreground font-black shadow-lg shadow-brand/20 group-hover:group-enabled:bg-rose-600 transition-colors">
                    {logoutMutation.isPending ? (
                      <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      'A'
                    )}
                  </div>
                  <div className="text-xs text-left">
                    <p className="font-bold text-zinc-800 dark:text-zinc-200 group-hover:group-enabled:text-rose-600 transition-colors">
                      {logoutMutation.isPending ? 'Logging out...' : 'Logout'}
                    </p>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                      {isSuperAdmin ? 'Super Admin' : 'Admin'}
                    </p>
                  </div>
                </div>
                {!logoutMutation.isPending && (
                  <LogOut className="h-4 w-4 text-zinc-400 group-hover:group-enabled:text-rose-600 transition-colors" />
                )}
              </button>
            </div>
          </aside>
          {/* Printing (the PDF report) shows the page alone, at full length. */}
          <main className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden print:block print:h-auto print:overflow-visible">
            {/* ── Mobile Header ── */}
            <header className="lg:hidden h-16 border-b bg-white dark:bg-zinc-900 px-4 flex items-center justify-between sticky top-0 z-30 print:hidden">
              <h2 className="text-lg font-black italic tracking-tighter text-brand">
                Hope Admin
              </h2>
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-2 rounded-xl text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-100 dark:border-zinc-800"
              >
                <Menu className="h-6 w-6" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto w-full print:overflow-visible">
              {children}
            </div>
          </main>
        </div>
      </AdminAuthGuard>
    </MotionConfig>
  );
}
