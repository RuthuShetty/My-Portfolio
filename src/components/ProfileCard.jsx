import React from 'react';
import { ASSETS } from '../config/assets';
import { PROFILE_DATA } from '../config/portfolioData';
import { LevelProgressBar } from './LevelProgressBar';
import { RetroCard } from './RetroCard';

export function ProfileCard() {
  return (
    <RetroCard id="profile" title={PROFILE_DATA.heading} delayMs={0}>
      <div className="trainer-layout">
        <div className="trainer-portrait-frame">
          <img
            src={ASSETS.girlPortrait.src}
            alt={ASSETS.girlPortrait.alt}
            className="pixel-img"
            width={252}
            height={252}
          />
        </div>

        <ul className="trainer-bio-list">
          {PROFILE_DATA.fields.map((field) => (
            <li key={field.label} className="trainer-bio-item">
              <span className="pixel-bullet" aria-hidden="true">
                ▸
              </span>
              <div>
                <span className="bio-label">{field.label}:</span>{' '}
                <span>{field.value}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <LevelProgressBar />
    </RetroCard>
  );
}
