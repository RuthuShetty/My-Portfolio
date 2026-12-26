import React, { useEffect, useRef, useState } from 'react';
import { PixelStar, PokeballIcon, SiteLogo } from './PixelIcons';

// Carefully chosen negative-space star placements per card (FragMetrics #projects intentionally excluded)
const NIGHT_CARD_STARS = {
  profile: [
    { top: '18px', right: '18px', size: 10, fill: '#FFE97A', delay: '0.2s', duration: '3.1s' },
    { bottom: '46px', left: '28%', size: 11, fill: '#FFFFFF', delay: '1.4s', duration: '2.8s' },
  ],
  skills: [
    { top: '22px', right: '20px', size: 11, fill: '#FFFFFF', delay: '0.6s', duration: '3.0s' },
    { top: '44%', right: '34px', size: 9, fill: '#FFE97A', delay: '1.7s', duration: '2.7s' },
  ],
  toolkit: [
    { top: '16px', right: '22px', size: 11, fill: '#FFE97A', delay: '0.9s', duration: '3.2s' },
    { bottom: '98px', right: '26px', size: 9, fill: '#FFFFFF', delay: '2.0s', duration: '2.6s' },
  ],
  records: [
    { top: '20px', right: '24px', size: 11, fill: '#FFFFFF', delay: '0.4s', duration: '2.9s' },
    { bottom: '20px', left: '46%', size: 10, fill: '#FFE97A', delay: '1.3s', duration: '3.4s' },
  ],
  'todo-list': [
    { top: '20px', right: '22px', size: 11, fill: '#FFE97A', delay: '0.8s', duration: '3.0s' },
    { top: '54px', right: '86px', size: 9, fill: '#FFFFFF', delay: '1.9s', duration: '2.7s' },
  ],
  'about-me': [
    { bottom: '86px', right: '26px', size: 10, fill: '#FFFFFF', delay: '0.3s', duration: '3.3s' },
    { bottom: '22px', right: '132px', size: 11, fill: '#FFE97A', delay: '1.6s', duration: '2.8s' },
  ],
  achievements: [
    { top: '18px', right: '22px', size: 11, fill: '#FFE97A', delay: '0.5s', duration: '3.1s' },
    { bottom: '24px', right: '108px', size: 10, fill: '#FFFFFF', delay: '1.2s', duration: '2.9s' },
  ],
};

export function RetroCard({
  id,
  title,
  children,
  className = '',
  delayMs = 0,
  showWatermark = true,
  forceVisible = false,
}) {
  const cardRef = useRef(null);
  const [observedVisible, setObservedVisible] = useState(
    () => forceVisible || typeof IntersectionObserver === 'undefined'
  );
  const isVisible = forceVisible || observedVisible;

  useEffect(() => {
    if (forceVisible || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const node = cardRef.current;
    if (!node) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setObservedVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [forceVisible]);

  return (
    <section
      id={id}
      ref={cardRef}
      style={{ '--reveal-delay': `${delayMs}ms` }}
      className={`retro-card sheen-card reveal-card ${
        isVisible ? 'is-visible' : ''
      } ${id ? 'scroll-anchor' : ''} ${className}`}
    >
      <header className="retro-card-header">
        <div className="retro-card-title-wrap">
          <SiteLogo size={22} />
          <h2 className="retro-card-title">{title}</h2>
        </div>
        <div className="window-controls" aria-hidden="true">
          <span className="win-btn">–</span>
          <span className="win-btn">□</span>
          <span className="win-btn">×</span>
        </div>
      </header>

      <div className="retro-card-body">
        {showWatermark && (
          <div className="card-watermark" aria-hidden="true">
            <PokeballIcon size={82} />
          </div>
        )}
        {NIGHT_CARD_STARS[id]?.map((star, idx) => (
          <span
            key={idx}
            className="dark-only-star card-night-star anim-twinkle"
            aria-hidden="true"
            style={{
              top: star.top,
              right: star.right,
              bottom: star.bottom,
              left: star.left,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          >
            <PixelStar size={star.size} fill={star.fill} />
          </span>
        ))}
        {children}
      </div>
    </section>
  );
}
