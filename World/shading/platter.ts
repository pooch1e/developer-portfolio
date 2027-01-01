/**
 * Platter — per-slice behaviour shared by the stack and the streams behind
 * it, so a slice and the data it throws off always agree. Everything derives
 * from the slice index.
 */
import { abs, exp, floor, mx_noise_float, step, vec3 } from 'three/tsl';
import { MAX_RADIUS, SLICES, type Uniforms } from '../uniforms';
import { random, type N } from './oneBit';

/** Seconds the idle read head takes to travel the stack. */
const SWEEP_SECONDS = 11;

/** The pattern a slice is on: the new one once the rewrite has reached it. */
export const sliceSeed = (slice: N, { seed, rewrite }: Uniforms): N =>
  seed.add(step(abs(slice.sub(rewrite.x)), rewrite.y));

/** Pointer influence on a slice, falling off over a few neighbours. */
export const sliceGrip = (slice: N, { pointer, grip }: Uniforms): N => {
  const distance = slice.sub(pointer.y);
  return exp(distance.mul(distance).mul(-0.09)).mul(grip);
};

/** 1 on the single slice the idle read head is over. */
export const sliceRead = (slice: N, { time }: Uniforms): N => {
  const head = floor(time.div(SWEEP_SECONDS).fract().mul(SLICES * 1.3));
  return step(abs(slice.sub(head)), 0.5);
};

/** 1 on the slices the rewrite is crossing right now. */
export const sliceRewriting = (slice: N, { rewrite }: Uniforms): N =>
  step(abs(abs(slice.sub(rewrite.x)).sub(rewrite.y)), 0.8);

/** Turns around the stack: each slice runs at its own speed and direction. */
export const slicePhase = (slice: N, uniforms: Uniforms): N => {
  const speed = random(slice, 1).sub(0.5);
  return uniforms.time
    .mul(speed.mul(abs(speed)).mul(0.5))
    .add(sliceGrip(slice, uniforms).mul(uniforms.pointer.x).mul(0.35));
};

/** Radius of a slice: a slow swell along the stack, with hard outliers. */
export const sliceRadius = (slice: N, uniforms: Uniforms): N => {
  const seed = sliceSeed(slice, uniforms);
  const along = slice.div(SLICES - 1);
  const swell = mx_noise_float(
    vec3(along.mul(2.6), uniforms.time.mul(0.06), seed.mul(7.3))
  );
  const body = swell.mul(0.95).add(1);
  const roll = random(slice, seed, 2);
  const flange = step(0.74, roll).mul(roll.sub(0.74)).mul(2.4);
  const core = step(roll, 0.16).mul(0.4);
  return body
    .mul(flange.add(1).sub(core))
    .add(sliceGrip(slice, uniforms).mul(0.55))
    .clamp(0.18, MAX_RADIUS);
};
