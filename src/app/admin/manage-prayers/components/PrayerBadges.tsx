import { STATUS_CONFIG, CATEGORY_CONFIG } from '../constants';
import type { PrayerCategory, PrayerStatus } from '@/types/admin';

export function StatusBadge({ status }: { status: PrayerStatus }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <div
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full ${cfg?.bg}`}
    >
      <span className={cfg?.color}>{cfg?.icon}</span>
      <span
        className={`text-[10px] font-black uppercase tracking-widest ${cfg?.color}`}
      >
        {cfg?.label}
      </span>
    </div>
  );
}

/**
 * A request that mentions suicide or self-harm. The team reads it first and
 * follows the crisis steps in the guidelines.
 */
export function UrgentBadge() {
  return (
    <span
      title="Mentions suicide or self-harm. Read it first and follow the crisis steps."
      className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300"
    >
      Urgent
    </span>
  );
}

export function CategoryBadge({ category }: { category: PrayerCategory }) {
  const cfg = CATEGORY_CONFIG[category] ?? CATEGORY_CONFIG.OTHER;
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${cfg.bg} ${cfg.color} ${cfg.border}`}
    >
      {cfg.label}
    </span>
  );
}

export function OrganizationBadge({
  organizationName,
}: {
  organizationName?: string | null;
}) {
  if (!organizationName) {
    return (
      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-zinc-400">
        No Organization
      </span>
    );
  }

  return (
    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border border-sky-200 dark:border-sky-800 bg-sky-50 dark:bg-sky-900/20 text-sky-700 dark:text-sky-300 max-w-[220px] truncate">
      {organizationName}
    </span>
  );
}
