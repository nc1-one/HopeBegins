'use client';

import { useRef, useState } from 'react';
import { Download, Upload } from 'lucide-react';
import { secondaryClass } from '@/components/tools/toolStyles';
import {
  planBackup,
  readBackup,
  requestPersistentStorage,
  useSavedPlan,
} from '@/lib/actionPlanStore';
import { restoreCheckIns, type CheckIn } from '@/lib/checkIns';
import { savePlanKeepingSafetyPlan } from '@/lib/safetyPlanStore';
import { downloadFile } from '@/lib/download';
import type { FeelingLang } from '@/lib/feelingPages';
import type { PerLang } from '@/lib/i18n';
import { analyticsService } from '@/services/analyticsService';

/**
 * A backup of the check-ins for people without a plan; the plan's own
 * backup already holds them. It is the same file as the plan's backup, so
 * either page can bring it back. The file stays with the visitor and never
 * passes through HopeBegins.
 */

interface Copy {
  text: string;
  backup: string;
  restorePrompt: string;
  restore: string;
  restored: string;
  error: string;
}

const copy: PerLang<Copy> = {
  en: {
    text: 'Your check-ins are kept only on this phone. To keep them if you change phones, save a small backup file and keep it private.',
    backup: 'Back up my check-ins',
    restorePrompt: 'Have a backup of your check-ins?',
    restore: 'Restore from a backup',
    restored: 'Done. Your backup is back on this phone.',
    error: 'That file is not a HopeBegins backup.',
  },
  tl: {
    text: 'Sa phone na ito lang naka-save ang mga check-in mo. Para hindi mawala kung magpalit ka ng phone, mag-save ng maliit na backup file at huwag itong ipasa sa iba.',
    backup: 'I-back up ang mga check-in ko',
    restorePrompt: 'May backup ka ng mga check-in mo?',
    restore: 'Ibalik mula sa backup',
    restored: 'Tapos na. Naibalik na sa phone na ito ang backup mo.',
    error: 'Hindi HopeBegins backup ang file na iyan.',
  },
  fr: {
    text: 'Tes bilans restent seulement sur ce téléphone. Pour les garder si tu changes de téléphone, enregistre une petite sauvegarde et garde-la pour toi.',
    backup: 'Sauvegarder mes bilans',
    restorePrompt: 'Tu as une sauvegarde de tes bilans ?',
    restore: 'Restaurer depuis une sauvegarde',
    restored: 'C’est fait. Ta sauvegarde est de retour sur ce téléphone.',
    error: 'Ce fichier n’est pas une sauvegarde HopeBegins.',
  },
  de: {
    text: 'Deine Check-ins sind nur auf diesem Handy gespeichert. Damit sie bei einem neuen Handy nicht verloren gehen, speichere eine kleine Sicherungsdatei und behalte sie für dich.',
    backup: 'Meine Check-ins sichern',
    restorePrompt: 'Hast du eine Sicherung deiner Check-ins?',
    restore: 'Aus einer Sicherung wiederherstellen',
    restored: 'Erledigt. Deine Sicherung ist wieder auf diesem Handy.',
    error: 'Diese Datei ist keine HopeBegins-Sicherung.',
  },
  es: {
    text: 'Tus chequeos se guardan solo en este celular. Para no perderlos si cambias de celular, guarda un pequeño archivo de respaldo y mantenlo en privado.',
    backup: 'Respaldar mis chequeos',
    restorePrompt: '¿Tienes un respaldo de tus chequeos?',
    restore: 'Restaurar desde un respaldo',
    restored: 'Listo. Tu respaldo volvió a este celular.',
    error: 'Ese archivo no es un respaldo de HopeBegins.',
  },
  ko: {
    text: '체크인 기록은 이 휴대폰에만 저장돼요. 휴대폰을 바꿔도 잃지 않도록 작은 백업 파일을 저장해 두고, 다른 사람과 공유하지 마세요.',
    backup: '내 체크인 백업하기',
    restorePrompt: '체크인 백업 파일이 있나요?',
    restore: '백업에서 복원하기',
    restored: '완료됐어요. 백업을 이 휴대폰에 다시 불러왔어요.',
    error: '이 파일은 HopeBegins 백업이 아니에요.',
  },
};

/**
 * "Restore from a backup": brings back the check-ins in the file, and its
 * plan too when this phone has none. A plan already here is never replaced.
 */
export function RestoreCheckIns({
  lang,
  withPrompt = false,
  onRestored,
}: {
  lang: FeelingLang;
  withPrompt?: boolean;
  onRestored?: () => void;
}) {
  const t = copy[lang];
  const hasPlan = useSavedPlan() !== null;
  const inputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<'idle' | 'restored' | 'error'>('idle');

  const restore = async (file: File | undefined) => {
    if (!file) return;
    const backup = readBackup(await file.text());
    if (!backup) {
      setStatus('error');
      return;
    }
    analyticsService.recordClick('checkin_backup_restore');
    onRestored?.();
    restoreCheckIns(backup.checkIns);
    if (backup.plan && !hasPlan) savePlanKeepingSafetyPlan(backup.plan);
    requestPersistentStorage();
    setStatus('restored');
  };

  return (
    <div className="text-sm text-[#6E5F47]">
      {withPrompt && <span>{t.restorePrompt} </span>}
      <input
        ref={inputRef}
        type="file"
        accept=".json,application/json"
        className="hidden"
        onChange={(e) => {
          restore(e.target.files?.[0]);
          // So picking the same file again still works.
          e.target.value = '';
        }}
      />
      <button
        type="button"
        onClick={() => {
          setStatus('idle');
          inputRef.current?.click();
        }}
        className="inline-flex min-h-11 items-center gap-1.5 font-bold underline underline-offset-4 hover:text-[#5c4f3b]"
      >
        <Upload aria-hidden className="h-4 w-4" />
        {t.restore}
      </button>
      <p role="status" className="empty:hidden">
        {status === 'restored' ? t.restored : ''}
      </p>
      {status === 'error' && (
        <p role="alert" className="mt-1">
          {t.error}
        </p>
      )}
    </div>
  );
}

/**
 * Back up and restore, at the foot of the check-in, when there is no plan.
 * It stays after a restore brings a plan back, so the confirmation shows.
 */
export function CheckInBackup({
  lang,
  checkIns,
}: {
  lang: FeelingLang;
  checkIns: CheckIn[];
}) {
  const t = copy[lang];
  const plan = useSavedPlan();
  const [justRestored, setJustRestored] = useState(false);
  if (plan && !justRestored) return null;

  const download = () => {
    analyticsService.recordClick('checkin_backup_download');
    const date = new Date().toISOString().slice(0, 10);
    downloadFile(
      `hopebegins-${plan ? 'plan' : 'check-ins'}-${date}.json`,
      planBackup(plan, checkIns),
      'application/json'
    );
  };

  return (
    <section className="mt-8 border-t border-[#E2DFDA] pt-6 text-[#6E5F47]">
      <p className="text-sm leading-relaxed">{t.text}</p>
      <button
        type="button"
        onClick={download}
        className={`mt-3 ${secondaryClass}`}
      >
        <Download aria-hidden className="h-4 w-4" />
        {t.backup}
      </button>
      <div className="mt-2">
        <RestoreCheckIns lang={lang} onRestored={() => setJustRestored(true)} />
      </div>
    </section>
  );
}
