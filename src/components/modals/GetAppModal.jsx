import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import StoreButtons from '../ui/StoreButtons.jsx';

export default function GetAppModal({ open, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      // Keep keyboard focus inside the dialog
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll('a[href], button');
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[rgba(16,10,31,0.55)] p-4 backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="getapp-title"
        className="animate-modal-in relative w-full max-w-[620px] rounded-[32px] bg-white px-6 py-9 text-center shadow-[0_24px_80px_rgba(58,0,139,0.3)] sm:px-10 sm:py-10"
      >
        <button
          ref={closeRef}
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-lilac-soft text-[20px] text-primary-400 transition-colors hover:bg-lilac"
        >
          ×
        </button>
        <span className="eyebrow">Get the App</span>
        <h2 id="getapp-title" className="mt-4 text-[30px] leading-[1.2] tracking-[-1px] text-ink">
          Your Guide, <span className="serif-i text-grad">in your pocket.</span>
        </h2>
        <p className="mx-auto mt-3 max-w-[480px] text-[17px] leading-[26px] text-muted">
          Chat, call, or video with verified Listening, Counselling, and Astro Guides. Download Empathy to begin.
        </p>
        <div className="mt-6">
          <StoreButtons stacked />
        </div>
      </div>
    </div>,
    document.body,
  );
}
