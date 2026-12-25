'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

/*
 * Saving and sharing a picture drawn on the phone, for the New Year pages
 * (/2027 and /hopeful2027).
 */

/** Facebook, Messenger, Instagram and TikTok open links in their own browser, where saving a file does nothing. */
export const isInApp = () =>
  /FBAN|FBAV|FB_IAB|Instagram|Messenger|musical_ly|TikTok|Line\//i.test(
    navigator.userAgent
  );
export const isApple = () => /iPhone|iPad|iPod/.test(navigator.userAgent);

export interface Picture {
  blob: Blob;
  url: string;
}

/** Draws again when what's in the picture changes, so it's ready to share. */
export function usePicture(
  details: string,
  src: string,
  draw: (details: string, src: string) => Promise<Blob | null>
) {
  const [picture, setPicture] = useState<Picture>();
  useEffect(() => {
    let isCurrent = true;
    let url = '';
    draw(details, src).then((blob) => {
      if (!blob || !isCurrent) return;
      url = URL.createObjectURL(blob);
      setPicture({ blob, url });
    });
    return () => {
      isCurrent = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [details, src, draw]);
  return picture;
}

/** Opens the phone's own share sheet. Closing it is fine too. */
export const openSheet = (data: ShareData) =>
  navigator.share(data).catch(() => {});

/** The picture on its own, to screenshot where files can't be saved. */
export function FullScreen({
  url,
  onClose,
}: {
  url: string;
  onClose: () => void;
}) {
  const [showTip, setShowTip] = useState(true);
  useEffect(() => {
    const id = window.setTimeout(() => setShowTip(false), 3500);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(id);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return createPortal(
    <button
      type="button"
      autoFocus
      onClick={onClose}
      aria-label="Close the full-screen picture"
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[#aec488] focus:outline-none"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={url} alt="" className="h-dvh w-full object-contain" />
      <span
        role="status"
        className={`absolute inset-x-6 top-8 rounded-xl bg-[#5c4f3b] px-5 py-4 text-center font-poppins font-bold text-white transition-opacity duration-300 ${
          showTip ? '' : 'opacity-0'
        }`}
      >
        Take a screenshot when this note fades. Tap anywhere to close.
      </span>
    </button>,
    document.body
  );
}
