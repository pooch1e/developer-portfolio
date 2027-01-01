/**
 * ThemeProvider — holds light/dark state, persists it, and crossfades the
 * whole page between themes with a single view transition (instant swap when
 * the API is missing or reduced motion is requested).
 */
import { useEffect, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { prefersReducedMotion } from '@/utils/motion';
import { ThemeContext } from './useTheme';

function applyThemeClass(isDark: boolean) {
  document.documentElement.classList.toggle('dark', isDark);
}

function readInitialTheme(): boolean {
  const saved = localStorage.getItem('theme');
  if (saved) return saved === 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(readInitialTheme);

  useEffect(() => {
    applyThemeClass(isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleTheme = () => {
    const next = !isDark;
    const apply = () => {
      applyThemeClass(next);
      flushSync(() => setIsDark(next));
    };

    if (!document.startViewTransition || prefersReducedMotion()) {
      apply();
      return;
    }
    document.startViewTransition(apply);
  };

  return <ThemeContext.Provider value={{ isDark, toggleTheme }}>{children}</ThemeContext.Provider>;
}
