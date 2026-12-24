import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { TODO_DATA } from '../config/portfolioData';
import { RetroCard } from './RetroCard';

const TODO_STORAGE_KEY = 'ruthu_portfolio_todo_state_v1';

function loadInitialTodoState() {
  const initial = {};
  TODO_DATA.items.forEach((item) => {
    initial[item.id] = Boolean(item.completed);
  });

  try {
    const raw = window.localStorage?.getItem(TODO_STORAGE_KEY);
    if (!raw) return initial;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      TODO_DATA.items.forEach((item) => {
        if (typeof parsed[item.id] === 'boolean') {
          initial[item.id] = parsed[item.id];
        }
      });
    }
  } catch {
    // Ignore storage read errors in restricted environments
  }

  return initial;
}

export function TodoCard() {
  const [completedMap, setCompletedMap] = useState(loadInitialTodoState);

  useEffect(() => {
    try {
      window.localStorage?.setItem(TODO_STORAGE_KEY, JSON.stringify(completedMap));
    } catch {
      // Ignore storage write errors
    }
  }, [completedMap]);

  const toggleItem = (id) => {
    setCompletedMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <RetroCard id="todo-list" title={TODO_DATA.heading} delayMs={240}>
      <ul className="todo-list">
        {TODO_DATA.items.map((item) => {
          const isChecked = Boolean(completedMap[item.id]);
          return (
            <li key={item.id} className="todo-list-row">
              <button
                type="button"
                role="checkbox"
                aria-checked={isChecked}
                onClick={() => toggleItem(item.id)}
                className={`todo-item-btn ${isChecked ? 'is-completed' : ''}`}
              >
                <span className="todo-checkbox-box" aria-hidden="true">
                  {isChecked && <Check size={14} strokeWidth={3} />}
                </span>
                <span className="todo-item-label">{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </RetroCard>
  );
}
