import React from 'react';
import { ArrowUp } from 'lucide-react';
import { ASSETS } from '../config/assets';
import { FOOTER_DATA } from '../config/portfolioData';
import { PixelStar, SiteLogo } from './PixelIcons';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="pixel-footer">
      <img
        src={ASSETS.footerLandscape.src}
        alt=""
        aria-hidden="true"
        className="footer-landscape-bg pixel-img"
        loading="lazy"
      />

      {[
        { top: '14px', left: '11%', size: 10, fill: '#FFFFFF', delay: '0.4s', duration: '3.0s' },
        { top: '22px', left: '48%', size: 9, fill: '#FFE97A', delay: '1.3s', duration: '2.8s' },
        { top: '12px', right: '13%', size: 11, fill: '#FFFFFF', delay: '0.9s', duration: '3.3s' },
      ].map((star, idx) => (
        <span
          key={idx}
          className="dark-only-star footer-night-star anim-twinkle"
          aria-hidden="true"
          style={{
            top: star.top,
            left: star.left,
            right: star.right,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        >
          <PixelStar size={star.size} fill={star.fill} />
        </span>
      ))}

      <div className="footer-inner">
        <div className="footer-message">
          <SiteLogo size={32} />
          <div>
            <p className="footer-title">{FOOTER_DATA.title}</p>
            <p className="footer-subtitle">{FOOTER_DATA.subtitle}</p>
            <p className="footer-credit">{FOOTER_DATA.credit}</p>
          </div>
        </div>

        <div className="footer-actions">
          <button
            type="button"
            onClick={scrollToTop}
            className="footer-btn footer-btn--top"
            aria-label="Back to top"
          >
            <ArrowUp size={15} aria-hidden="true" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
