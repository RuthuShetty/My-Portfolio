import React, { useEffect, useRef } from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function getFocusableElements(container) {
  if (!container) return [];
  return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
    (el) => !el.hasAttribute('disabled') && el.getClientRects().length > 0
  );
}

export function PixelModal({
  isOpen,
  onClose,
  triggerRef,
  initialFocusRef,
  ariaLabel,
  ariaLabelledBy,
  dialogClassName = '',
  children,
}) {
  const dialogRef = useRef(null);
  const lastFocusedRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      lastFocusedRef.current =
        triggerRef?.current ||
        (document.activeElement instanceof HTMLElement ? document.activeElement : null);

      const scrollY = window.scrollY;
      const prevHtmlOverflow = document.documentElement.style.overflow;
      const prevBodyOverflow = document.body.style.overflow;
      const prevBodyPosition = document.body.style.position;
      const prevBodyTop = document.body.style.top;
      const prevBodyWidth = document.body.style.width;

      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';

      const focusInitial = () => {
        if (initialFocusRef?.current) {
          initialFocusRef.current.focus();
          return;
        }
        const focusables = getFocusableElements(dialogRef.current);
        if (focusables.length > 0) {
          focusables[0].focus();
        } else {
          dialogRef.current?.focus();
        }
      };

      const rafId = window.requestAnimationFrame(focusInitial);

      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          onClose();
          return;
        }

        if (e.key === 'Tab') {
          const dialog = dialogRef.current;
          if (!dialog) return;

          const focusables = getFocusableElements(dialog);
          if (focusables.length === 0) {
            e.preventDefault();
            dialog.focus();
            return;
          }

          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          const active = document.activeElement;

          if (!dialog.contains(active) || active === dialog) {
            e.preventDefault();
            (e.shiftKey ? last : first).focus();
            return;
          }

          if (e.shiftKey && active === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && active === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      const handleFocusIn = (e) => {
        const dialog = dialogRef.current;
        if (!dialog || dialog.contains(e.target)) return;
        const focusables = getFocusableElements(dialog);
        (focusables[0] || dialog).focus();
      };

      window.addEventListener('keydown', handleKeyDown, true);
      document.addEventListener('focusin', handleFocusIn, true);
      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('keydown', handleKeyDown, true);
        document.removeEventListener('focusin', handleFocusIn, true);
        document.documentElement.style.overflow = prevHtmlOverflow;
        document.body.style.overflow = prevBodyOverflow;
        document.body.style.position = prevBodyPosition;
        document.body.style.top = prevBodyTop;
        document.body.style.width = prevBodyWidth;
        window.scrollTo({ top: scrollY, left: 0, behavior: 'instant' });
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      const returnTarget = triggerRef?.current || lastFocusedRef.current;
      lastFocusedRef.current = null;
      returnTarget?.focus?.({ preventScroll: true });
    }
  }, [isOpen, onClose, triggerRef, initialFocusRef]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="pixel-modal-backdrop"
      data-sfx-skip="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        data-sfx-skip="true"
        className={`pixel-modal-dialog ${dialogClassName}`.trim()}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
