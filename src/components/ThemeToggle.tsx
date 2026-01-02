'use client';

import { useEffect, useState } from 'react';

export function ThemeToggle(): JSX.Element {
  const [theme, setTheme] = useState<'light' | 'dark' | 'monochrome'>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Check if server-side theme is already set (from EMBERDOCS_THEME env var)
    const serverTheme = document.documentElement.getAttribute('data-theme') as 'light' | 'dark' | 'monochrome' | null;
    
    // If server-side theme is set, respect it and don't override
    if (serverTheme) {
      setTheme(serverTheme);
      // Don't allow toggling if monochrome is set via env var
      if (serverTheme === 'monochrome') {
        return;
      }
      return;
    }

    // Only use localStorage/system preference if no server-side theme is set
    const stored = localStorage.getItem('theme') as 'light' | 'dark' | null;

    // Check system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    // Use stored preference, fallback to system preference, default to light
    const initial = stored ?? (prefersDark ? 'dark' : 'light');

    setTheme(initial);
    document.documentElement.setAttribute('data-theme', initial);
  }, []);

  const toggle = () => {
    // Don't toggle if monochrome theme is set via server
    const currentServerTheme = document.documentElement.getAttribute('data-theme');
    if (currentServerTheme === 'monochrome') {
      return;
    }

    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  };

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted) {
    return <div className="w-10 h-10" />;
  }

  // Don't show toggle button if monochrome theme is set
  if (theme === 'monochrome') {
    return <div className="w-10 h-10" />;
  }

  return (
    <button
      onClick={toggle}
      className="p-2 rounded-lg hover:bg-[var(--surface)] transition-colors"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
}
