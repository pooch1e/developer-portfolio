/**
 * Streams — the data each platter throws off: one dashed track per slice,
 * running across the full frame behind the stack at that slice's height.
 */
import { Mesh, MeshBasicNodeMaterial, NoBlending, PlaneGeometry } from 'three/webgpu';
import {
  Fn, abs, exp2, floor, fract, positionGeometry, screenSize, screenUV, sign, smoothstep, step, vec4,
} from 'three/tsl';
import { SLICES, SLICE_GAP, TILT, type Uniforms } from './uniforms';
import { dither, random } from './shading/oneBit';
import { slicePhase, sliceRead, sliceRewriting, sliceSeed } from './shading/platter';

/** Height of one slice as the tilted camera sees it. */
const TRACK_HEIGHT = SLICE_GAP * Math.cos(TILT);

const createMaterial = (uniforms: Uniforms) => {
  const material = new MeshBasicNodeMaterial({
    transparent: true,
    blending: NoBlending,
    depthTest: false,
    depthWrite: false,
  });
  material.vertexNode = vec4(positionGeometry.xy, 0.5, 1);

  material.fragmentNode = Fn(() => {
    const { view, ink } = uniforms;
    const x = screenUV.x.sub(0.5).mul(view.x).sub(view.z);
    const y = screenUV.y.oneMinus().sub(0.5).mul(view.y).sub(view.w);

    const track = y.div(TRACK_HEIGHT).add(SLICES / 2);
    const id = floor(track);
    const inStack = step(0, id).mul(step(id, SLICES - 1));
    const fromCentre = abs(fract(track).sub(0.5)).mul(TRACK_HEIGHT);
    const pixels = fromCentre.div(view.y).mul(screenSize.y);

    // Dashes run outwards from the stack, thinning out before they reach the text.
    const seed = sliceSeed(id, uniforms);
    const outward = abs(x).sub(slicePhase(id, uniforms).abs().mul(4)).add(64);
    const bits = exp2(floor(random(id, seed, 5).mul(4)).add(1));
    const cell = floor(outward.mul(bits));
    const busy = step(0.55, random(id, seed, 6));
    const dash = step(0.72, random(cell, id, sign(x).add(seed))).mul(busy);
    const near = smoothstep(uniforms.quiet, uniforms.quiet.add(0.12), screenUV.x);

    // Most tracks are one drawn pixel tall, a few are bars of five.
    const reach = step(0.8, random(id, seed, 7)).mul(2).add(0.5);
    const data = dither(dash.mul(near)).mul(step(pixels, reach));

    // A full line wherever the read head or a rewrite is passing.
    const event = sliceRead(id, uniforms).max(sliceRewriting(id, uniforms));
    const line = event.mul(step(pixels, 0.5)).mul(step(uniforms.quiet, screenUV.x));

    const on = data.max(line).mul(inStack);
    return vec4(ink.mul(on), on);
  })();

  return material;
};

export const createStreams = (uniforms: Uniforms) => {
  const streams = new Mesh(new PlaneGeometry(2, 2), createMaterial(uniforms));
  streams.frustumCulled = false;
  streams.renderOrder = -1;
  return streams;
};
