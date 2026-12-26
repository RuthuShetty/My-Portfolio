import React from 'react';
import { ASSETS } from '../config/assets';
import { PROFILE_DATA } from '../config/portfolioData';
import { LevelProgressBar } from './LevelProgressBar';
import { SiteLogo } from './PixelIcons';
import { RetroCard } from './RetroCard';

export function ProfileCard() {
  return (
    <RetroCard id="profile" title={PROFILE_DATA.heading} delayMs={0}>
      <div className="trainer-layout">
        <div className="trainer-portrait-frame">
          <img
            src={ASSETS.girlPortrait.src}
            alt={ASSETS.girlPortrait.alt}
            className="pixel-img trainer-portrait-img trainer-portrait-img--light"
            width={252}
            height={252}
          />
          <img
            src={ASSETS.girlPortraitDark.src}
            alt={ASSETS.girlPortraitDark.alt}
            className="pixel-img trainer-portrait-img trainer-portrait-img--dark"
            width={252}
            height={252}
          />
        </div>

        <ul className="trainer-bio-list">
          {PROFILE_DATA.fields.map((field) => (
            <li key={field.label} className="trainer-bio-item">
              <SiteLogo size={18} className="trainer-bullet-icon" />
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
