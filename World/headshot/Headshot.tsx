/**
 * Headshot — renders a 3D head scan as a theme-aware point cloud that tips
 * with the pointer and swarms while hovered.
 */
import { useEffect, useLayoutEffect, useRef, type MouseEvent } from 'react';
import { useTheme } from '@/provider/useTheme';
import { prefersReducedMotion } from '@/utils/motion';
import { HeadshotScene } from './HeadshotScene';

const SCAN_URL = '/assets/draco/joelkscan2.glb';

export function Headshot() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<HeadshotScene | null>(null);
  const { isDark } = useTheme();
  const currentIsDark = useRef(isDark);

  useEffect(() => {
    if (!canvasRef.current) return;
    const scene = new HeadshotScene(canvasRef.current, currentIsDark.current);
    sceneRef.current = scene;
    scene.load(SCAN_URL).catch((error) => console.error('Head scan failed to load', error));

    return () => {
      scene.dispose();
      sceneRef.current = null;
    };
  }, []);

  // Layout effect so the points recolour inside the theme view transition.
  useLayoutEffect(() => {
    currentIsDark.current = isDark;
    sceneRef.current?.setDarkMode(isDark);
  }, [isDark]);

  const trackPointer = ({ clientX, clientY, currentTarget }: MouseEvent<HTMLCanvasElement>) => {
    const rect = currentTarget.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((clientY - rect.top) / rect.height) * 2 - 1;
    sceneRef.current?.setTilt(y);
    sceneRef.current?.swarm.setPointer(x, -y);
  };

  const handleEnter = (event: MouseEvent<HTMLCanvasElement>) => {
    trackPointer(event);
    if (!prefersReducedMotion()) sceneRef.current?.swarm.setActive(true);
  };

  const handleLeave = () => {
    sceneRef.current?.setTilt(0);
    sceneRef.current?.swarm.setActive(false);
  };

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Point cloud portrait of Joel, from a 3D scan"
      className="block aspect-square w-full max-w-[500px]"
      onMouseEnter={handleEnter}
      onMouseMove={trackPointer}
      onMouseLeave={handleLeave}
    />
  );
}
