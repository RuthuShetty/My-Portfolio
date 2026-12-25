import React from 'react';
import { TODO_DATA } from '../config/portfolioData';
import { SiteLogo } from './PixelIcons';
import { RetroCard } from './RetroCard';

export function TodoCard() {
  return (
    <RetroCard id="todo-list" title={TODO_DATA.heading} delayMs={240}>
      <div className="todo-card-content">
        <ul className="todo-list">
          {TODO_DATA.items.map((item) => (
            <li key={item} className="todo-item">
              <SiteLogo size={18} />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <p className="todo-updating-note">{TODO_DATA.note}</p>
      </div>
    </RetroCard>
  );
}
