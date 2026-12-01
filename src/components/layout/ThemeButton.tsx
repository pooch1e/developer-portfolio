/**
 * ThemeButton — fixed light/dark toggle pinned to the right edge of the
 * viewport.
 */
import { useTheme } from '../../provider/ThemeContext.tsx';

export default function ThemeButton() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-1/2 right-0 z-50 -translate-y-1/2 flex items-center gap-2 px-3 py-2 font-departure text-sm text-text-primary hover:text-text-secondary transition-colors duration-200 [writing-mode:vertical-rl]"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <span aria-hidden="true" className="w-2.5 h-2.5 border-2 border-current rounded-ui" />
      {isDark ? 'Light' : 'Dark'}
    </button>
  );
}
