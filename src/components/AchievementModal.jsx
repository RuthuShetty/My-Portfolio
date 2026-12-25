import React from 'react';
import { ASSETS } from '../config/assets';
import { ACHIEVEMENTS_DATA } from '../config/portfolioData';
import { PokeballIcon, SiteLogo } from './PixelIcons';
import { PixelModal } from './PixelModal';

export function AchievementModal({ achievement, onClose, triggerRef }) {
  const badgeAsset = achievement ? ASSETS.kantoBadges[achievement.icon] : null;

  return (
    <PixelModal
      isOpen={Boolean(achievement)}
      onClose={onClose}
      triggerRef={triggerRef}
      ariaLabelledBy={achievement ? 'achievement-modal-title' : undefined}
      dialogClassName="pixel-modal-dialog--window pixel-modal-dialog--achievement"
    >
      {achievement && (
        <section
          key={achievement.id}
          className="retro-card sheen-card achievement-modal-card"
        >
          <header className="retro-card-header">
            <div className="retro-card-title-wrap">
              <SiteLogo size={22} />
              <span className="retro-card-title">{ACHIEVEMENTS_DATA.modalWindowTitle}</span>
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
                aria-label={`Close ${achievement.name} badge popup`}
              >
                ×
              </button>
            </div>
          </header>

          <div className="retro-card-body achievement-modal-body">
            <div className="card-watermark" aria-hidden="true">
              <PokeballIcon size={82} />
            </div>

            <div className="pokedex-lights-row" aria-hidden="true">
              <span className="pokedex-lens" />
              <span className="pokedex-led pokedex-led--red" />
              <span className="pokedex-led pokedex-led--yellow" />
              <span className="pokedex-led pokedex-led--green" />
              <span className="achievement-modal-tag">TRAINER BADGE</span>
            </div>

            <div className="achievement-modal-screen">
              <div className="achievement-modal-icon-frame" aria-hidden="true">
                {badgeAsset && (
                  <img
                    src={badgeAsset.src}
                    alt=""
                    className="achievement-modal-badge-img"
                    draggable="false"
                  />
                )}
              </div>

              <div className="achievement-modal-text">
                <h2 id="achievement-modal-title" className="achievement-modal-name">
                  {achievement.name}
                </h2>
                <p className="achievement-modal-desc">{achievement.description}</p>
              </div>
            </div>
          </div>
        </section>
      )}
    </PixelModal>
  );
}
