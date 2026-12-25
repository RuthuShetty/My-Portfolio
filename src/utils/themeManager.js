export const THEME_STORAGE_KEY = 'ruthu-portfolio-theme';

export const FAVICON_PATHS = {
  light: '/assets/favicon-light.png',
  dark: '/assets/favicon-dark.png',
};

export function updateFavicon(theme) {
  if (typeof document === 'undefined') {
    return;
  }
  const normalized = theme === 'dark' ? 'dark' : 'light';
  const nextHref = FAVICON_PATHS[normalized];
  let favicon =
    document.getElementById('site-favicon') ||
    document.querySelector('link[rel*="icon"]');

  if (!favicon) {
    favicon = document.createElement('link');
    favicon.id = 'site-favicon';
    favicon.rel = 'icon';
    favicon.type = 'image/png';
    document.head.appendChild(favicon);
  }

  if (favicon.getAttribute('href') !== nextHref) {
    favicon.setAttribute('href', nextHref);
  }
}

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
    updateFavicon(normalized);
  }
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, normalized);
  } catch {
    // Ignore storage write errors in restricted contexts
  }
  return normalized;
}
