import type { Lang } from '@/lib/i18n';

/** The words on Hope's round button, the only part of the chat every page carries. */
export const LAUNCHER: Record<Lang, { label: string; aria: string }> = {
  en: { label: 'Hope', aria: 'Chat with Hope, your AI Coach' },
  tl: { label: 'Hope', aria: 'Kausapin si Hope, ang AI Coach mo' },
  fr: { label: 'Hope', aria: 'Parler avec Hope, ton coach IA' },
  de: { label: 'Hope', aria: 'Mit Hope schreiben, deinem KI-Coach' },
  es: { label: 'Hope', aria: 'Chatear con Hope, tu coach de IA' },
  ko: { label: 'Hope', aria: 'AI 코치 Hope와 이야기하기' },
};
