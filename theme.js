'use strict';
(() => {
  const key = 'portfolio-color-theme';
  const root = document.documentElement;
  try {
    if (localStorage.getItem(key) === 'dark') root.dataset.theme = 'dark';
  } catch { /* Light is the default when storage is unavailable. */ }
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.theme-switch');
    const meta = document.querySelector('meta[name="theme-color"]');
    const apply = (theme) => {
      root.dataset.theme = theme;
      const dark = theme === 'dark';
      button.textContent = dark ? 'Light mode' : 'Dark mode';
      button.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      if (meta) meta.content = dark ? '#1b1916' : '#f5f0e6';
    };
    apply(root.dataset.theme === 'dark' ? 'dark' : 'light');
    button.hidden = false;
    button.addEventListener('click', () => {
      const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      apply(theme);
      try { localStorage.setItem(key, theme); } catch { /* Still usable in this tab. */ }
    });
  });
})();
