import React from 'react';
import { ASSETS } from '../config/assets';
import { EDUCATION_DATA } from '../config/portfolioData';
import { RetroCard } from './RetroCard';

export function EducationCard() {
  return (
    <RetroCard id="records" title={EDUCATION_DATA.heading} delayMs={180}>
      <div className="records-layout">
        <div className="records-mascot anim-bob">
          <img
            src={ASSETS.vaporeon.src}
            alt={ASSETS.vaporeon.alt}
            className="pixel-img"
            loading="lazy"
            width={106}
            height={118}
          />
        </div>

        <ul className="records-list">
          {EDUCATION_DATA.records.map((rec) => (
            <li key={rec.label} className="records-row">
              <span className="pixel-bullet" aria-hidden="true">
                ▸
              </span>
              <div>
                <span className="bio-label">{rec.label}:</span>{' '}
                <span>{rec.value}</span>
              </div>
            </li>
          ))}

          <li className="records-row">
            <span className="pixel-bullet" aria-hidden="true">
              ▸
            </span>
            <div>
              <span className="bio-label">{EDUCATION_DATA.exploringLabel}:</span>
              <ul className="exploring-sublist">
                {EDUCATION_DATA.exploring.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </div>
          </li>
        </ul>
      </div>
    </RetroCard>
  );
}
