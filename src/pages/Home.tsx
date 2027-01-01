/**
 * Home — full-viewport splash that mounts the Three.js World into a framed
 * panel and keeps its ink in sync with the active theme.
 */
import { useEffect, useLayoutEffect, useRef } from 'react';
import { MAIN_NAV_ID } from '@/components/layout/mainNav';
import { useTheme } from '@/provider/useTheme';
import { World } from '@world/World';

export default function Home() {
  const frameRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<World | null>(null);
  const { isDark } = useTheme();
  const currentIsDark = useRef(isDark);

  useEffect(() => {
    if (!frameRef.current) return;
    const nav = document.getElementById(MAIN_NAV_ID);
    const world = new World(frameRef.current, nav, currentIsDark.current);
    worldRef.current = world;
    world.start().catch((error) => console.error('Home scene failed to start', error));

    return () => {
      world.dispose();
      worldRef.current = null;
    };
  }, []);

  // Layout effect so the canvas repaints inside the theme view transition's
  // update callback, before the new-state snapshot is captured.
  useLayoutEffect(() => {
    currentIsDark.current = isDark;
    worldRef.current?.setDarkMode(isDark);
  }, [isDark]);

  return (
    <section className="fixed inset-0 z-20 bg-bg-primary p-8">
      <div
        ref={frameRef}
        aria-hidden="true"
        className="h-full w-full overflow-hidden rounded-ui border-2 border-border-strong"
      />
    </section>
  );
}
