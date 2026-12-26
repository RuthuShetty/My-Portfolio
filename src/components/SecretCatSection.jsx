import React from 'react';
import { Trophy } from 'lucide-react';
import { ASSETS } from '../config/assets';
import { SECRET_CAT_DATA } from '../config/portfolioData';
import { PixelHeart, PixelPaw, PixelStar } from './PixelIcons';
import { RetroCard } from './RetroCard';

export function SecretCatSection({ isVisible, onHide }) {
  if (!isVisible) {
    return null;
  }

  return (
    <div className="secret-cat-section anim-secret-reveal">
      <RetroCard
        id="secret-cat"
        title={SECRET_CAT_DATA.heading}
        forceVisible={true}
        showWatermark={false}
      >
        <div className="secret-cat-body">
          <div className="secret-photo-frame">
            <div className="secret-deco-top-left anim-bob" aria-hidden="true">
              <PixelHeart size={22} fill="#FF78B8" />
            </div>
            <div className="secret-deco-top-right dark-only-star anim-twinkle" aria-hidden="true">
              <PixelStar size={22} fill="#FFD83D" />
            </div>
            <div className="secret-deco-bottom-right anim-bob" aria-hidden="true">
              <PixelPaw size={24} fill="#B78BFF" />
            </div>

            <img
              src={ASSETS.calicoCatReal.src}
              alt={ASSETS.calicoCatReal.alt}
              loading="lazy"
            />
          </div>

          <div className="secret-text-col">
            <h3 className="secret-subheading">{SECRET_CAT_DATA.subheading}</h3>

            <div className="secret-achievement">
              <Trophy size={20} color="#C47B00" aria-hidden="true" />
              <span>{SECRET_CAT_DATA.achievement}</span>
            </div>

            <p className="secret-caption">{SECRET_CAT_DATA.caption}</p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }} aria-hidden="true">
              <PixelHeart size={16} fill="#FF78B8" />
              <PixelPaw size={18} fill="#B78BFF" />
              <PixelStar size={16} fill="#FFD83D" />
              <PixelHeart size={16} fill="#FF78B8" />
            </div>

            <button
              type="button"
              onClick={onHide}
              className="secret-hide-btn"
            >
              Hide Secret Section
            </button>
          </div>
        </div>
      </RetroCard>
    </div>
  );
}
