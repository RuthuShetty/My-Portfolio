import React from 'react';
import { ArrowUp } from 'lucide-react';
import { ASSETS } from '../config/assets';
import { FOOTER_DATA } from '../config/portfolioData';
import { SiteLogo } from './PixelIcons';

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
