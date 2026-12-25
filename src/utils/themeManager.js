import { ASSETS } from '../config/assets';

export const THEME_STORAGE_KEY = 'ruthu-portfolio-theme';

export function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // Ignore storage read errors in restricted contexts
  }
  return 'light';
}

export function applyTheme(theme) {
  const normalized = theme === 'dark' ? 'dark' : 'light';
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = normalized;
    const favicon = document.querySelector('link[rel="icon"]');
    if (favicon) {
      favicon.setAttribute(
        'href',
        normalized === 'dark' ? ASSETS.siteLogoDark.src : ASSETS.siteLogo.src
      );
    }
  }
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, normalized);
  } catch {
    // Ignore storage write errors in restricted contexts
  }
  return normalized;
}
