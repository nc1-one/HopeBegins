'use client';

import { useRef } from 'react';
import { ChevronsRight } from 'lucide-react';
import styles from './calendar.module.css';

const KNOB = 56;

/**
 * Slide it across and the page peels with your finger; past halfway it
 * tears. It is also a plain button, so a tap or the keyboard tears it too.
 */
export function SlideToTear({
  onPeel,
  onTear,
  className,
}: {
  /** How far across, 0 to 1. Goes back to 0 when they let go early. */
  onPeel: (far: number) => void;
  onTear: () => void;
  className: string;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ x: number; far: number; isSliding: boolean }>(null);
  const skipClick = useRef(false);

  const show = (far: number) => {
    buttonRef.current?.style.setProperty('--far', String(far));
    onPeel(far);
  };
  const stop = () => {
    buttonRef.current?.removeAttribute('data-sliding');
    drag.current = null;
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        drag.current = { x: event.clientX, far: 0, isSliding: false };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        const now = drag.current;
        const button = buttonRef.current;
        if (!now || !button) return;
        const moved = event.clientX - now.x;
        if (!now.isSliding && Math.abs(moved) < 8) return;
        now.isSliding = true;
        button.setAttribute('data-sliding', '');
        const far = moved / (button.offsetWidth - KNOB);
        now.far = Math.min(Math.max(far, 0), 1);
        show(now.far);
      }}
      onPointerUp={() => {
        const now = drag.current;
        stop();
        if (!now?.isSliding) return;
        skipClick.current = true;
        // The click that follows a drag comes right after this.
        window.setTimeout(() => (skipClick.current = false), 60);
        if (now.far > 0.5) onTear();
        else show(0);
      }}
      onPointerCancel={() => {
        if (drag.current?.isSliding) show(0);
        stop();
      }}
      onClick={() => {
        if (!skipClick.current) onTear();
      }}
      className={`${styles.slide} ${className}`}
    >
      <span aria-hidden className={styles.knob}>
        <ChevronsRight className="h-6 w-6" />
      </span>
      <span className="pl-12">Slide to tear off 2026</span>
    </button>
  );
}
