import React, { useEffect, useState } from 'react';
import { BIRTHDATE } from '../config/portfolioData';
import { calculateLevelProgress } from '../utils/levelProgress';
import { PixelStar } from './PixelIcons';

export function LevelProgressBar() {
  const [progress, setProgress] = useState(() => calculateLevelProgress(BIRTHDATE));

  useEffect(() => {
    let midnightTimer = null;

    const refreshIfNeeded = () => {
      const next = calculateLevelProgress(BIRTHDATE);
      setProgress((prev) =>
        prev.localDateKey === next.localDateKey &&
        prev.level === next.level &&
        prev.elapsedDays === next.elapsedDays &&
        prev.totalDays === next.totalDays
          ? prev
          : next
      );
    };

    const scheduleMidnightUpdate = () => {
      const now = new Date();
      const nextMidnight = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1,
        0,
        0,
        1
      );
      const delayMs = Math.max(1000, nextMidnight.getTime() - now.getTime());
      midnightTimer = setTimeout(() => {
        refreshIfNeeded();
        scheduleMidnightUpdate();
      }, delayMs);
    };

    scheduleMidnightUpdate();

    // Also refresh if tab wakes up from sleep or crosses midnight while idle
    const intervalId = setInterval(refreshIfNeeded, 60_000);
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        refreshIfNeeded();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('focus', refreshIfNeeded);

    return () => {
      if (midnightTimer) clearTimeout(midnightTimer);
      clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('focus', refreshIfNeeded);
    };
  }, []);

  const roundedPercent = progress.percentage.toFixed(1);

  return (
    <div className="level-progress-wrap" aria-label={`Trainer Level ${progress.level}, ${progress.elapsedDays} of ${progress.totalDays} days`}>
      <div className="level-progress-header">
        <span className="level-badge">
          <PixelStar size={14} fill="#FFD83D" />
          <span>LEVEL {progress.level}</span>
        </span>
        <span className="level-days-text">
          {progress.elapsedDays} / {progress.totalDays}
        </span>
      </div>

      <div
        className="level-bar-track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={progress.totalDays}
        aria-valuenow={progress.elapsedDays}
        aria-valuetext={`Level ${progress.level}: ${progress.elapsedDays} of ${progress.totalDays} days (${roundedPercent}%)`}
      >
        <div
          className="level-bar-fill"
          style={{ width: `${progress.percentage}%` }}
        />
      </div>
    </div>
  );
}
