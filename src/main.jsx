import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles/global.css';
import './styles/animations.css';
import './styles/components.css';

if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

const resetScrollToTopOnLoad = () => {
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

resetScrollToTopOnLoad();
window.addEventListener('DOMContentLoaded', resetScrollToTopOnLoad, { once: true });
window.addEventListener('load', resetScrollToTopOnLoad, { once: true });
window.addEventListener('pageshow', (event) => {
  if (event.persisted) {
    resetScrollToTopOnLoad();
  }
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
