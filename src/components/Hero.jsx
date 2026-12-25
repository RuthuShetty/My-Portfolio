import React, { useEffect, useRef, useState } from 'react';
import { ASSETS } from '../config/assets';
import { HERO_DATA } from '../config/portfolioData';
import {
  PixelCloud,
  PixelHeart,
  PixelMoon,
  PixelPin,
  PixelStar,
  SiteLogo,
} from './PixelIcons';

export function Hero() {
  const [activeTooltip, setActiveTooltip] = useState(null);
  const charactersRef = useRef(null);
  const openedByHoverAtRef = useRef(0);

  useEffect(() => {
    const handleOutsidePointer = (e) => {
      if (charactersRef.current && !charactersRef.current.contains(e.target)) {
        setActiveTooltip(null);
      }
    };
    document.addEventListener('pointerdown', handleOutsidePointer);
    return () => document.removeEventListener('pointerdown', handleOutsidePointer);
  }, []);

  const handleHoverEnter = (key) => {
    openedByHoverAtRef.current = Date.now();
    setActiveTooltip(key);
  };

  const handleTapClick = (key) => {
    // Prevent synthetic mouseenter+click on the same tap from immediately closing the tooltip
    if (Date.now() - openedByHoverAtRef.current < 250) {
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

        {/* Subtle animated sky clouds & twinkling stars over the landscape */}
        <div className="hero-cloud hero-cloud--1 anim-cloud-slow">
          <PixelCloud width={88} />
        </div>
        <div className="hero-cloud hero-cloud--2 anim-cloud-reverse">
          <PixelCloud width={76} />
        </div>

        <div className="hero-sparkle anim-twinkle" style={{ top: '76px', left: '34%' }}>
          <PixelStar size={12} fill="#FFE97A" />
        </div>
        <div
          className="hero-sparkle anim-twinkle"
          style={{ top: '112px', right: '32%', animationDelay: '0.8s' }}
        >
          <PixelStar size={14} fill="#FFFFFF" />
        </div>
        <div
          className="hero-sparkle anim-twinkle"
          style={{ top: '188px', left: '43%', animationDelay: '1.4s' }}
        >
          <PixelStar size={11} fill="#FFB8E0" />
        </div>

        {/* Subtle Dark Mode night-sky moon and extra starlight */}
        <div className="hero-night-deco hero-night-moon anim-bob">
          <PixelMoon size={30} />
        </div>
        <div
          className="hero-night-deco hero-sparkle anim-twinkle"
          style={{ top: '62px', left: '22%', animationDelay: '0.4s' }}
        >
          <PixelStar size={11} fill="#72C9E8" />
        </div>
        <div
          className="hero-night-deco hero-sparkle anim-twinkle"
          style={{ top: '148px', right: '18%', animationDelay: '1.1s' }}
        >
          <PixelStar size={12} fill="#B8C9F0" />
        </div>
      </div>

      {/* Foreground HUD, Title, and Character Slots */}
      <div className="hero-inner">
        <div className="hero-hud">
          <div className="hud-player-group">
            <div className="hud-pill">
              <span className="hud-pill-ball">
                <SiteLogo size={24} />
              </span>
              <span>{HERO_DATA.playerLabel}</span>
            </div>
            <div className="hud-hearts" aria-label="4 health hearts">
              {Array.from({ length: HERO_DATA.heartsCount }).map((_, idx) => (
                <PixelHeart key={idx} size={16} fill="#FF73B9" />
              ))}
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
            <PixelPin size={15} />
            <span>{HERO_DATA.locationLabel}</span>
          </a>
        </div>

        <div className="hero-title-wrap">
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
              onMouseEnter={() => handleHoverEnter('girl')}
              onMouseLeave={() => setActiveTooltip((prev) => (prev === 'girl' ? null : prev))}
              onFocus={() => setActiveTooltip('girl')}
              onBlur={() => setActiveTooltip((prev) => (prev === 'girl' ? null : prev))}
              onClick={() => handleTapClick('girl')}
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
              <div className="hero-heart-bubble anim-bob" aria-hidden="true">
                <PixelHeart size={16} fill="#FF4B72" />
              </div>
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
              onMouseEnter={() => handleHoverEnter('cat')}
              onMouseLeave={() => setActiveTooltip((prev) => (prev === 'cat' ? null : prev))}
              onFocus={() => setActiveTooltip('cat')}
              onBlur={() => setActiveTooltip((prev) => (prev === 'cat' ? null : prev))}
              onClick={() => handleTapClick('cat')}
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
