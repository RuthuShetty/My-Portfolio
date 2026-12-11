import React from 'react';
import { ASSETS } from '../config/assets';
import { SKILLS_DATA } from '../config/portfolioData';
import { SiteLogo } from './PixelIcons';
import { RetroCard } from './RetroCard';

export function SkillsCard() {
  return (
    <RetroCard id="skills" title={SKILLS_DATA.heading} delayMs={90}>
      <ul className="skill-list">
        {SKILLS_DATA.skills.map((skill) => (
          <li key={skill} className="skill-item">
            <SiteLogo size={18} />
            <span>{skill}</span>
          </li>
        ))}
      </ul>

      <div className="skill-ditto-deco anim-bob" aria-hidden="true">
        <img
          src={ASSETS.ditto.src}
          alt=""
          className="pixel-img"
          loading="lazy"
          width={82}
          height={72}
        />
      </div>
    </RetroCard>
  );
}
