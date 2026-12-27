'use client';

import { useEffect, useState } from 'react';

type Theme = 'dark' | 'light';
type ViewMode = 'desktop' | 'iphone';

export default function SiteControls() {
  const [theme, setTheme] = useState<Theme>('dark');
  const [view, setView] = useState<ViewMode>('desktop');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const savedTheme = localStorage.getItem('sp-theme');
      const savedView = localStorage.getItem('sp-view');
      const initialTheme: Theme = savedTheme === 'light' ? 'light' : 'dark';
      const initialView: ViewMode =
        savedView === 'iphone' && window.innerWidth >= 560
          ? 'iphone'
          : 'desktop';
      setTheme(initialTheme);
      setView(initialView);
      document.documentElement.dataset.theme = initialTheme;
      document.documentElement.dataset.view = initialView;
    } catch {
      document.documentElement.dataset.theme = 'dark';
      document.documentElement.dataset.view = 'desktop';
    }
  }, []);

  function toggleTheme() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('sp-theme', next);
    } catch {
      // ignore storage errors
    }
  }

  function toggleView() {
    const next: ViewMode = view === 'desktop' ? 'iphone' : 'desktop';
    setView(next);
    document.documentElement.dataset.view = next;
    try {
      localStorage.setItem('sp-view', next);
    } catch {
      // ignore storage errors
    }
  }

  if (!mounted) return null;

  return (
    <div className="site-controls" role="toolbar" aria-label="Display options">
      <button
        type="button"
        className={theme === 'light' ? 'ctrl-btn active' : 'ctrl-btn'}
        onClick={toggleTheme}
        aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
      >
        {theme === 'dark' ? (
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
          </svg>
        ) : (
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
          </svg>
        )}
        <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
      </button>

      <span className="ctrl-divider" aria-hidden="true" />

      <button
        type="button"
        className={view === 'iphone' ? 'ctrl-btn ctrl-iphone active' : 'ctrl-btn ctrl-iphone'}
        onClick={toggleView}
        aria-label={view === 'iphone' ? 'Switch to desktop view' : 'Switch to iPhone mockup view'}
        title={view === 'iphone' ? 'Desktop view' : 'iPhone view'}
      >
        {view === 'iphone' ? (
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="2" y="4" width="20" height="13" rx="2" />
            <path d="M8 21h8M12 17v4" />
          </svg>
        ) : (
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="6" y="2" width="12" height="20" rx="3" />
            <path d="M11 18h2" />
          </svg>
        )}
        <span>{view === 'iphone' ? 'Desktop' : 'iPhone'}</span>
      </button>
    </div>
  );
}
