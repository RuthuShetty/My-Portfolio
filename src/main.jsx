import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles/global.css';
import './styles/animations.css';
import './styles/hero.css';
import './styles/navbar.css';
import './styles/retro-card.css';
import './styles/cards.css';
import './styles/about-secret-footer.css';
import './styles/responsive.css';
import './styles/achievements-modals.css';
import './styles/theme-dark.css';

const resetScrollToTopOnLoad = () => {
  if (window.location.hash) {
    return;
  }
  const html = document.documentElement;
  const prevScrollBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = 'auto';
  window.scrollTo(0, 0);
  html.scrollTop = 0;
  if (document.body) {
    document.body.scrollTop = 0;
  }
  html.style.scrollBehavior = prevScrollBehavior;
};

const scrollToHashTarget = (behavior = 'auto') => {
  const rawHash = window.location.hash;
  if (!rawHash || rawHash.length <= 1) {
    return false;
  }
  let targetId = '';
  try {
    targetId = decodeURIComponent(rawHash.slice(1));
  } catch {
    targetId = rawHash.slice(1);
  }
  const target = document.getElementById(targetId);
  if (!target) {
    return false;
  }
  const html = document.documentElement;
  const prevScrollBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = behavior;
  target.scrollIntoView({ behavior, block: 'start' });
  html.style.scrollBehavior = prevScrollBehavior;
  return true;
};

const scheduleHashScroll = () => {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      scrollToHashTarget('auto');
    });
  });
};

if (!window.location.hash) {
  if ('scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual';
  }
  resetScrollToTopOnLoad();
  window.addEventListener('DOMContentLoaded', resetScrollToTopOnLoad, { once: true });
  window.addEventListener('load', resetScrollToTopOnLoad, { once: true });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      resetScrollToTopOnLoad();
    }
  });
}

window.addEventListener('hashchange', () => {
  if (window.location.hash) {
    scrollToHashTarget('smooth');
  }
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

if (window.location.hash) {
  scheduleHashScroll();
  window.addEventListener('load', () => scrollToHashTarget('auto'), { once: true });
  document.fonts?.ready?.then(() => scrollToHashTarget('auto'));
}
