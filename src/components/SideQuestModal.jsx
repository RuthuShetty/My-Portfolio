import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { SIDE_QUEST_POKEDEX } from '../config/portfolioData';

export function SideQuestModal({ activeQuest, onClose, triggerRef }) {
  const closeBtnRef = useRef(null);
  const wasOpenRef = useRef(false);
  const entry = activeQuest ? SIDE_QUEST_POKEDEX[activeQuest] : null;

  useEffect(() => {
    if (entry) {
      wasOpenRef.current = true;
      const prevHtmlOverflow = document.documentElement.style.overflow;
      const prevBodyOverflow = document.body.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';

      const timer = setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 20);

      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          onClose();
        }
      };

      window.addEventListener('keydown', handleKeyDown);
      return () => {
        clearTimeout(timer);
        window.removeEventListener('keydown', handleKeyDown);
        document.documentElement.style.overflow = prevHtmlOverflow;
        document.body.style.overflow = prevBodyOverflow;
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef?.current?.focus();
    }
  }, [entry, onClose, triggerRef]);

  if (!entry) {
    return null;
  }

  return (
    <div
      className="pokedex-modal-backdrop"
      data-sfx-skip="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="pokedex-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={`${entry.label} Pokédex`}
      >
        <button
          ref={closeBtnRef}
          type="button"
          className="pokedex-modal-close"
          onClick={onClose}
          aria-label={`Close ${entry.label} Pokédex`}
        >
          <X size={20} strokeWidth={2.75} aria-hidden="true" />
        </button>

        <img
          key={entry.id}
          src={entry.src}
          alt={entry.alt}
          className="pokedex-modal-img"
        />
      </div>
    </div>
  );
}
