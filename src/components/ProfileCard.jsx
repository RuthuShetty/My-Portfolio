import React from 'react';
import { ASSETS } from '../config/assets';
import { PROFILE_DATA } from '../config/portfolioData';
import { LevelProgressBar } from './LevelProgressBar';
import { PixelCloud, PixelStar } from './PixelIcons';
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

      <div className="profile-lower-scene">
        <div className="profile-ambient-scenery" aria-hidden="true">
          <span className="profile-ambient-cloud anim-cloud-slow">
            <PixelCloud width={56} />
          </span>
          <span
            className="profile-ambient-sparkle anim-twinkle"
            style={{ top: '2px', left: '66px' }}
          >
            <PixelStar size={11} fill="#FFD83D" />
          </span>
          <span
            className="profile-ambient-sparkle anim-twinkle"
            style={{ top: '18px', left: '112px', animationDelay: '0.9s' }}
          >
            <PixelStar size={9} fill="#FF78B8" />
          </span>
          <span className="profile-ambient-flower">
            <img
              src={ASSETS.tulipPatch.src}
              alt=""
              className="pixel-img"
              loading="lazy"
              width={180}
              height={92}
            />
          </span>
        </div>

        <div className="profile-snorlax-deco" aria-hidden="true">
          <span className="snorlax-zzz snorlax-zzz--1 anim-zzz">Z</span>
          <span className="snorlax-zzz snorlax-zzz--2 anim-zzz">Z</span>
          <span className="snorlax-zzz snorlax-zzz--3 anim-zzz">z</span>
          <img
            src={ASSETS.snorlax.src}
            alt={ASSETS.snorlax.alt}
            className="pixel-img anim-breathe"
            loading="lazy"
            width={360}
            height={218}
          />
        </div>
      </div>
    </RetroCard>
  );
}
