import React from 'react';
import { Code2, Workflow, Wrench } from 'lucide-react';
import { ASSETS } from '../config/assets';
import { TOOLKIT_DATA } from '../config/portfolioData';
import { PixelStar } from './PixelIcons';
import { RetroCard } from './RetroCard';

const CATEGORY_ICONS = {
  Languages: Code2,
  'Frameworks & Tools': Wrench,
  'Domain & Other Skills': Workflow,
};

export function ToolkitCard() {
  return (
    <RetroCard
      id="toolkit"
      title={TOOLKIT_DATA.heading}
      delayMs={120}
      showWatermark={false}
    >
      <div className="toolkit-categories">
        {TOOLKIT_DATA.categories.map((category) => {
          const CatIcon = CATEGORY_ICONS[category.name] || Code2;
          return (
            <div key={category.name} className="toolkit-category">
              <div className="toolkit-pill-heading">
                <CatIcon size={14} aria-hidden="true" />
                <span>{category.name}</span>
              </div>

              <p className="toolkit-items-line">
                {category.items.map((item, idx) => (
                  <React.Fragment key={item}>
                    {idx > 0 && (
                      <span className="toolkit-dot" aria-hidden="true">
                        •
                      </span>
                    )}
                    <span className="toolkit-item-text">{item}</span>
                  </React.Fragment>
                ))}
              </p>
            </div>
          );
        })}
      </div>

      <div className="toolkit-sparkle-group" aria-hidden="true">
        <span className="anim-twinkle" style={{ display: 'inline-block' }}>
          <PixelStar size={12} fill="#FFD83D" />
        </span>
        <span
          className="anim-twinkle"
          style={{ display: 'inline-block', animationDelay: '0.8s' }}
        >
          <PixelStar size={10} fill="#B78BFF" />
        </span>
      </div>

      <div className="toolkit-cubone-deco anim-bob" aria-hidden="true">
        <img
          src={ASSETS.cubone.src}
          alt=""
          className="pixel-img"
          loading="lazy"
          width={82}
          height={85}
        />
      </div>
    </RetroCard>
  );
}
