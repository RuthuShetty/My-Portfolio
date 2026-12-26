import React, { useEffect, useRef, useState } from 'react';
import { ASSETS } from '../config/assets';
import { HERO_DATA } from '../config/portfolioData';
import {
  PixelCloud,
  PixelMoon,
  PixelPin,
  PixelStar,
  SiteLogo,
} from './PixelIcons';

export function Hero() {
  const [activeTooltip, setActiveTooltip] = useState(null);
  const charactersRef = useRef(null);
  const hudRef = useRef(null);
  const playerPillRef = useRef(null);
  const openedByHoverAtRef = useRef(0);

  useEffect(() => {
    const hud = hudRef.current;
    const playerPill = playerPillRef.current;
    if (!hud || !playerPill) return undefined;

    const syncLocationPillSize = () => {
      const rect = playerPill.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        hud.style.setProperty('--hud-match-width', `${rect.width}px`);
        hud.style.setProperty('--hud-match-height', `${rect.height}px`);
      }
    };

    syncLocationPillSize();
    const ro =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncLocationPillSize) : null;
    ro?.observe(playerPill);
    document.fonts?.ready?.then(syncLocationPillSize);
    window.addEventListener('resize', syncLocationPillSize);

    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', syncLocationPillSize);
    };
  }, []);

  useEffect(() => {
    const handleOutsidePointer = (e) => {
      if (charactersRef.current && !charactersRef.current.contains(e.target)) {
        setActiveTooltip(null);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveTooltip(null);
      }
    };
    document.addEventListener('pointerdown', handleOutsidePointer);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handleOutsidePointer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleHoverEnter = (key, event) => {
    openedByHoverAtRef.current = event?.timeStamp ?? 0;
    setActiveTooltip(key);
  };

  const handleTapClick = (key, event) => {
    // Prevent synthetic mouseenter+click on the same tap from immediately closing the tooltip
    const ts = event?.timeStamp ?? 0;
    if (ts && ts - openedByHoverAtRef.current < 250) {
      return;
    }
    setActiveTooltip((prev) => (prev === key ? null : key));
  };

  return (
    <header id="top" className="hero-section">
      {/* Detailed 16-bit pixel-art landscape backdrop */}
      <div className="hero-scenery" aria-hidden="true">
        <img
          src={ASSETS.heroLandscape.src}
          alt=""
          className="hero-landscape-img pixel-img"
        />

        {/* Subtle animated sky clouds over the landscape */}
        <div className="hero-cloud hero-cloud--1 anim-cloud-slow">
          <PixelCloud width={88} />
        </div>
        <div className="hero-cloud hero-cloud--2 anim-cloud-reverse">
          <PixelCloud width={76} />
        </div>

        {/* Subtle Dark Mode night-sky moon and animated yellow/white stars */}
        <div className="hero-night-deco hero-night-moon anim-bob">
          <PixelMoon size={30} />
        </div>
        {[
          { style: { top: '70px', left: '16%', animationDelay: '0s', animationDuration: '2.9s' }, size: 10, fill: '#FFFFFF' },
          { style: { top: '46px', left: '29%', animationDelay: '0.7s', animationDuration: '3.3s' }, size: 12, fill: '#FFE97A' },
          { style: { top: '98px', left: '38%', animationDelay: '1.4s', animationDuration: '2.6s' }, size: 9, fill: '#FFFFFF' },
          { style: { top: '54px', right: '35%', animationDelay: '0.3s', animationDuration: '3.5s' }, size: 11, fill: '#FFD83D' },
          { style: { top: '116px', right: '29%', animationDelay: '1.1s', animationDuration: '2.8s' }, size: 13, fill: '#FFFFFF' },
          { style: { top: '82px', right: '17%', animationDelay: '1.8s', animationDuration: '3.1s' }, size: 10, fill: '#FFE97A' },
          { style: { top: '150px', right: '14%', animationDelay: '0.5s', animationDuration: '2.7s' }, size: 9, fill: '#FFFFFF' },
        ].map((star, idx) => (
          <div key={idx} className="dark-only-star hero-sparkle anim-twinkle" style={star.style}>
            <PixelStar size={star.size} fill={star.fill} />
          </div>
        ))}
      </div>

      {/* Foreground HUD, Title, and Character Slots */}
      <div className="hero-inner">
        <div className="hero-hud" ref={hudRef}>
          <div className="hud-player-group">
            <div className="hud-pill" ref={playerPillRef}>
              <span className="hud-pill-ball">
                <SiteLogo size={24} />
              </span>
              <span>{HERO_DATA.playerLabel}</span>
            </div>
          </div>

          <a
            href={HERO_DATA.locationUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Bangalore, India on Google Maps"
            title="View Bangalore, India on Google Maps"
            className="hud-pill hud-pill--location"
          >
            <span className="hud-pill-pin">
              <PixelPin size={15} />
            </span>
            <span>{HERO_DATA.locationLabel}</span>
          </a>
        </div>

        <div className="hero-title-wrap anim-bob">
          <h1 className="hero-title-h1">
            <img
              src={ASSETS.heroTitleLogo.src}
              alt={ASSETS.heroTitleLogo.alt}
              className="hero-title-logo-img pixel-img"
              width={1653}
              height={516}
              draggable="false"
            />
          </h1>
        </div>

        <div className="hero-stage">
          <div className="hero-characters-left" ref={charactersRef}>
            <div
              className={`hero-girl-wrap hero-char-interactive ${
                activeTooltip === 'girl' ? 'is-tooltip-open' : ''
              }`}
              role="button"
              tabIndex={0}
              aria-label="Ruthu character illustration: me!!"
              aria-describedby="hero-tooltip-girl"
              onMouseEnter={(e) => handleHoverEnter('girl', e)}
              onMouseLeave={() => setActiveTooltip((prev) => (prev === 'girl' ? null : prev))}
              onFocus={() => setActiveTooltip('girl')}
              onBlur={() => setActiveTooltip((prev) => (prev === 'girl' ? null : prev))}
              onClick={(e) => handleTapClick('girl', e)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveTooltip((prev) => (prev === 'girl' ? null : 'girl'));
                }
              }}
            >
              <span id="hero-tooltip-girl" role="tooltip" className="hero-char-tooltip hero-char-tooltip--girl">
                me!!
              </span>
              <img
                src={ASSETS.girlHero.src}
                alt={ASSETS.girlHero.alt}
                className="hero-girl-img pixel-img"
              />
            </div>

            <div
              className={`hero-cat-wrap hero-char-interactive ${
                activeTooltip === 'cat' ? 'is-tooltip-open' : ''
              }`}
              role="button"
              tabIndex={0}
              aria-label="Calico cat illustration: Kuro, my cat"
              aria-describedby="hero-tooltip-cat"
              onMouseEnter={(e) => handleHoverEnter('cat', e)}
              onMouseLeave={() => setActiveTooltip((prev) => (prev === 'cat' ? null : prev))}
              onFocus={() => setActiveTooltip('cat')}
              onBlur={() => setActiveTooltip((prev) => (prev === 'cat' ? null : prev))}
              onClick={(e) => handleTapClick('cat', e)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveTooltip((prev) => (prev === 'cat' ? null : 'cat'));
                }
              }}
            >
              <span id="hero-tooltip-cat" role="tooltip" className="hero-char-tooltip hero-char-tooltip--cat">
                Kuro, my cat
              </span>
              <span className="hero-zzz anim-zzz" aria-hidden="true">
                Z z z
              </span>
              <img
                src={ASSETS.calicoCatPixel.src}
                alt={ASSETS.calicoCatPixel.alt}
                className="pixel-img anim-breathe"
              />
            </div>
          </div>

          <div className="hero-gastly-wrap anim-gastly">
            <img
              src={ASSETS.gastly.src}
              alt={ASSETS.gastly.alt}
              className="pixel-img"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
