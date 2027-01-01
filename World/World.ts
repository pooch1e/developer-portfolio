/**
 * World — the home page scene: a stack of data platters drawn in hard one-bit
 * ink. Owns the renderer, sizing, loop and teardown. Shaders are written in
 * TSL, so they run on WebGPU and fall back to WebGL 2 where it's missing.
 */
import { Clock, Scene, WebGPURenderer } from 'three/webgpu';
import { prefersReducedMotion } from '@/utils/motion';
import { createCamera, frameStack, type NavEdges } from './framing';
import { PointerControl } from './PointerControl';
import { createStack } from './stack';
import { createStreams } from './streams';
import { createUniforms } from './uniforms';

/** CSS pixels per drawn pixel. Chunky on purpose, to sit with Departure Mono. */
const PIXEL_SIZE = 2;
const MAX_DELTA = 0.1;
/** Start mid-flow so the first frame isn't every track lined up at zero. */
const START_TIME = 40;

const LIGHT_INK = 0x09090b;
const DARK_INK = 0xfafafa;

export class World {
  private readonly canvas = document.createElement('canvas');
  private readonly renderer: WebGPURenderer;
  private readonly scene = new Scene();
  private readonly camera = createCamera();
  private readonly clock = new Clock();
  private readonly uniforms = createUniforms();
  private readonly stack = createStack(this.uniforms);
  private readonly streams = createStreams(this.uniforms);
  private readonly pointer: PointerControl | null;
  private readonly resizeObserver: ResizeObserver;
  private ready = false;
  private disposed = false;

  constructor(
    private readonly frame: HTMLElement,
    /** The page nav drawn over the frame, which the stack keeps clear of. */
    private readonly nav: HTMLElement | null,
    isDark: boolean
  ) {
    this.canvas.className = 'block max-w-none [image-rendering:pixelated]';
    frame.append(this.canvas);
    this.renderer = new WebGPURenderer({ canvas: this.canvas, alpha: true, antialias: false });
    this.renderer.setClearColor(0x000000, 0);
    // Disposing destroys the GPU device, which three would log as an error.
    const reportLoss = this.renderer.onDeviceLost.bind(this.renderer);
    this.renderer.onDeviceLost = (info) => {
      if (!this.disposed) reportLoss(info);
    };
    this.uniforms.time.value = START_TIME;
    this.scene.add(this.streams, this.stack);

    this.pointer = prefersReducedMotion() ? null : new PointerControl(frame, this.uniforms);
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.setDarkMode(isDark);
  }

  async start() {
    await this.renderer.init();
    if (this.disposed) {
      this.renderer.dispose();
      return;
    }
    this.ready = true;
    this.resizeObserver.observe(this.frame);
    // The text above the nav can rewrap without the frame resizing, for example
    // when the web font arrives, so watch the header around the nav too.
    const header = this.nav?.closest('header');
    if (header) this.resizeObserver.observe(header);
    // With reduced motion the scene is a still, redrawn on resize and theme change.
    if (this.pointer) this.renderer.setAnimationLoop(() => this.tick());
  }

  setDarkMode(isDark: boolean) {
    this.uniforms.ink.value.setHex(isDark ? DARK_INK : LIGHT_INK);
    this.uniforms.dark.value = isDark ? 1 : 0;
    this.render();
  }

  dispose() {
    this.disposed = true;
    this.resizeObserver.disconnect();
    this.pointer?.dispose();
    for (const { geometry, material } of [this.stack, this.streams]) {
      geometry.dispose();
      material.dispose();
    }
    this.stack.dispose();
    this.canvas.remove();
    if (!this.ready) return;
    this.renderer.setAnimationLoop(null);
    this.renderer.dispose();
  }

  private resize() {
    const { clientWidth, clientHeight } = this.frame;
    if (!clientWidth || !clientHeight) return;
    // Round up and let the frame crop, so every drawn pixel stays square.
    const width = Math.ceil(clientWidth / PIXEL_SIZE);
    const height = Math.ceil(clientHeight / PIXEL_SIZE);
    this.renderer.setSize(width, height, false);
    this.canvas.style.width = `${width * PIXEL_SIZE}px`;
    this.canvas.style.height = `${height * PIXEL_SIZE}px`;
    frameStack(
      this.camera,
      this.uniforms,
      width * PIXEL_SIZE,
      height * PIXEL_SIZE,
      this.navEdges()
    );
    this.render();
  }

  private navEdges(): NavEdges {
    if (!this.nav) return { top: 0, right: 0 };
    const frame = this.frame.getBoundingClientRect();
    const nav = this.nav.getBoundingClientRect();
    // The frame is fixed and the nav scrolls, so measure as if scrolled to the top.
    return { top: nav.top + window.scrollY - frame.top, right: nav.right - frame.left };
  }

  private tick() {
    const delta = Math.min(this.clock.getDelta(), MAX_DELTA);
    this.uniforms.time.value += delta;
    this.pointer?.tick(delta);
    this.render();
  }

  private render() {
    if (this.ready) this.renderer.render(this.scene, this.camera);
  }
}
