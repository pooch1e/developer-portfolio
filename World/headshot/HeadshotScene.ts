/**
 * HeadshotScene — owns the renderer, camera and loop for the head scan on the
 * about page. The model sways on its own, tips with the pointer, and swarms
 * while hovered.
 */
import {
  Clock,
  PerspectiveCamera,
  PointsMaterial,
  Scene,
  WebGLRenderer,
  type Object3D,
} from 'three';
import { disposePointCloud, loadPointCloud } from './pointCloud';
import { Swarm } from './swarm';
import { prefersReducedMotion } from '@/utils/motion';

const MAX_PIXEL_RATIO = 2;
const MAX_DELTA = 0.1;
const SWAY_SPEED = 4;
const SWAY_ANGLE = 0.6;
const TILT_X = 0.3;

const LIGHT_POINTS = 0x000000;
const DARK_POINTS = 0xffffff;

export class HeadshotScene {
  readonly swarm: Swarm;
  private readonly renderer: WebGLRenderer;
  private readonly scene = new Scene();
  private readonly camera = new PerspectiveCamera(50, 1, 0.1, 100);
  private readonly clock = new Clock();
  private readonly material = new PointsMaterial({
    size: 0.02,
    transparent: true,
    opacity: 0.8,
  });
  private readonly resizeObserver: ResizeObserver;
  private readonly sway = !prefersReducedMotion();
  private model: Object3D | null = null;
  private tilt = 0;
  private disposed = false;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    isDark: boolean
  ) {
    this.renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO));
    this.camera.position.set(-0.3, 0, 4);
    this.swarm = new Swarm(this.material);
    this.setDarkMode(isDark);

    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(canvas);
    this.renderer.setAnimationLoop(() => this.frame());
  }

  async load(url: string) {
    const model = await loadPointCloud(url, this.material);
    // The component can unmount while the scan is still downloading.
    if (this.disposed) {
      disposePointCloud(model);
      return;
    }
    this.model = model;
    this.scene.add(model);
  }

  setDarkMode(isDark: boolean) {
    this.material.color.setHex(isDark ? DARK_POINTS : LIGHT_POINTS);
  }

  /** Vertical pointer position, -1 (top) to 1 (bottom). */
  setTilt(y: number) {
    this.tilt = -y * TILT_X;
  }

  dispose() {
    this.disposed = true;
    this.renderer.setAnimationLoop(null);
    this.resizeObserver.disconnect();
    if (this.model) disposePointCloud(this.model);
    this.material.dispose();
    this.renderer.dispose();
  }

  private resize() {
    const { clientWidth: width, clientHeight: height } = this.canvas;
    if (!width || !height) return;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
    this.renderer.render(this.scene, this.camera);
  }

  private frame() {
    this.swarm.tick(Math.min(this.clock.getDelta(), MAX_DELTA));
    if (this.model) {
      this.model.rotation.x = this.tilt;
      this.model.rotation.y = this.sway
        ? Math.sin(this.clock.elapsedTime * SWAY_SPEED) * SWAY_ANGLE
        : 0;
    }
    this.renderer.render(this.scene, this.camera);
  }
}
