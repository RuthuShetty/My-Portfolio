import React, { useEffect, useRef, useState } from 'react';
import { Check, Mail, Menu, X } from 'lucide-react';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [emailStatus, setEmailStatus] = useState(null);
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
    if (!emailStatus && !mobileMenuOpen) return;

    let gesture = null;
    let lastScrollAt = 0;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setEmailStatus(null);
        setMobileMenuOpen(false);
      }
    };

    const handleScroll = () => {
      lastScrollAt = Date.now();
      if (gesture) {
        gesture.movedOrScrolled = true;
      }
    };

    const handlePointerDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) {
        return;
      }
      gesture = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        startScrollX: window.scrollX,
        startScrollY: window.scrollY,
        startedInside: Boolean(e.target?.closest?.('.sticky-nav-outer')),
        movedOrScrolled: false,
      };
    };

    const handlePointerMove = (e) => {
      if (!gesture || e.pointerId !== gesture.pointerId) {
        return;
      }
      if (Math.hypot(e.clientX - gesture.startX, e.clientY - gesture.startY) > 10) {
        gesture.movedOrScrolled = true;
      }
    };

    const handlePointerCancel = (e) => {
      if (gesture && e.pointerId === gesture.pointerId) {
        gesture = null;
      }
    };

    const handlePointerUp = (e) => {
      if (!gesture || e.pointerId !== gesture.pointerId) {
        return;
      }
      const { startedInside, startX, startY, startScrollX, startScrollY, movedOrScrolled } =
        gesture;
      gesture = null;

      const moved = Math.hypot(e.clientX - startX, e.clientY - startY) > 10;
      const scrolledWindow =
        Math.abs(window.scrollX - startScrollX) > 2 ||
        Math.abs(window.scrollY - startScrollY) > 2;
      const endedInside = Boolean(e.target?.closest?.('.sticky-nav-outer'));

      if (!startedInside && !endedInside && !movedOrScrolled && !moved && !scrolledWindow) {
        setEmailStatus(null);
        setMobileMenuOpen(false);
      }
    };

    const handleClick = (e) => {
      // Fallback for synthetic/non-pointer clicks outside the navbar
      if (e.detail === 0 && Date.now() - lastScrollAt > 200) {
        if (!e.target?.closest?.('.sticky-nav-outer')) {
          setEmailStatus(null);
          setMobileMenuOpen(false);
        }
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 900) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('scroll', handleScroll, { capture: true, passive: true });
    document.addEventListener('pointerdown', handlePointerDown, { capture: true, passive: true });
    document.addEventListener('pointermove', handlePointerMove, { capture: true, passive: true });
    document.addEventListener('pointercancel', handlePointerCancel, { capture: true, passive: true });
    document.addEventListener('pointerup', handlePointerUp, { capture: true, passive: true });
    document.addEventListener('click', handleClick);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('scroll', handleScroll, { capture: true });
      document.removeEventListener('pointerdown', handlePointerDown, { capture: true });
      document.removeEventListener('pointermove', handlePointerMove, { capture: true });
      document.removeEventListener('pointercancel', handlePointerCancel, { capture: true });
      document.removeEventListener('pointerup', handlePointerUp, { capture: true });
      document.removeEventListener('click', handleClick);
      window.removeEventListener('resize', handleResize);
    };
  }, [emailStatus, mobileMenuOpen]);

  const handleAboutClick = (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onSelectSection('about-me');
    const el = document.getElementById('about-me');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSecretClick = (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onSelectSection('secret-cat');
    onRevealSecret();
  };

  const handleCopyEmail = async (address) => {
    const targetEmail = address || SITE_LINKS.emailAddress;
    let copySucceeded = false;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(targetEmail);
        copySucceeded = true;
      }
    } catch {
      copySucceeded = false;
    }

    if (!copySucceeded) {
      let textarea;
      try {
        textarea = document.createElement('textarea');
        textarea.value = targetEmail;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        copySucceeded = document.execCommand('copy') === true;
      } catch {
        copySucceeded = false;
      } finally {
        if (textarea && textarea.parentNode) {
          textarea.parentNode.removeChild(textarea);
        }
      }
    }

    setEmailStatus({ ok: copySucceeded, address: targetEmail });
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(
      () => {
        setEmailStatus(null);
      },
      copySucceeded ? 2600 : 6000
    );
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
            setMobileMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <SiteLogo size={26} />
        </a>

        <button
          type="button"
          className={`nav-menu-toggle ${mobileMenuOpen ? 'is-open' : ''}`}
          aria-expanded={mobileMenuOpen}
          aria-controls="primary-nav-links"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? <X size={14} aria-hidden="true" /> : <Menu size={14} aria-hidden="true" />}
          <span>Menu</span>
        </button>

        <div
          id="primary-nav-links"
          className={`nav-links-scroll ${mobileMenuOpen ? 'is-mobile-open' : ''}`}
        >
          {NAV_ITEMS.map((item, idx) => {
            const isAboutActive = item.id === 'about' && activeSection === 'about-me';

            return (
              <React.Fragment key={item.id}>
                {idx > 0 && (
                  <span className="nav-sep" aria-hidden="true">
                    ♡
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
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenResume();
                    }}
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
                    onClick={() => setMobileMenuOpen(false)}
                    title={item.tooltip}
                    className="nav-link-btn"
                  >
                    {item.label}
                  </a>
                )}

                {item.type === 'copy-email' && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleCopyEmail(item.email);
                    }}
                    title={item.tooltip}
                    aria-label={`Copy email address ${item.email}`}
                    className={`nav-link-btn ${emailStatus?.ok ? 'is-copied' : ''}`}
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
              </React.Fragment>
            );
          })}
        </div>

        <div className="nav-right-controls">
          <AudioControls />
          <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
        </div>
      </nav>

      {emailStatus && (
        <div role="status" aria-live="polite" className="nav-copy-toast pixel-popover-enter">
          {emailStatus.ok ? (
            <>
              <Check size={15} aria-hidden="true" />
              <span>Copied email: {emailStatus.address}</span>
            </>
          ) : (
            <>
              <Mail size={15} aria-hidden="true" />
              <span>
                Copy failed —{' '}
                <a href={`mailto:${emailStatus.address}`} className="nav-copy-mailto">
                  {emailStatus.address}
                </a>
              </span>
            </>
          )}
        </div>
      )}
    </div>
  );
}
