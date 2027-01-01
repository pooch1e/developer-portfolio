/**
 * Stack — the home page sculpture: instanced platters, each printed with its
 * own barcode track around the rim and dithered on top.
 */
import { CylinderGeometry, InstancedMesh, MeshBasicNodeMaterial, NoBlending } from 'three/webgpu';
import {
  Fn, atan, dot, exp2, float, floor, fract, instanceIndex, length, mix, normalGeometry,
  normalize, positionGeometry, pow, smoothstep, step, varying, vec3, vec4,
} from 'three/tsl';
import { SLICES, SLICE_GAP, type Uniforms } from './uniforms';
import { dither, random } from './shading/oneBit';
import {
  slicePhase, sliceRadius, sliceRead, sliceRewriting, sliceSeed,
} from './shading/platter';

const PLATTER_THICKNESS = SLICE_GAP * 0.72;
const LIGHT = normalize(vec3(-0.75, 0.35, 0.6));

const createMaterial = (uniforms: Uniforms) => {
  // Ink pixels are opaque and paper pixels fully clear, so the page background
  // shows through while depth still hides what's behind each platter.
  const material = new MeshBasicNodeMaterial({ transparent: true, blending: NoBlending });
  const index = float(instanceIndex);
  const radius = varying(sliceRadius(index, uniforms));
  const slice = varying(index);

  material.positionNode = Fn(() => {
    const y = index.sub((SLICES - 1) / 2).mul(SLICE_GAP);
    const rim = positionGeometry.xz.mul(radius);
    return vec3(rim.x, positionGeometry.y.mul(PLATTER_THICKNESS).add(y), rim.y);
  })();

  material.fragmentNode = Fn(() => {
    const id = floor(slice.add(0.5));
    const seed = sliceSeed(id, uniforms);
    const turn = atan(positionGeometry.z, positionGeometry.x).div(Math.PI * 2);
    const angle = fract(turn.add(slicePhase(id, uniforms)).add(2));

    // Rim: 32 to 256 bits per turn, lit from the left.
    const bits = exp2(floor(random(id, seed, 3).mul(4)).add(5));
    const bit = step(0.5, random(floor(angle.mul(bits)), id, seed));
    const light = dot(normalize(vec3(normalGeometry)), LIGHT).mul(0.5).add(0.5);
    const lit = smoothstep(0.1, 0.95, light);
    // Bits print solid; only the unlit side picks up any tone between them.
    const paper = pow(lit.oneMinus(), 3).mul(0.55).mul(uniforms.dark.oneMinus());
    const print = mix(float(1), lit.mul(1.6).add(0.12), uniforms.dark);
    const rim = mix(paper, print, bit);

    // Top: falls into shadow towards the platter above.
    const reach = length(positionGeometry.xz).mul(radius);
    const above = sliceRadius(id.add(1), uniforms);
    const fall = smoothstep(above, above.add(0.55), reach);
    const top = mix(pow(fall.oneMinus(), 1.5).mul(0.62), pow(fall, 2).mul(0.22), uniforms.dark);

    const isTop = step(0.5, normalGeometry.y);
    const solid = sliceRead(id, uniforms).max(sliceRewriting(id, uniforms));
    const ink = dither(mix(rim, top, isTop).max(solid));
    return vec4(uniforms.ink.mul(ink), ink);
  })();

  return material;
};

export const createStack = (uniforms: Uniforms) => {
  const stack = new InstancedMesh(
    new CylinderGeometry(1, 1, 1, 128, 1),
    createMaterial(uniforms),
    SLICES
  );
  // Platters are placed in the vertex shader, so CPU bounds would be wrong.
  stack.frustumCulled = false;
  return stack;
};
