/**
 * One-bit shading helpers — ordered dithering and hashed barcodes. The canvas
 * is rendered at the size of its visible pixels, so screenCoordinate is
 * already on the pixel grid.
 */
import { Fn, floor, fract, hash, mul, screenCoordinate, step, vec2 } from 'three/tsl';
import type { Node } from 'three/webgpu';
import type { ShaderNodeObject } from 'three/tsl';

export type N = ShaderNodeObject<Node>;

/** One level of the recursive Bayer matrix. */
const bayer2 = (p: N): N => {
  const cell = floor(p);
  return fract(cell.x.mul(0.5).add(cell.y.mul(cell.y).mul(0.75)));
};

/** 8x8 Bayer threshold for the current pixel, 0..1. */
export const bayer8 = Fn(() => {
  const p = vec2(screenCoordinate.xy);
  return bayer2(p.mul(0.25))
    .mul(0.0625)
    .add(bayer2(p.mul(0.5)).mul(0.25))
    .add(bayer2(p))
    .add(1 / 128);
});

/** 1 where a tone of 0..1 should print as ink, 0 elsewhere. */
export const dither = (tone: N): N => step(bayer8(), tone);

/** Stable random 0..1 from up to three values. */
export const random = (a: N, b: N | number = 0, c: N | number = 0): N =>
  hash(a.add(mul(b, 157.31)).add(mul(c, 2713.7)).add(4096));
