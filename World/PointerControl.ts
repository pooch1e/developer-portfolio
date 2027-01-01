/**
 * PointerControl — turns pointer input into uniforms. Moving across the frame
 * grips the nearest platters and drags them round; pressing rewrites the whole
 * stack outwards from that platter.
 */
import { MathUtils } from 'three/webgpu';
import { sliceAt } from './framing';
import { SLICES, type Uniforms } from './uniforms';

const FOLLOW_RATE = 9;
const GRIP_RATE = 5;
const REWRITE_SLICES_PER_SECOND = 48;
const REWRITE_DONE = SLICES * 2;

export class PointerControl {
  private readonly target = { drag: 0, slice: SLICES / 2, grip: 0 };

  constructor(
    private readonly frame: HTMLElement,
    private readonly uniforms: Uniforms
  ) {
    // Moves are tracked on the window because the page header overlaps the frame.
    window.addEventListener('pointermove', this.onMove);
    document.documentElement.addEventListener('pointerleave', this.onLeave);
    frame.addEventListener('pointerdown', this.onPress);
  }

  tick(delta: number) {
    const { pointer, grip, rewrite } = this.uniforms;
    const { damp } = MathUtils;
    pointer.value.x = damp(pointer.value.x, this.target.drag, FOLLOW_RATE, delta);
    pointer.value.y = damp(pointer.value.y, this.target.slice, FOLLOW_RATE, delta);
    grip.value = damp(grip.value, this.target.grip, GRIP_RATE, delta);
    rewrite.value.y = Math.min(
      rewrite.value.y + delta * REWRITE_SLICES_PER_SECOND,
      REWRITE_DONE
    );
  }

  dispose() {
    window.removeEventListener('pointermove', this.onMove);
    document.documentElement.removeEventListener('pointerleave', this.onLeave);
    this.frame.removeEventListener('pointerdown', this.onPress);
  }

  private readonly onMove = (event: PointerEvent) => {
    const rect = this.frame.getBoundingClientRect();
    const u = (event.clientX - rect.left) / rect.width;
    const v = (event.clientY - rect.top) / rect.height;
    this.target.drag = u * 2 - 1;
    this.target.slice = sliceAt(v, this.uniforms);
    this.target.grip = u >= 0 && u <= 1 && v >= 0 && v <= 1 ? 1 : 0;
  };

  private readonly onLeave = () => {
    this.target.grip = 0;
  };

  private readonly onPress = (event: PointerEvent) => {
    this.onMove(event);
    const { seed, rewrite } = this.uniforms;
    seed.value += 1;
    rewrite.value.set(Math.round(this.target.slice), 0);
  };
}
