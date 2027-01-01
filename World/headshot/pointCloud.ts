/**
 * Point cloud — loads a GLB scan and redraws its meshes as points, one per
 * vertex, sharing a single material.
 */
import { Mesh, Points, type BufferGeometry, type Object3D, type PointsMaterial } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const SCAN_SCALE = 5;
const SCAN_OFFSET_Y = -2.5;

function collectMeshes(root: Object3D): Mesh[] {
  const meshes: Mesh[] = [];
  root.traverse((child) => {
    if (child instanceof Mesh) meshes.push(child);
  });
  return meshes;
}

/** The scan's own materials and textures are never drawn, so free them. */
function disposeMaterials(mesh: Mesh) {
  for (const material of [mesh.material].flat()) {
    for (const value of Object.values(material)) {
      if (value?.isTexture) value.dispose();
    }
    material.dispose();
  }
}

export async function loadPointCloud(url: string, material: PointsMaterial): Promise<Object3D> {
  const { scene } = await new GLTFLoader().loadAsync(url);

  for (const mesh of collectMeshes(scene)) {
    const points = new Points(mesh.geometry, material);
    points.position.copy(mesh.position);
    points.quaternion.copy(mesh.quaternion);
    points.scale.copy(mesh.scale);
    mesh.parent?.add(points);
    mesh.removeFromParent();
    disposeMaterials(mesh);
  }

  scene.scale.setScalar(SCAN_SCALE);
  scene.position.set(0, SCAN_OFFSET_Y, 0);
  return scene;
}

export function disposePointCloud(root: Object3D) {
  root.traverse((child) => {
    if (child instanceof Points) (child.geometry as BufferGeometry).dispose();
  });
}
