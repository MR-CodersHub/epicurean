/**
 * 🌐 Global Application Core Architecture Engine
 * Handles interface themes, structural direction toggling,
 * and generic reusable component configurations.
 */
document.addEventListener('DOMContentLoaded', () => {
  initThemeEngine();
  initLayoutDirectionEngine();
});

/**
 * 🌗 Light/Dark System Preference Toggle Mechanism
 */
function initThemeEngine() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  
  // Detect current storage index or evaluate system preferences criteria
  const savedThemePreference = localStorage.getItem('theme-preference');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedThemePreference === 'dark' || (!savedThemePreference && systemPrefersDark)) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }

  if (themeToggleBtn && !themeToggleBtn.dataset.themeListenerAttached) {
    themeToggleBtn.dataset.themeListenerAttached = 'true';
    themeToggleBtn.addEventListener('click', () => {
      const globalClassList = document.documentElement.classList;
      
      if (globalClassList.contains('dark')) {
        globalClassList.remove('dark');
        localStorage.setItem('theme-preference', 'light');
      } else {
        globalClassList.add('dark');
        localStorage.setItem('theme-preference', 'dark');
      }
    });
  }
}

/**
 * 🌍 RTL / LTR Internationalization Orientation Handler
 * Persists direction preference in localStorage so it is
 * maintained when navigating between pages.
 */
function initLayoutDirectionEngine() {
  const directionToggleBtn = document.getElementById('rtl-toggle');

  // --- Restore saved direction preference on every page load ---
  const savedDir = localStorage.getItem('layout-direction');
  if (savedDir === 'rtl') {
    document.documentElement.setAttribute('dir', 'rtl');
    document.documentElement.setAttribute('lang', 'ar');
  } else {
    document.documentElement.setAttribute('dir', 'ltr');
    document.documentElement.setAttribute('lang', 'en');
  }

  if (directionToggleBtn && !directionToggleBtn.dataset.directionListenerAttached) {
    directionToggleBtn.dataset.directionListenerAttached = 'true';
    directionToggleBtn.addEventListener('click', () => {
      const activeDirection = document.documentElement.getAttribute('dir');
      
      if (activeDirection === 'rtl') {
        document.documentElement.setAttribute('dir', 'ltr');
        document.documentElement.setAttribute('lang', 'en');
        localStorage.setItem('layout-direction', 'ltr');
      } else {
        document.documentElement.setAttribute('dir', 'rtl');
        document.documentElement.setAttribute('lang', 'ar');
        localStorage.setItem('layout-direction', 'rtl');
      }
    });
  }
}