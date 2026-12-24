import React from 'react';
import { Music } from 'lucide-react';
import { ASSETS } from '../config/assets';
import { PROJECT_DATA } from '../config/portfolioData';
import { PixelStar, SiteLogo } from './PixelIcons';
import { RetroCard } from './RetroCard';

export function ProjectsCard() {
  const { project } = PROJECT_DATA;

  return (
    <RetroCard id="projects" title={PROJECT_DATA.heading} delayMs={210}>
      <div className="project-layout">
        <div className="project-mascot-box">
          <div
            className="anim-twinkle"
            style={{ position: 'absolute', top: '4px', left: '6px' }}
            aria-hidden="true"
          >
            <PixelStar size={14} fill="#FFD83D" />
          </div>
          <div
            className="anim-twinkle"
            style={{ position: 'absolute', bottom: '12px', left: '0px', animationDelay: '0.7s' }}
            aria-hidden="true"
          >
            <PixelStar size={11} fill="#FF78B8" />
          </div>
          <div
            className="anim-bob"
            style={{ position: 'absolute', top: '0px', right: '10px', color: '#4B3A78' }}
            aria-hidden="true"
          >
            <Music size={18} />
          </div>
          <img
            src={ASSETS.jigglypuff.src}
            alt={ASSETS.jigglypuff.alt}
            className="pixel-img anim-bob"
            loading="lazy"
            width={136}
            height={146}
          />
        </div>

        <div className="project-divider" aria-hidden="true" />

        <div className="project-info">
          <div className="project-title-row">
            <SiteLogo size={28} />
            <h3 className="project-name">{project.name}</h3>
            <span
              className="project-ambient-sparkle anim-twinkle"
              aria-hidden="true"
            >
              <PixelStar size={13} fill="#FFD83D" />
            </span>
          </div>

          <p className="project-description">{project.description}</p>
        </div>
      </div>
    </RetroCard>
  );
}
