'use client';

import { useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { MessageWords } from './toolWords';
import { analyticsService } from '@/services/analyticsService';

/** A ready-made message to send to one person the visitor trusts. */
export function MessageSomeone({
  words: t,
}: {
  /** Its words in the page's language (toolWords.ts). */
  words: MessageWords;
}) {
  const [copied, setCopied] = useState(false);
  const [manual, setManual] = useState(false);
  const messageRef = useRef<HTMLQuoteElement>(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(t.message);
      setCopied(true);
      analyticsService.recordClick('tool_message_copy');
    } catch {
      // Clipboard blocked: select the message so it can be copied by hand.
      const node = messageRef.current;
      const selection = window.getSelection();
      if (node && selection) {
        const range = document.createRange();
        range.selectNodeContents(node);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      setManual(true);
    }
  };

  return (
    <div className="rounded-2xl bg-[#EFF3E7] p-6">
      <p className="text-[#6E5F47]">{t.intro}</p>
      <blockquote
        ref={messageRef}
        className="mt-4 rounded-xl bg-white p-4 font-poppins text-[#6E5F47]"
      >
        {t.message}
      </blockquote>
      <button
        type="button"
        onClick={copy}
        className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-[#6E5F47] px-5 py-2.5 font-poppins font-bold text-white transition-colors hover:bg-[#5c4f3b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50"
      >
        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        {copied ? t.copied : t.copy}
      </button>
      {manual && !copied && (
        <p className="mt-2 text-sm text-[#6E5F47]" role="status">
          {t.manual}
        </p>
      )}
    </div>
  );
}
