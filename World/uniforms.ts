/**
 * Uniforms shared by every material in the home scene, plus the constants
 * that describe the stack. One object, so the CPU side has a single place to
 * write and the shaders a single place to read.
 */
import { Color, Vector2, Vector4 } from 'three/webgpu';
import { uniform } from 'three/tsl';

/** Number of platters in the stack. */
export const SLICES = 38;
/** World-space distance between platter centres. */
export const SLICE_GAP = 0.116;
/** Widest a platter can get, in world units. */
export const MAX_RADIUS = 1.75;
/** Downward tilt of the camera, in radians. */
export const TILT = 0.42;

export const createUniforms = () => ({
  time: uniform(0),
  ink: uniform(new Color()),
  /** 1 in dark mode, where ink is light and shading flips to match. */
  dark: uniform(0),
  /** Visible world area: width, height, and the stack's centre x, y. */
  view: uniform(new Vector4(1, 1, 0, 0)),
  /** Where tracks fade in from the left edge, 0..1, so they stay off the text. */
  quiet: uniform(0),
  /** x: pointer drag around the stack, y: platter index under the pointer. */
  pointer: uniform(new Vector2(0, SLICES / 2)),
  /** Eased 0..1, how strongly the pointer is holding the platters. */
  grip: uniform(0),
  /** Current pattern; each click rewrites the stack with the next one. */
  seed: uniform(0),
  /** x: platter the last click hit, y: how many platters the rewrite has crossed. */
  rewrite: uniform(new Vector2(0, SLICES * 2)),
});

export type Uniforms = ReturnType<typeof createUniforms>;
