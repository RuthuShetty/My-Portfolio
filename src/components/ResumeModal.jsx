import React, { useEffect, useRef } from 'react';
import { Download, ExternalLink } from 'lucide-react';
import { RESUME_DATA } from '../config/portfolioData';
import { PokeballIcon, SiteLogo } from './PixelIcons';

export function ResumeModal({ isOpen, onClose, triggerRef }) {
  const viewBtnRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const timer = setTimeout(() => {
        viewBtnRef.current?.focus();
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
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef?.current?.focus();
    }
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="resume-modal-backdrop"
      data-sfx-skip="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        className="retro-card sheen-card resume-modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
      >
        <header className="retro-card-header">
          <div className="retro-card-title-wrap">
            <SiteLogo size={22} />
            <span className="retro-card-title">{RESUME_DATA.windowTitle}</span>
          </div>

          <div className="window-controls">
            <span className="win-btn" aria-hidden="true">
              –
            </span>
            <span className="win-btn" aria-hidden="true">
              □
            </span>
            <button
              type="button"
              className="win-btn win-btn--close"
              onClick={onClose}
              aria-label="Close resume popup"
            >
              ×
            </button>
          </div>
        </header>

        <div className="retro-card-body resume-modal-body">
          <div className="card-watermark" aria-hidden="true">
            <PokeballIcon size={82} />
          </div>

          <div className="pokedex-lights-row" aria-hidden="true">
            <span className="pokedex-lens" />
            <span className="pokedex-led pokedex-led--red" />
            <span className="pokedex-led pokedex-led--yellow" />
            <span className="pokedex-led pokedex-led--green" />
          </div>

          <div className="resume-modal-screen">
            <h2 id="resume-modal-title" className="resume-modal-title">
              {RESUME_DATA.title}
            </h2>

            <p className="resume-modal-desc">{RESUME_DATA.description}</p>
          </div>

          <div className="resume-modal-actions">
            <a
              ref={viewBtnRef}
              href={RESUME_DATA.filePath}
              target="_blank"
              rel="noopener noreferrer"
              className="resume-action-btn resume-action-btn--view"
            >
              <ExternalLink size={16} aria-hidden="true" />
              <span>{RESUME_DATA.viewLabel}</span>
            </a>

            <a
              href={RESUME_DATA.filePath}
              download={RESUME_DATA.fileName}
              className="resume-action-btn resume-action-btn--download"
            >
              <Download size={16} aria-hidden="true" />
              <span>{RESUME_DATA.downloadLabel}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
