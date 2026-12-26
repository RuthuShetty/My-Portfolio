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
        <div className="project-info">
          <div className="project-title-row">
            <SiteLogo size={28} />
            <h3 className="project-name">{project.name}</h3>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-ext-link"
              aria-label="Visit FragMetrics website"
              title="Visit FragMetrics website"
            >
              <img
                src={ASSETS.externalLinkIcon.src}
                alt=""
                className="project-ext-link-img project-ext-link-img--light pixel-img"
                width={107}
                height={116}
                draggable="false"
              />
              <img
                src={ASSETS.externalLinkIcon.darkSrc}
                alt=""
                className="project-ext-link-img project-ext-link-img--dark pixel-img"
                width={107}
                height={116}
                draggable="false"
              />
            </a>
            <span
              className="project-ambient-sparkle anim-twinkle"
              aria-hidden="true"
            >
              <PixelStar size={13} fill="#FFD83D" />
            </span>
          </div>

          <p className="project-description">{project.description}</p>

          {Array.isArray(project.tags) && project.tags.length > 0 && (
            <ul className="project-tags" aria-label="Technologies used">
              {project.tags.map((tag) => (
                <li key={tag} className="project-tag">
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="project-mascot-box">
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
      </div>
    </RetroCard>
  );
}
