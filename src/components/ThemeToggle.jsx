import React from 'react';

export function ThemeToggle({ theme, onToggleTheme }) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      title={isDark ? 'Night Mode active — click for Day Mode' : 'Day Mode active — click for Night Mode'}
      onClick={onToggleTheme}
      className={`theme-toggle-btn ${isDark ? 'is-dark' : 'is-light'}`}
    >
      {/* Daytime sky & pixel clouds (visible in Light Mode) */}
      <span className="theme-toggle-sky theme-toggle-sky--day" aria-hidden="true">
        <svg
          width="54"
          height="24"
          viewBox="0 0 54 24"
          shapeRendering="crispEdges"
          className="theme-toggle-bg-svg"
        >
          <rect x="0" y="0" width="54" height="24" fill="#4EB4FF" />
          <circle cx="14" cy="12" r="22" fill="#6EC5FF" fillOpacity="0.45" />
          <circle cx="14" cy="12" r="15" fill="#92D6FF" fillOpacity="0.42" />
          {/* Layered crisp white/soft-blue pixel clouds on the right */}
          <rect x="33" y="12" width="10" height="4" fill="#BFE7FF" />
          <rect x="27" y="15" width="27" height="9" fill="#CBEBFF" />
          <rect x="40" y="7" width="8" height="5" fill="#CBEBFF" />
          <rect x="37" y="15" width="12" height="4" fill="#FFFFFF" />
          <rect x="42" y="10" width="10" height="6" fill="#FFFFFF" />
          <rect x="30" y="18" width="24" height="6" fill="#FFFFFF" />
        </svg>
      </span>

      {/* Nighttime sky & pixel stars (visible in Dark Mode) */}
      <span className="theme-toggle-sky theme-toggle-sky--night" aria-hidden="true">
        <svg
          width="54"
          height="24"
          viewBox="0 0 54 24"
          shapeRendering="crispEdges"
          className="theme-toggle-bg-svg"
        >
          <rect x="0" y="0" width="54" height="24" fill="#10152F" />
          <circle cx="40" cy="12" r="22" fill="#192344" fillOpacity="0.72" />
          <circle cx="40" cy="12" r="15" fill="#26365F" fillOpacity="0.75" />
          {/* Pixel stars & 4-point sparkles on the left */}
          <rect x="9" y="5" width="2" height="2" fill="#FFFFFF" />
          <rect x="8" y="6" width="4" height="1" fill="#B8C9F0" />
          <rect x="9" y="4" width="1" height="4" fill="#B8C9F0" />
          <rect x="6" y="13" width="1" height="1" fill="#B8C9F0" />
          <rect x="13" y="17" width="2" height="2" fill="#72C9E8" />
          <rect x="19" y="8" width="1" height="1" fill="#FFFFFF" />
          <rect x="24" y="14" width="2" height="2" fill="#FFFFFF" />
          <rect x="23" y="15" width="4" height="1" fill="#72C9E8" />
          <rect x="24" y="13" width="1" height="4" fill="#72C9E8" />
          <rect x="27" y="6" width="1" height="1" fill="#B8C9F0" />
        </svg>
      </span>

      {/* Sliding Sun / Moon Thumb */}
      <span className="theme-toggle-thumb" aria-hidden="true">
        <span className="theme-toggle-face theme-toggle-face--sun">
          <svg
            width="20"
            height="20"
            viewBox="0 0 12 12"
            shapeRendering="crispEdges"
          >
            <rect x="3" y="1" width="6" height="10" fill="#F5A623" />
            <rect x="2" y="2" width="8" height="8" fill="#F5A623" />
            <rect x="1" y="3" width="10" height="6" fill="#F5A623" />
            <rect x="3" y="2" width="6" height="8" fill="#FFD83D" />
            <rect x="2" y="3" width="8" height="6" fill="#FFD83D" />
            <rect x="3" y="3" width="2" height="2" fill="#FFF49C" />
          </svg>
        </span>

        <span className="theme-toggle-face theme-toggle-face--moon">
          <svg
            width="20"
            height="20"
            viewBox="0 0 12 12"
            shapeRendering="crispEdges"
          >
            <rect x="3" y="1" width="6" height="10" fill="#B8C9F0" />
            <rect x="2" y="2" width="8" height="8" fill="#B8C9F0" />
            <rect x="1" y="3" width="10" height="6" fill="#B8C9F0" />
            <rect x="3" y="2" width="6" height="7" fill="#E3ECFF" />
            <rect x="2" y="3" width="7" height="5" fill="#E3ECFF" />
            {/* Three pixel craters matching the reference moon */}
            <rect x="3" y="4" width="2" height="2" fill="#829BD8" />
            <rect x="7" y="3" width="1" height="1" fill="#829BD8" />
            <rect x="6" y="7" width="2" height="2" fill="#829BD8" />
          </svg>
        </span>
      </span>
    </button>
  );
}
