import React, { useEffect, useRef, useState } from 'react';
import { ASSETS } from '../config/assets';
import { TODO_DATA, TODO_STATUS_META } from '../config/portfolioData';
import { TodoPixelHeart } from './PixelIcons';
import { RetroCard } from './RetroCard';

export function TodoCard() {
  const [openTooltipId, setOpenTooltipId] = useState(null);
  const listRef = useRef(null);
  const openedByHoverAtRef = useRef(0);

  useEffect(() => {
    const handleOutside = (e) => {
      if (listRef.current && !listRef.current.contains(e.target)) {
        setOpenTooltipId(null);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenTooltipId(null);
      }
    };
    document.addEventListener('pointerdown', handleOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleMouseEnter = (id, event) => {
    openedByHoverAtRef.current = event.timeStamp;
    setOpenTooltipId(id);
  };

  const handleTap = (id, event) => {
    if (event.timeStamp - openedByHoverAtRef.current < 250) {
      return;
    }
    setOpenTooltipId((prev) => (prev === id ? null : id));
  };

  return (
    <RetroCard id="todo-list" title={TODO_DATA.heading} delayMs={240}>
      <div className="todo-card-content">
        <div className="todo-main-row">
          <ul className="todo-list" ref={listRef}>
            {TODO_DATA.items.map((item) => {
              const statusMeta = TODO_STATUS_META[item.status] || TODO_STATUS_META.empty;
              const isOpen = openTooltipId === item.id;
              const tooltipId = `todo-tooltip-${item.id}`;

              return (
                <li key={item.id} className="todo-item">
                  <button
                    type="button"
                    data-sfx-skip="true"
                    className={`todo-heart-btn ${isOpen ? 'is-tooltip-open' : ''}`}
                    aria-label={`${item.label} status: ${statusMeta.label}`}
                    aria-describedby={tooltipId}
                    onMouseEnter={(e) => handleMouseEnter(item.id, e)}
                    onMouseLeave={() => setOpenTooltipId((prev) => (prev === item.id ? null : prev))}
                    onFocus={() => setOpenTooltipId(item.id)}
                    onBlur={() => setOpenTooltipId((prev) => (prev === item.id ? null : prev))}
                    onClick={(e) => handleTap(item.id, e)}
                  >
                    <span id={tooltipId} role="tooltip" className="todo-heart-tooltip">
                      {statusMeta.label}
                    </span>
                    <TodoPixelHeart status={item.status} size={20} />
                  </button>
                  <span className="todo-item-text">{item.label}</span>
                </li>
              );
            })}
          </ul>

          <div className="todo-tangela-deco anim-bob" aria-hidden="true">
            <img
              src={ASSETS.tangela.src}
              alt=""
              className="pixel-img"
              loading="lazy"
              width={264}
              height={242}
            />
          </div>
        </div>

        <p className="todo-updating-note">{TODO_DATA.note}</p>
      </div>
    </RetroCard>
  );
}
