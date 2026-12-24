import React from 'react';
import { ACHIEVEMENTS_DATA } from '../config/portfolioData';
import { AchievementBadgeIcon } from './PixelIcons';
import { RetroCard } from './RetroCard';

export function AchievementsCard({ activeAchievement, onSelectAchievement }) {
  return (
    <RetroCard id="achievements" title={ACHIEVEMENTS_DATA.heading} delayMs={150}>
      <div className="achievements-body">
        <p className="achievements-subtitle">{ACHIEVEMENTS_DATA.subtitle}</p>

        <div className="achievements-grid" role="list">
          {ACHIEVEMENTS_DATA.items.map((item) => {
            const isSelected = activeAchievement?.id === item.id;
            return (
              <div key={item.id} role="listitem" className="achievement-grid-cell">
                <button
                  type="button"
                  onClick={(e) => onSelectAchievement(item, e.currentTarget)}
                  aria-haspopup="dialog"
                  aria-expanded={isSelected}
                  className={`achievement-badge-btn ${isSelected ? 'is-selected' : ''}`}
                >
                  <span className="achievement-icon-slot" aria-hidden="true">
                    <AchievementBadgeIcon iconId={item.icon} size={34} />
                  </span>
                  <span className="achievement-badge-meta">
                    <span className="achievement-badge-name">{item.name}</span>
                    <span className="achievement-badge-hint">Inspect badge ▸</span>
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </RetroCard>
  );
}
