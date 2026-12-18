import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

/**
 * Accessible modal dialog with Escape-to-close, body scroll lock,
 * initial focus, and focus restoration on close.
 */
export function AccessibleModal({
  isOpen,
  onClose,
  title,
  eyebrow,
  children,
  maxWidth = 'max-w-3xl',
}) {
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#050812]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="accessible-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative w-full ${maxWidth} max-h-[88vh] overflow-y-auto rounded-[20px] bg-[#FFFFFF] text-[#111827] border border-[#DCE2EF] shadow-2xl`}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5 bg-[#FFFFFF]/95 backdrop-blur border-b border-[#DCE2EF]">
          <div>
            {eyebrow && (
              <p className="text-tech-label text-[#4338CA] mb-1">{eyebrow}</p>
            )}
            <h3
              id="accessible-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#111827]"
            >
              {title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[10px] border border-[#DCE2EF] bg-[#F7F8FC] text-[#111827] hover:bg-[#EEF0FF] transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">{children}</div>
      </div>
    </div>
  );
}
