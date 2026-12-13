import React from 'react';
import { BookOpen, Gamepad2, Music, Palette } from 'lucide-react';
import { ASSETS } from '../config/assets';
import { ABOUT_DATA } from '../config/portfolioData';
import { RetroCard } from './RetroCard';

const INTEREST_ICONS = {
  Gaming: Gamepad2,
  Music: Music,
  Art: Palette,
  Reading: BookOpen,
};

export function AboutSection({ activeQuest, onSelectQuest }) {
  return (
    <RetroCard id="about-me" title={ABOUT_DATA.heading} delayMs={120}>
      <div className="about-body">
        <div className="about-paragraphs">
          {ABOUT_DATA.paragraphs.map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
        </div>

        <div className="about-bottom-bar">
          <div className="about-interests-row">
            <span className="about-interests-label">SIDE QUESTS:</span>
            {ABOUT_DATA.interests.map((interest) => {
              const Icon = INTEREST_ICONS[interest] || Gamepad2;
              const isActive = activeQuest === interest;
              return (
                <button
                  key={interest}
                  type="button"
                  onClick={(e) => onSelectQuest(interest, e.currentTarget)}
                  aria-haspopup="dialog"
                  aria-expanded={isActive}
                  className={`interest-badge interest-badge--interactive ${
                    isActive ? 'is-selected' : ''
                  }`}
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{interest}</span>
                </button>
              );
            })}
          </div>

          <div className="about-mimikyu-deco anim-bob" aria-hidden="true">
            <img
              src={ASSETS.mimikyu.src}
              alt={ASSETS.mimikyu.alt}
              className="pixel-img"
              loading="lazy"
              width={270}
              height={326}
            />
          </div>
        </div>
      </div>
    </RetroCard>
  );
}
