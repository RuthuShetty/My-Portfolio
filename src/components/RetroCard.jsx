import React, { useEffect, useRef, useState } from 'react';
import { PokeballIcon, SiteLogo } from './PixelIcons';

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
        {children}
      </div>
    </section>
  );
}
