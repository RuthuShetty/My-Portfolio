import React from 'react';
import { BookOpen, Gamepad2, Music, Palette } from 'lucide-react';
import { ABOUT_DATA } from '../config/portfolioData';
import { RetroCard } from './RetroCard';

const INTEREST_ICONS = {
  Gaming: Gamepad2,
  Music: Music,
  Art: Palette,
  Reading: BookOpen,
};

export function AboutSection() {
  return (
    <RetroCard id="about-me" title={ABOUT_DATA.heading} delayMs={120}>
      <div className="about-body">
        <div className="about-paragraphs">
          {ABOUT_DATA.paragraphs.map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
        </div>

        <div className="about-interests-row">
          <span className="about-interests-label">SIDE QUESTS:</span>
          {ABOUT_DATA.interests.map((interest) => {
            const Icon = INTEREST_ICONS[interest] || Gamepad2;
            return (
              <span key={interest} className="interest-badge">
                <Icon size={15} aria-hidden="true" />
                <span>{interest}</span>
              </span>
            );
          })}
        </div>
      </div>
    </RetroCard>
  );
}
