/**
 * Framing — fits the orthographic camera to the frame and decides where the
 * stack sits: right of the text on wide frames, below it on tall ones.
 */
import { OrthographicCamera } from 'three/webgpu';
import { SLICES, SLICE_GAP, TILT, type Uniforms } from './uniforms';

const CAMERA_DISTANCE = 20;
/** Width the home page header text takes up, in CSS pixels. */
const TEXT_WIDTH = 560;
/** Typical reach of the widest platters, in world units. */
const STACK_RADIUS = 1.6;
const STACK_HEIGHT = SLICES * SLICE_GAP * Math.cos(TILT);

export const createCamera = () => {
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, CAMERA_DISTANCE * 2);
  camera.position.set(0, Math.sin(TILT) * CAMERA_DISTANCE, Math.cos(TILT) * CAMERA_DISTANCE);
  camera.lookAt(0, 0, 0);
  return camera;
};

/** Updates the camera and `view` for a frame of the given size in CSS pixels. */
export const frameStack = (
  camera: OrthographicCamera,
  { view, quiet }: Uniforms,
  frameWidth: number,
  frameHeight: number
) => {
  const wide = frameWidth > frameHeight;
  const height = STACK_HEIGHT * (wide ? 1.06 : 2.1);
  const width = (height * frameWidth) / frameHeight;
  // On narrow wide frames the stack crops off the right edge, not into the text.
  const clearOfText = (TEXT_WIDTH / frameWidth - 0.5) * width + STACK_RADIUS;
  const x = wide ? Math.max(width * 0.22, clearOfText) : 0;
  const y = wide ? 0 : height * -0.385;

  view.value.set(width, height, x, y);
  quiet.value = wide ? TEXT_WIDTH / frameWidth : -1;
  camera.left = -width / 2 - x;
  camera.right = width / 2 - x;
  camera.top = height / 2 - y;
  camera.bottom = -height / 2 - y;
  camera.updateProjectionMatrix();
};

/** Slice index at a height in the frame, where `v` runs 0 (top) to 1. */
export const sliceAt = (v: number, { view }: Uniforms) => {
  const y = (0.5 - v) * view.value.y - view.value.w;
  return y / Math.cos(TILT) / SLICE_GAP + SLICES / 2 - 0.5;
};
