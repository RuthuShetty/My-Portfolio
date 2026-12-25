import React, { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { NAV_ITEMS, SITE_LINKS } from '../config/portfolioData';
import { AudioControls } from './AudioControls';
import { SiteLogo } from './PixelIcons';
import { ThemeToggle } from './ThemeToggle';

export function Navbar({
  activeSection,
  secretUnlocked,
  onRevealSecret,
  onSelectSection,
  resumeOpen,
  onOpenResume,
  resumeTriggerRef,
  theme,
  onToggleTheme,
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState('');
  const copyTimerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!copiedEmail) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setCopiedEmail('');
      }
    };
    const handlePointerDown = (e) => {
      if (!e.target.closest('.sticky-nav-outer')) {
        setCopiedEmail('');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [copiedEmail]);

  const handleAboutClick = (e) => {
    e.preventDefault();
    onSelectSection('about-me');
    const el = document.getElementById('about-me');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSecretClick = (e) => {
    e.preventDefault();
    onSelectSection('secret-cat');
    onRevealSecret();
  };

  const handleCopyEmail = async (address) => {
    const targetEmail = address || SITE_LINKS.emailAddress;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(targetEmail);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = targetEmail;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopiedEmail(targetEmail);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => {
      setCopiedEmail('');
    }, 2600);
  };

  return (
    <div className={`sticky-nav-outer ${isScrolled ? 'is-scrolled' : ''}`}>
      <nav className="pixel-nav" aria-label="Primary portfolio navigation">
        <a
          href="#top"
          className="nav-brand-ball"
          aria-label="Back to top of portfolio"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <SiteLogo size={26} />
        </a>

        <div className="nav-links-scroll">
          {NAV_ITEMS.map((item, idx) => {
            const isAboutActive = item.id === 'about' && activeSection === 'about-me';

            return (
              <div key={item.id} className="nav-item-group">
                {idx > 0 && (
                  <span className="nav-sep" aria-hidden="true">
                    ▸
                  </span>
                )}

                {item.type === 'scroll' && (
                  <a
                    href={item.target}
                    onClick={handleAboutClick}
                    title={item.tooltip}
                    className={`nav-link-btn ${isAboutActive ? 'is-active' : ''}`}
                  >
                    {item.label}
                  </a>
                )}

                {item.type === 'resume' && (
                  <button
                    ref={resumeTriggerRef}
                    type="button"
                    onClick={onOpenResume}
                    aria-haspopup="dialog"
                    aria-expanded={resumeOpen}
                    title={item.tooltip}
                    className={`nav-link-btn ${resumeOpen ? 'is-active' : ''}`}
                  >
                    {item.label}
                  </button>
                )}

                {item.type === 'external' && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={item.tooltip}
                    className="nav-link-btn"
                  >
                    {item.label}
                  </a>
                )}

                {item.type === 'copy-email' && (
                  <button
                    type="button"
                    onClick={() => handleCopyEmail(item.email)}
                    title={item.tooltip}
                    aria-label={`Copy email address ${item.email}`}
                    className={`nav-link-btn ${copiedEmail ? 'is-copied' : ''}`}
                  >
                    {item.label}
                  </button>
                )}

                {item.type === 'secret' && (
                  <button
                    type="button"
                    onClick={handleSecretClick}
                    aria-expanded={secretUnlocked}
                    aria-controls="secret-cat"
                    title={item.tooltip}
                    className="nav-link-btn nav-link-btn--secret"
                  >
                    {item.label}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="nav-right-controls">
          <AudioControls />
          <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
        </div>
      </nav>

      {copiedEmail && (
        <div role="status" aria-live="polite" className="nav-copy-toast pixel-popover-enter">
          <Check size={15} aria-hidden="true" />
          <span>Copied email: {copiedEmail}</span>
        </div>
      )}
    </div>
  );
}
