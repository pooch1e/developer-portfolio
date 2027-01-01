/**
 * Framing — fits the orthographic camera to the frame and decides where the
 * stack sits: right of the text on wide frames. On tall ones it's sliced down
 * the middle by the frame's right edge, leaving the left side for the nav.
 */
import { OrthographicCamera } from 'three/webgpu';
import { MAX_RADIUS, SLICES, SLICE_GAP, TILT, type Uniforms } from './uniforms';

const CAMERA_DISTANCE = 20;
/** Width the home page header text takes up, in CSS pixels. */
const TEXT_WIDTH = 560;
/** Typical reach of the widest platters, in world units. */
const STACK_RADIUS = 1.6;
const STACK_HEIGHT = SLICES * SLICE_GAP * Math.cos(TILT);
/** How far the back of the top platter can rise above its centre. */
const TOP_RISE = MAX_RADIUS * Math.sin(TILT);
/** Gap kept between the nav and the sliced stack, in CSS pixels. */
const NAV_GAP = 16;

/** Where the nav sits, in CSS pixels from the frame's top left corner. */
export interface NavEdges {
  top: number;
  right: number;
}

interface Framing {
  /** Visible world width and height. */
  width: number;
  height: number;
  /** World offset of the stack's centre from the middle of the frame. */
  x: number;
  y: number;
  /** See `quiet` in the uniforms. */
  quiet: number;
}

export const createCamera = () => {
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, CAMERA_DISTANCE * 2);
  camera.position.set(0, Math.sin(TILT) * CAMERA_DISTANCE, Math.cos(TILT) * CAMERA_DISTANCE);
  camera.lookAt(0, 0, 0);
  return camera;
};

const frameWide = (frameWidth: number, frameHeight: number): Framing => {
  const height = STACK_HEIGHT * 1.06;
  const width = (height * frameWidth) / frameHeight;
  // On narrow wide frames the stack crops off the right edge, not into the text.
  const clearOfText = (TEXT_WIDTH / frameWidth - 0.5) * width + STACK_RADIUS;
  return { width, height, x: Math.max(width * 0.22, clearOfText), y: 0, quiet: TEXT_WIDTH / frameWidth };
};

const frameSliced = (frameWidth: number, frameHeight: number, nav: NavEdges): Framing => {
  // The floors keep a visible stack if zoomed text leaves it no room.
  const reach = Math.max(frameWidth - nav.right - NAV_GAP, frameWidth * 0.2);
  const drop = Math.max(frameHeight - nav.top + NAV_GAP, frameHeight * 0.2);
  // As big as the nav allows, while keeping most of the stack in the frame.
  const pixelsPerUnit = Math.min(reach / MAX_RADIUS, drop / (STACK_HEIGHT * 0.75));
  const width = frameWidth / pixelsPerUnit;
  const height = frameHeight / pixelsPerUnit;
  // Start level with the nav, or lower if the stack would end above the bottom.
  const levelWithNav = drop / pixelsPerUnit - height / 2 - TOP_RISE - STACK_HEIGHT / 2;
  const onTheFloor = (STACK_HEIGHT - height) / 2;
  return {
    width,
    height,
    x: width / 2,
    y: Math.min(levelWithNav, onTheFloor),
    quiet: (nav.right + NAV_GAP) / frameWidth,
  };
};

/** Updates the camera and `view` for a frame of the given size in CSS pixels. */
export const frameStack = (
  camera: OrthographicCamera,
  uniforms: Uniforms,
  frameWidth: number,
  frameHeight: number,
  nav: NavEdges
) => {
  const { width, height, x, y, quiet } =
    frameWidth > frameHeight
      ? frameWide(frameWidth, frameHeight)
      : frameSliced(frameWidth, frameHeight, nav);

  uniforms.view.value.set(width, height, x, y);
  uniforms.quiet.value = quiet;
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
