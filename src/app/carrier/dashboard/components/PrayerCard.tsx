'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight,
  X,
  Heart,
  CheckCircle2,
  PlayCircle,
  ShieldAlert,
} from 'lucide-react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import type { Prayer } from '@/types/admin';

interface PrayerCardProps {
  prayer: Prayer;
  tab: 'available' | 'my-prayers' | 'completed';
  onStart?: (id: string) => void;
  onComplete?: (id: string, note?: string) => void;
  /** Marks the request urgent and emails the admin team. */
  onTellLeader?: (id: string) => Promise<unknown>;
  isLoading?: boolean;
}

/**
 * "Tell a leader": a carrier worried about the person they pray for asks
 * the admin team to look, after a short confirm step in the card.
 */
function TellALeader({
  prayer,
  onTellLeader,
}: {
  prayer: Prayer;
  onTellLeader: (id: string) => Promise<unknown>;
}) {
  const [step, setStep] = useState<'idle' | 'confirm' | 'sending' | 'failed'>(
    'idle'
  );
  const [told, setTold] = useState(Boolean(prayer.flagged_at));

  const tell = async () => {
    setStep('sending');
    try {
      await onTellLeader(prayer.id);
      setTold(true);
    } catch {
      setStep('failed');
    }
  };

  if (told) {
    return (
      <p
        role="status"
        className="flex items-start gap-3 rounded-2xl border border-[#b4c392]/30 bg-[#b4c392]/10 p-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
      >
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7f9a5a]" />
        <span>
          A leader has been told and will look at this request soon. Thank you
          for speaking up.
        </span>
      </p>
    );
  }

  if (step === 'idle') {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 p-4 dark:border-zinc-800">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Worried about this person? A leader can follow up.
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => setStep('confirm')}
          className="rounded-xl font-bold"
        >
          <ShieldAlert className="h-4 w-4" />
          Tell a leader
        </Button>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-labelledby={`tell-leader-${prayer.id}`}
      className="space-y-4 rounded-2xl border border-red-200 bg-red-50 p-4 dark:border-red-900/50 dark:bg-red-900/20"
    >
      <p
        id={`tell-leader-${prayer.id}`}
        className="text-sm leading-relaxed text-red-900 dark:text-red-200"
      >
        Tell a leader about this request? It will be marked urgent, and the
        admin team will get an email right away to look at it.
      </p>
      {step === 'failed' && (
        <p role="alert" className="text-sm font-bold text-red-800">
          That didn&apos;t go through. Check your connection and try again.
        </p>
      )}
      <div className="flex flex-wrap justify-end gap-3">
        <Button
          type="button"
          variant="ghost"
          onClick={() => setStep('idle')}
          disabled={step === 'sending'}
          className="rounded-xl font-bold"
        >
          Not now
        </Button>
        <Button
          type="button"
          onClick={tell}
          disabled={step === 'sending'}
          className="rounded-xl bg-red-700 font-bold text-white hover:bg-red-800"
        >
          {step === 'sending' ? 'Telling a leader…' : 'Yes, tell a leader'}
        </Button>
      </div>
    </div>
  );
}

export function PrayerCard({
  prayer,
  tab,
  onStart,
  onComplete,
  onTellLeader,
  isLoading,
}: PrayerCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [note, setNote] = useState('');
  // They ticked "Send me a short note of encouragement after": the note goes
  // in the email that tells them they were prayed for.
  const needsNote = prayer.wantsFollowUp && !note.trim();

  const getCategoryLabel = (cat: string) => {
    return cat.replace(/_/g, ' & ').toLowerCase();
  };

  return (
    <motion.div
      layout
      className={`group relative bg-white dark:bg-zinc-900 rounded-[2.5rem] border transition-all duration-500 ${
        isExpanded
          ? 'border-[#b4c392]/50 shadow-2xl shadow-[#b4c392]/10 ring-1 ring-[#b4c392]/20'
          : 'border-zinc-100 dark:border-zinc-800 hover:border-[#b4c392]/30 hover:shadow-xl hover:shadow-zinc-200/40 dark:hover:shadow-none'
      }`}
    >
      <div
        className="p-6 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start justify-between gap-6">
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-3 flex-wrap">
              <h3 className="text-xl font-black italic tracking-tighter text-zinc-900 dark:text-zinc-100 group-hover:text-[#b4c392] transition-colors">
                {prayer.isAnonymous || !prayer.shareFirstName
                  ? 'Anonymous'
                  : prayer.title}
              </h3>
              <span className="px-3 py-1 bg-[#b4c392]/10 text-[#b4c392] text-[10px] font-black uppercase tracking-widest rounded-full">
                {getCategoryLabel(prayer.category)}
              </span>
              {prayer.is_urgent && (
                <span className="px-3 py-1 bg-red-50 text-red-700 border border-red-200 text-[10px] font-black uppercase tracking-widest rounded-full">
                  Urgent
                </span>
              )}
            </div>
            <span className="text-[10px] font-bold text-zinc-400 flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-zinc-200" />
              {format(new Date(prayer.created_at), 'MMM d, yyyy')}
            </span>
          </div>

          <div className="flex items-center gap-4">
            {tab === 'available' && (
              <span className="text-[10px] font-black uppercase tracking-widest text-[#b4c392] bg-[#b4c392]/10 px-4 py-1.5 rounded-full whitespace-nowrap">
                Assigned
              </span>
            )}
            {tab === 'my-prayers' && (
              <span className="text-[10px] font-black uppercase tracking-widest text-[#f4a460] bg-[#f4a460]/10 px-4 py-1.5 rounded-full whitespace-nowrap">
                Lifting
              </span>
            )}
            <div
              className={`p-2 rounded-xl transition-all ${isExpanded ? 'bg-[#b4c392] text-white rotate-90' : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-400'}`}
            >
              {isExpanded ? (
                <X className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: 'circOut' }}
            className="border-t border-zinc-50 dark:border-zinc-800"
          >
            <div className="p-6 space-y-8 bg-zinc-50/30 dark:bg-zinc-900/30">
              {prayer.is_urgent && (
                <p className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-800">
                  {/* Urgent from Tell a leader, or from crisis words. */}
                  {prayer.flagged_at
                    ? 'This request is marked urgent, and the team has been told.'
                    : 'This request mentions thoughts of suicide or self-harm. The team has been told.'}{' '}
                  Pray for this person, and follow the crisis steps in the{' '}
                  <a
                    href="/guidelines"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold underline underline-offset-4"
                  >
                    Hope Carrier guidelines
                  </a>
                  .
                </p>
              )}
              <div className="p-6 bg-[#b4c392]/5 rounded-[2rem] border border-[#b4c392]/10 text-zinc-700 dark:text-zinc-300 font-medium leading-loose italic relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Heart className="h-20 w-20 text-[#b4c392]" />
                </div>
                &ldquo;{prayer.content}&rdquo;
              </div>

              {tab === 'available' && (
                <div className="flex justify-end">
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      onStart?.(prayer.id);
                    }}
                    disabled={isLoading}
                    className="h-14 px-12 bg-[#b4c392] hover:bg-[#a3b281] text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-[#b4c392]/20 transition-all active:scale-95 flex items-center gap-3"
                  >
                    <PlayCircle className="w-4 h-4" />
                    {/* Their name only if they chose to share it. */}
                    Start Praying for{' '}
                    {prayer.isAnonymous || !prayer.shareFirstName
                      ? 'this request'
                      : prayer.title}
                  </Button>
                </div>
              )}

              {tab === 'my-prayers' && (
                <div className="space-y-6">
                  {prayer.wantsFollowUp && (
                    <div className="space-y-3">
                      <label
                        htmlFor={`note-${prayer.id}`}
                        className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 ml-2"
                      >
                        They asked for a short note of encouragement
                      </label>
                      <p
                        id={`note-help-${prayer.id}`}
                        className="ml-2 text-xs text-zinc-500"
                      >
                        It goes in the email that tells them you prayed, so
                        write it before you tap Mark as Prayed.
                      </p>
                      <Textarea
                        id={`note-${prayer.id}`}
                        aria-describedby={`note-help-${prayer.id}`}
                        placeholder="A word of encouragement for them..."
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        className="min-h-[120px] bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 rounded-2xl focus:ring-[#b4c392]/20 focus:border-[#b4c392] font-medium p-6"
                      />
                    </div>
                  )}
                  <div className="flex justify-end">
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        onComplete?.(prayer.id, note);
                      }}
                      disabled={isLoading || needsNote}
                      className="h-14 px-12 bg-[#b4c392] hover:bg-[#a3b281] text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-[#b4c392]/20 transition-all active:scale-95 flex items-center gap-3"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Mark as Prayed
                    </Button>
                  </div>
                </div>
              )}

              {tab === 'completed' && prayer.responses?.length > 0 && (
                <div className="space-y-4">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 ml-2">
                    Your Response
                  </p>
                  {prayer.responses.map((resp: any) => (
                    <div
                      key={resp.id}
                      className="p-6 bg-white dark:bg-zinc-950 rounded-2xl border border-zinc-100 dark:border-zinc-800 font-medium text-zinc-600 dark:text-zinc-400 italic"
                    >
                      {resp.content}
                    </div>
                  ))}
                </div>
              )}

              {onTellLeader && (
                <TellALeader prayer={prayer} onTellLeader={onTellLeader} />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
