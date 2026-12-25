import React from 'react';
import { ASSETS } from '../config/assets';
import { ACHIEVEMENTS_DATA } from '../config/portfolioData';
import { RetroCard } from './RetroCard';

export function AchievementsCard({ activeAchievement, onSelectAchievement }) {
  return (
    <RetroCard id="achievements" title={ACHIEVEMENTS_DATA.heading} delayMs={150}>
      <div className="achievements-body">
        <p className="achievements-subtitle">{ACHIEVEMENTS_DATA.subtitle}</p>

        <div className="achievements-grid" role="list">
          {ACHIEVEMENTS_DATA.items.map((item, idx) => {
            const isSelected = activeAchievement?.id === item.id;
            const badgeAsset = ASSETS.kantoBadges[item.icon];
            return (
              <div key={item.id} role="listitem" className="achievement-grid-cell">
                <button
                  type="button"
                  onClick={(e) => onSelectAchievement(item, e.currentTarget)}
                  aria-haspopup="dialog"
                  aria-expanded={isSelected}
                  aria-label={`Collectible trainer badge ${idx + 1} — Click to inspect`}
                  className={`achievement-badge-btn ${isSelected ? 'is-selected' : ''}`}
                >
                  <span className="achievement-tooltip" aria-hidden="true">
                    Click to inspect
                  </span>
                  {badgeAsset && (
                    <img
                      src={badgeAsset.src}
                      alt=""
                      className="achievement-badge-img"
                      draggable="false"
                    />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </RetroCard>
  );
}
