import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export default function Modal({ open, onClose, title, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    const previouslyFocused = document.activeElement;
    dialogRef.current?.querySelector('input, button')?.focus();

    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      previouslyFocused?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <button
        type="button"
        aria-label="Close dialog"
        onClick={onClose}
        className="absolute inset-0 bg-choc-950/40"
      />
      <div
        ref={dialogRef}
        className="relative w-full max-w-sm bg-cream-100 rounded-[26px] shadow-soft border border-choc-800/10 p-6 sm:p-7 animate-popIn"
      >
        <div className="flex items-center justify-between mb-5">
          <h2 id="modal-title" className="font-display text-xl text-choc-900">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-full flex items-center justify-center text-choc-700/60 hover:bg-blush-200/60 hover:text-choc-900 transition-colors"
          >
            <X size={17} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
