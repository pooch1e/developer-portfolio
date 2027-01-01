/**
 * Theme context and the hook that reads it. Kept apart from ThemeProvider so
 * that file only exports a component and fast refresh keeps working.
 */
import { createContext, useContext } from 'react';

export const ThemeContext = createContext<{
  isDark: boolean;
  toggleTheme: () => void;
}>({ isDark: false, toggleTheme: () => {} });

export function useTheme() {
  return useContext(ThemeContext);
}
