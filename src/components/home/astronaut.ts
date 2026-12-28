/** A floating astronaut built from smooth shapes, so it can be seen from every side. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

type Point = [number, number, number];
const vectors = (points: Point[]) => points.map((p) => new THREE.Vector3(...p));

export function createAstronaut() {
  const paint = (color: number, roughness: number, clearcoat = 0.3) => new THREE.MeshPhysicalMaterial({ color, roughness, clearcoat, clearcoatRoughness: 0.35 });
  const suit = paint(0xdcdce0, 0.55, 0.15);
  const blue = paint(0x3d33ee, 0.45);
  const sole = paint(0x2c24c4, 0.5);
  const glass = paint(0x050506, 0.07, 1);
  const cable = paint(0x101013, 0.3);
  const figure = new THREE.Group();

  function add(geometry: THREE.BufferGeometry, material: THREE.Material, at: Point = [0, 0, 0], stretch: Point = [1, 1, 1]) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...at);
    mesh.scale.set(...stretch);
    figure.add(mesh);
    return mesh;
  }
  const ball = (radius: number, material: THREE.Material, at: Point, stretch?: Point) =>
    add(new THREE.SphereGeometry(radius, 64, 48), material, at, stretch);
  const box = (size: Point, corner: number, material: THREE.Material, at: Point) =>
    add(new RoundedBoxGeometry(...size, 6, corner), material, at);

  /** A bent limb with rounded ends, thinning or widening from `from` to `to`. */
  function limb(points: Point[], from: number, to: number, material: THREE.Material) {
    const curve = new THREE.CatmullRomCurve3(vectors(points));
    const rings = 64;
    const sides = 40;
    const geometry = new THREE.TubeGeometry(curve, rings, 1, sides);
    const position = geometry.attributes.position;
    const vertex = new THREE.Vector3();
    for (let i = 0; i <= rings; i++) {
      const centre = curve.getPointAt(i / rings);
      const radius = from + (to - from) * (i / rings);
      for (let j = 0; j <= sides; j++) {
        const k = i * (sides + 1) + j;
        vertex.fromBufferAttribute(position, k).sub(centre).multiplyScalar(radius).add(centre);
        position.setXYZ(k, vertex.x, vertex.y, vertex.z);
      }
    }
    add(geometry, material);
    ball(from, material, points[0]);
    ball(to, material, points[points.length - 1]);
  }

  // Positions were traced from the reference picture, as seen from the front.

  // helmet, visor and side knobs
  ball(0.55, suit, [0, 1.13, 0], [1, 1.02, 0.98]);
  ball(1, glass, [-0.01, 1.07, 0.31], [0.495, 0.42, 0.31]);
  add(new THREE.TorusGeometry(1, 0.05, 16, 96), suit, [-0.01, 1.07, 0.33], [0.505, 0.43, 0.6]);
  for (const side of [-1, 1]) add(new THREE.CylinderGeometry(0.12, 0.12, 0.11, 40), suit, [side * 0.555, 1.18, 0]).rotation.z = Math.PI / 2;
  add(new THREE.TorusGeometry(0.2, 0.085, 32, 64), blue, [0.06, 0.6, 0.02]).rotation.set(Math.PI / 2, -0.15, 0);

  // body: one smooth shape from neck to hips
  const profile = [[0, -0.74], [0.2, -0.71], [0.34, -0.58], [0.4, -0.36], [0.42, -0.1], [0.44, 0.14], [0.41, 0.34], [0.32, 0.5], [0.18, 0.6], [0, 0.62]];
  add(new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), 64), suit, [0.04, 0, 0], [1, 1, 0.86]).rotation.z = -0.12;
  box([0.34, 0.34, 0.16], 0.055, suit, [0.3, 0.12, 0.4]).rotation.set(0, 0.3, 0.2);
  add(new THREE.CylinderGeometry(0.048, 0.048, 0.09, 32), blue, [0.39, 0.15, 0.49]).rotation.set(Math.PI / 2, 0, -0.3);
  box([0.56, 0.9, 0.36], 0.09, blue, [-0.3, 0.2, -0.42]).rotation.set(0, 0.25, -0.1);

  // one arm reaches out, with a mitten and thumb
  limb([[0.26, 0.4, 0], [0.62, 0.52, 0.04], [0.92, 0.62, 0.08]], 0.22, 0.14, suit);
  limb([[0.91, 0.62, 0.08], [1.06, 0.66, 0.1], [1.2, 0.69, 0.11]], 0.15, 0.17, blue);
  limb([[1.12, 0.75, 0.13], [1.31, 0.79, 0.14]], 0.065, 0.045, blue);

  // the other hand rests in front of the body
  limb([[-0.27, 0.27, 0.05], [-0.48, -0.04, 0.16], [-0.34, -0.19, 0.4], [-0.1, -0.25, 0.52]], 0.21, 0.14, suit);
  limb([[-0.11, -0.25, 0.52], [0.08, -0.36, 0.56], [0.18, -0.42, 0.55]], 0.15, 0.18, blue);
  limb([[0.04, -0.23, 0.6], [0.2, -0.26, 0.58]], 0.065, 0.05, blue);

  // legs
  limb([[0.14, -0.46, 0.04], [-0.1, -0.8, 0.14], [-0.27, -1.14, 0.08]], 0.26, 0.17, suit);
  limb([[-0.02, -0.48, -0.16], [0.06, -0.76, -0.26], [0.02, -1, -0.34]], 0.23, 0.15, suit);

  // boots point down, as if floating, each with a darker sole
  for (const [top, toe] of [[[-0.28, -1.16, 0.08], [-0.25, -1.48, 0.2]], [[0.02, -1.02, -0.34], [0.14, -1.3, -0.24]]] as [Point, Point][]) {
    limb([top, toe], 0.19, 0.2, blue);
    limb([[top[0] - 0.07, top[1], top[2] - 0.03], [toe[0] - 0.07, toe[1] - 0.02, toe[2] - 0.03]], 0.19, 0.21, sole);
  }

  // air hose from the helmet to the backpack
  const hose = new THREE.CatmullRomCurve3(
    vectors([[-0.5, 1.09, 0.05], [-0.94, 1.08, 0], [-1.23, 1.01, -0.05], [-1.13, 0.81, -0.1], [-0.8, 0.41, -0.18], [-0.66, 0, -0.24], [-0.7, -0.17, -0.26], [-0.83, -0.3, -0.3], [-0.72, -0.38, -0.32], [-0.52, -0.22, -0.36], [-0.4, 0, -0.45]]),
  );
  add(new THREE.TubeGeometry(hose, 160, 0.03, 16), cable);

  return figure;
}
