/**
 * Swarm — makes a point cloud burst apart and gather around the pointer.
 * Patched into PointsMaterial's vertex shader after projection, so it works in
 * NDC and the pointer maps straight onto the canvas whatever the model's
 * rotation. Each point gets a stable random seed from its position: the seed
 * staggers its start, picks a burst direction, and sets its slot in the cloud.
 */
import { MathUtils, Vector2, type PointsMaterial } from 'three';

const ENTER_SECONDS = 0.9;
const EXIT_SECONDS = 0.6;
const FOLLOW_RATE = 10;

const HEADER = /* glsl */ `
uniform vec2 uMouse;
uniform float uSwarm;
float swarmHash(vec3 p) {
  return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
}
`;

const DISPLACE = /* glsl */ `
{
  float seed = swarmHash(position);
  float angle = swarmHash(position + 1.7) * 6.28318;
  vec2 dir = vec2(cos(angle), sin(angle));
  float p = clamp((uSwarm - seed * 0.3) / 0.7, 0.0, 1.0);
  float burst = sin(p * 3.14159) * (0.3 + seed * 0.7);
  vec2 target = uMouse + dir * sqrt(seed) * 0.22;
  vec2 ndc = gl_Position.xy / gl_Position.w;
  ndc = mix(ndc, target, smoothstep(0.35, 1.0, p)) + dir * burst;
  gl_Position.xy = ndc * gl_Position.w;
}
`;

export class Swarm {
  private readonly uniforms = {
    uMouse: { value: new Vector2() },
    uSwarm: { value: 0 },
  };
  private readonly pointer = new Vector2();
  private active = false;

  constructor(material: PointsMaterial) {
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, this.uniforms);
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>\n${HEADER}`)
        .replace('#include <project_vertex>', `#include <project_vertex>\n${DISPLACE}`);
    };
  }

  /** Pointer in NDC: -1..1 on both axes, y up. */
  setPointer(x: number, y: number) {
    this.pointer.set(x, y);
  }

  setActive(active: boolean) {
    // Start at the pointer rather than sweeping in from where it last left.
    if (active && !this.active) this.uniforms.uMouse.value.copy(this.pointer);
    this.active = active;
  }

  tick(delta: number) {
    const { uMouse, uSwarm } = this.uniforms;
    const step = this.active ? delta / ENTER_SECONDS : -delta / EXIT_SECONDS;
    uSwarm.value = MathUtils.clamp(uSwarm.value + step, 0, 1);
    uMouse.value.lerp(this.pointer, 1 - Math.exp(-delta * FOLLOW_RATE));
  }
}
