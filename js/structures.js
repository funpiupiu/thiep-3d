// Cấu trúc giấy 3D: bánh nan giấy, cây xếp lát, đĩa mây.
import * as THREE from 'three';
import { canvas } from './art.js';
import { solid } from './pieces.js';

export function rng(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

export const shade = (mesh) => { mesh.castShadow = mesh.receiveShadow = true; return mesh; };

export function polygon(points) {
  return new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
}

export function scallop(radius, lobes, depth) {
  const pts = [];
  const steps = lobes * 10;
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const r = radius + depth * Math.abs(Math.sin((a * lobes) / 2));
    pts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  return polygon(pts);
}

export function plate(shape, thickness, material, y) {
  const mesh = shade(new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false, curveSegments: 8 }), material));
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = y;
  return mesh;
}

export function heart(size) {
  const s = new THREE.Shape();
  s.moveTo(0, -size);
  s.bezierCurveTo(-size * 1.7, size * 0.1, -size * 0.9, size * 1.15, 0, size * 0.45);
  s.bezierCurveTo(size * 0.9, size * 1.15, size * 1.7, size * 0.1, 0, -size);
  return s;
}

export function star(size, points = 5) {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const a = Math.PI / 2 + (i * Math.PI) / points, r = i % 2 ? size * 0.46 : size;
    pts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  return polygon(pts);
}

// ---------- Bánh nan giấy ----------
function drips(color) {
  const [c, g] = canvas(2048, 160);
  const rand = rng(9);
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(0, 0);
  g.lineTo(0, 60);
  for (let x = 0; x < 2048; x += 64) {
    const y = 78 + rand() * 66;
    g.bezierCurveTo(x + 6, y + 8, x + 12, y + 14, x + 24, y + 14);
    g.bezierCurveTo(x + 44, y + 14, x + 40, 52, x + 64, 60);
  }
  g.lineTo(2048, 0);
  g.fill();
  g.globalCompositeOperation = 'source-atop';
  g.strokeStyle = 'rgba(255,255,255,.5)';
  g.lineWidth = 5;
  for (let x = 14; x < 2048; x += 64) { g.beginPath(); g.moveTo(x, 24); g.lineTo(x, 62); g.stroke(); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function paperCake(p) {
  const group = new THREE.Group();
  const white = solid('#fffaf4', 0.95);
  const main = solid(p.main, 0.9);
  const deep = solid(p.deep, 0.9);
  const cream = solid(p.cream, 0.9);

  // khăn ren
  group.add(plate(scallop(2.62, 26, 0.2), 0.03, white, 0.02));
  group.add(plate(scallop(2.34, 22, 0.1), 0.03, solid(p.pale, 0.95), 0.05));
  const holes = new THREE.InstancedMesh(new THREE.CircleGeometry(0.06, 14).rotateX(-Math.PI / 2), main, 26);
  const hearts = new THREE.InstancedMesh(new THREE.ShapeGeometry(heart(0.12)).rotateX(-Math.PI / 2), deep, 22);
  const d = new THREE.Object3D();
  for (let i = 0; i < 26; i++) {
    const a = ((i + 0.5) / 26) * Math.PI * 2;
    d.position.set(Math.cos(a) * 2.64, 0.056, Math.sin(a) * 2.64);
    d.rotation.set(0, 0, 0);
    d.updateMatrix();
    holes.setMatrixAt(i, d.matrix);
  }
  for (let i = 0; i < 22; i++) {
    const a = ((i + 0.5) / 22) * Math.PI * 2;
    d.position.set(Math.cos(a) * 2.2, 0.085, Math.sin(a) * 2.2);
    d.rotation.set(0, -a + Math.PI / 2, 0);
    d.updateMatrix();
    hearts.setMatrixAt(i, d.matrix);
  }
  group.add(holes, hearts);

  function tier(y, r, h, slats) {
    const core = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.2, r - 0.2, h, 48), solid(p.core, 1));
    core.position.y = y + h / 2;
    core.receiveShadow = true;
    group.add(core);
    const blades = shade(new THREE.InstancedMesh(new THREE.BoxGeometry(0.26, h, 0.036), solid('#ffffff', 0.95), slats));
    const tint = new THREE.Color();
    for (let i = 0; i < slats; i++) {
      const a = (i / slats) * Math.PI * 2;
      d.position.set(Math.cos(a) * (r - 0.1), y + h / 2, Math.sin(a) * (r - 0.1));
      d.rotation.set(0, -a, 0);
      d.updateMatrix();
      blades.setMatrixAt(i, d.matrix);
      blades.setColorAt(i, tint.set(i % 2 ? '#fffaf4' : p.pale));
    }
    group.add(blades);
    group.add(plate(scallop(r + 0.07, Math.round(r * 15), 0.05), 0.07, main, y + h));
    group.add(plate(scallop(r - 0.2, Math.round(r * 13), 0.06), 0.03, cream, y + h + 0.07));
    const coat = shade(new THREE.Mesh(new THREE.CylinderGeometry(r + 0.09, r + 0.09, 0.46, 72, 1, true), new THREE.MeshStandardMaterial({ map: drips(p.main), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.75 })));
    coat.position.y = y + h - 0.17;
    group.add(coat);
    const pearls = shade(new THREE.InstancedMesh(new THREE.SphereGeometry(0.07, 12, 9), solid('#fffdf8', 0.35), Math.round(r * 24)));
    for (let i = 0; i < pearls.count; i++) {
      const a = (i / pearls.count) * Math.PI * 2;
      d.position.set(Math.cos(a) * (r + 0.06), y + 0.06, Math.sin(a) * (r + 0.06));
      d.rotation.set(0, 0, 0);
      d.updateMatrix();
      pearls.setMatrixAt(i, d.matrix);
    }
    group.add(pearls);
  }
  tier(0.08, 1.95, 1.15, 92);
  tier(1.33, 1.36, 0.95, 66);
  tier(2.38, 0.74, 0.62, 40);

  // trái cây và sao trên mặt bánh
  const berry = shade(new THREE.InstancedMesh(new THREE.SphereGeometry(0.15, 16, 12).scale(1, 1.15, 1), solid(p.berry, 0.35), 18));
  const cap = new THREE.InstancedMesh(new THREE.ShapeGeometry(star(0.13, 6)).rotateX(-Math.PI / 2), solid(p.leaf, 0.9), 18);
  let n = 0;
  for (const [r, y, count] of [[1.64, 1.46, 11], [1.05, 2.5, 7]]) {
    for (let i = 0; i < count; i++, n++) {
      const a = (i / count) * Math.PI * 2 + 0.3;
      d.rotation.set(0, i, 0);
      d.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      d.updateMatrix();
      berry.setMatrixAt(n, d.matrix);
      d.position.y += 0.165;
      d.updateMatrix();
      cap.setMatrixAt(n, d.matrix);
    }
  }
  group.add(berry, cap);

  // ruy băng và nơ
  const ribbon = shade(new THREE.Mesh(new THREE.CylinderGeometry(2.03, 2.03, 0.22, 72, 1, true), new THREE.MeshStandardMaterial({ color: p.ribbon, side: THREE.DoubleSide, roughness: 0.5 })));
  ribbon.position.y = 0.46;
  group.add(ribbon);
  const ribbonMat = new THREE.MeshStandardMaterial({ color: p.ribbon, side: THREE.DoubleSide, roughness: 0.5 });
  const loop = new THREE.Shape();
  loop.moveTo(0, 0);
  loop.bezierCurveTo(0.2, 0.42, 0.75, 0.46, 0.78, 0.06);
  loop.bezierCurveTo(0.75, -0.36, 0.2, -0.32, 0, 0);
  const tail = polygon([[0, 0], [0.34, -0.66], [0.5, -0.5], [0.66, -0.6], [0.14, 0]]);
  const bow = new THREE.Group();
  for (const s of [1, -1]) {
    for (const [shape, z] of [[tail, 0], [loop, 0.05]]) {
      const mesh = shade(new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.04, bevelEnabled: false }), ribbonMat));
      mesh.scale.x = s;
      mesh.position.z = z;
      bow.add(mesh);
    }
  }
  const knot = shade(new THREE.Mesh(new THREE.SphereGeometry(0.15, 18, 14), ribbonMat));
  knot.position.z = 0.1;
  bow.add(knot);
  bow.position.set(0, 0.5, 2.06);
  group.add(bow);

  // nến và sao đỉnh
  for (const [x, z] of [[-0.32, 0.12], [0.32, 0.12]]) {
    const stick = shade(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 12), solid(p.deep, 0.6)));
    stick.position.set(x, 3.34, z);
    const flame = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 10).scale(1, 1.9, 1), new THREE.MeshBasicMaterial({ color: '#ffc24a' }));
    flame.position.set(x, 3.72, z);
    group.add(stick, flame);
  }
  const top = shade(new THREE.Mesh(new THREE.ExtrudeGeometry(star(0.36), { depth: 0.08, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 }), solid('#ffd45e', 0.4)));
  top.position.set(0, 3.62, -0.04);
  const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.4, 8), solid('#fff6e0'));
  pin.position.set(0, 3.2, 0);
  group.add(top, pin);
  return group;
}

// ---------- Cây anh đào xếp lát giấy ----------
// Mỗi lát là mặt cắt song song mặt trước, dày một tờ bìa.
const SHEET = 0.075;

function slab(points, z, color) {
  const mesh = shade(new THREE.Mesh(new THREE.ExtrudeGeometry(polygon(points), { depth: SHEET * 0.82, bevelEnabled: false }), solid(color, 1)));
  mesh.position.z = z;
  return mesh;
}

function trunkSlice(z, i) {
  const rand = rng(31 + i * 17);
  const side = (dir) => {
    const pts = [];
    for (let y = 0; y <= 1.75; y += 0.125) {
      const radius = 0.52 + 0.95 * Math.exp(-y * 3.1) + 0.1 * Math.sin(y * 5 + dir);
      const inside = radius * radius - z * z;
      const root = y < 0.4 ? 0.2 * Math.sin(z * 8 + dir * 2) * (0.4 - y) * 2.5 : 0;
      pts.push([dir * Math.max(0.05, Math.sqrt(Math.max(0, inside)) + root + (rand() - 0.5) * 0.07), y]);
    }
    return pts;
  };
  return [...side(-1), ...side(1).reverse()];
}

export function sakuraHouse() {
  const group = new THREE.Group();
  const bark = ['#c9a36a', '#b98f58', '#d4b27c', '#a97f4c'];
  for (let i = 0, z = -1.05; z < 1.1; z += SHEET, i++) group.add(slab(trunkSlice(z, i), z, bark[i % 4]));

  // cành ngang đỡ xích đu
  for (let i = 0; i < 7; i++) {
    const z = -0.2 + i * SHEET, t = 0.16 - Math.abs(i - 3) * 0.025;
    group.add(slab([[0.3, 1.25], [0.8, 1.42 + t], [1.5, 1.36 + t], [2.15, 1.7 + t], [2.2, 1.6], [1.6, 1.2 - t], [0.8, 1.15 - t], [0.3, 0.95]], z, bark[(i + 1) % 4]));
  }
  for (const [x, z] of [[1.5, 0.02], [1.78, 0.02]]) {
    const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.72, 6), solid('#7a5a38'));
    rope.position.set(x, 0.98, z);
    group.add(rope);
  }
  const seat = shade(new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.05, 0.22), solid('#a86a3c')));
  seat.position.set(1.64, 0.62, 0.02);
  group.add(seat);

  // sàn và nhà
  const wood = ['#e6cf9c', '#dcc08a', '#efdcb0'];
  for (let i = 0; i < 24; i++) {
    const z = -0.75 + i * SHEET;
    group.add(slab([[-1.05, 1.62], [1.05, 1.62], [1.12, 1.76], [-1.12, 1.76]], z, wood[i % 3]));
  }
  for (let i = 0; i < 18; i++) {
    const z = -0.62 + i * SHEET;
    const front = i === 17;
    const outline = polygon([[-0.72, 1.76], [0.72, 1.76], [0.72, 2.6], [0, 3.1], [-0.72, 2.6]]);
    if (front) {
      const hole = (pts) => outline.holes.push(new THREE.Path(pts.map(([x, y]) => new THREE.Vector2(x, y))));
      hole([[-0.52, 1.8], [-0.12, 1.8], [-0.12, 2.42], [-0.52, 2.42]]);
      hole([[0.16, 2.08], [0.52, 2.08], [0.52, 2.44], [0.16, 2.44]]);
    }
    const mesh = shade(new THREE.Mesh(new THREE.ExtrudeGeometry(outline, { depth: SHEET * 0.82, bevelEnabled: false }), solid(wood[i % 3], 1)));
    mesh.position.z = z;
    group.add(mesh);
  }
  const lit = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.8), new THREE.MeshStandardMaterial({ color: '#ffd98a', emissive: '#ffb648', emissiveIntensity: 0.55 }));
  lit.position.set(0, 2.14, 0.652);
  group.add(lit);
  for (const [x, y, w, h] of [[0.34, 2.26, 0.04, 0.36], [0.34, 2.26, 0.36, 0.04]]) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.03), solid('#7a4f30'));
    bar.position.set(x, y, 0.7);
    group.add(bar);
  }
  // mái xanh: các dải ngói chồng bậc
  const tiles = ['#3f6f94', '#4c80a6', '#34607f'];
  for (const s of [-1, 1]) {
    for (let k = 0; k < 9; k++) {
      const t = k / 8;
      const tile = shade(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.055, 1.72), solid(tiles[k % 3], 0.9)));
      tile.position.set(s * (0.06 + t * 0.92), 3.16 - t * 0.64, 0.05);
      tile.rotation.z = -s * 0.3;
      group.add(tile);
    }
  }
  const chimney = shade(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.46, 0.22), solid('#b86a54')));
  chimney.position.set(0.5, 3.12, -0.3);
  group.add(chimney);
  // lan can và thang
  for (let i = 0; i < 11; i++) {
    const post = shade(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.32, 0.05), solid('#c79d62')));
    post.position.set(-1 + i * 0.2, 1.92, 1.0);
    if (i === 2 || i === 3) continue;
    group.add(post);
  }
  for (const [x, w] of [[0.32, 1.4], [-0.9, 0.3]]) {
    const rail = shade(new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, 0.06), solid('#b88a50')));
    rail.position.set(x, 2.08, 1.0);
    group.add(rail);
  }
  for (const x of [-0.62, -0.28]) {
    const beam = shade(new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.85, 0.06), solid('#b88a50')));
    beam.position.set(x, 0.88, 1.28);
    beam.rotation.x = -0.24;
    group.add(beam);
  }
  for (let i = 0; i < 8; i++) {
    const rung = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.045, 0.06), solid('#d2ab70'));
    rung.position.set(-0.45, 0.14 + i * 0.21, 1.46 - i * 0.05);
    group.add(rung);
  }

  // tán hoa: hàng nghìn bông giấy cắt, xếp theo lát
  const bloom = new THREE.Shape();
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2 + Math.PI / 2;
    const at = (r, off) => [Math.cos(a + off) * r, Math.sin(a + off) * r];
    if (!k) bloom.moveTo(...at(0.045, -0.62));
    bloom.lineTo(...at(0.12, -0.42));
    bloom.lineTo(...at(0.155, -0.14));
    bloom.lineTo(...at(0.125, 0));
    bloom.lineTo(...at(0.155, 0.14));
    bloom.lineTo(...at(0.12, 0.42));
    bloom.lineTo(...at(0.045, 0.62));
  }
  const flowerGeo = new THREE.ShapeGeometry(bloom);
  const clouds = [[0, 4.35, -0.35, 1.5, 0.85, 0.9], [-1.25, 3.65, -0.2, 1.15, 0.72, 0.85], [1.3, 3.7, -0.25, 1.2, 0.72, 0.85], [-1.95, 2.85, 0, 0.85, 0.6, 0.7], [1.95, 2.75, 0.1, 0.85, 0.62, 0.7], [0, 3.75, -0.75, 1.7, 0.8, 0.5], [-0.95, 4.1, 0.25, 0.8, 0.5, 0.5], [0.95, 4.1, 0.2, 0.8, 0.5, 0.5], [2.1, 2.1, 0.15, 0.5, 0.4, 0.45]];
  const rand = rng(77);
  const spots = [];
  while (spots.length < 1500) {
    const [cx, cy, cz, rx, ry, rz] = clouds[Math.floor(rand() * clouds.length)];
    const a = rand() * Math.PI * 2, u = rand() * 2 - 1, r = 0.62 + 0.38 * rand();
    const s = Math.sqrt(1 - u * u);
    const x = cx + Math.cos(a) * s * rx * r, y = cy + Math.sin(a) * s * ry * r;
    const z = Math.round((cz + u * rz * r) / 0.09) * 0.09;
    if (Math.abs(x) < 0.95 && y < 3.05 && z > -0.5) continue;
    spots.push([x, y, z]);
  }
  const flowers = shade(new THREE.InstancedMesh(flowerGeo, new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.95, side: THREE.DoubleSide }), spots.length));
  const pinks = ['#f7b7c8', '#f29cb4', '#fbd2dc', '#ea86a4', '#ffe6ea'];
  const d = new THREE.Object3D();
  const tint = new THREE.Color();
  spots.forEach(([x, y, z], i) => {
    d.position.set(x, y, z);
    d.rotation.set((rand() - 0.5) * 0.5, (rand() - 0.5) * 0.7, rand() * 6);
    d.scale.setScalar(0.9 + rand() * 0.75);
    d.updateMatrix();
    flowers.setMatrixAt(i, d.matrix);
    flowers.setColorAt(i, tint.set(pinks[Math.floor(rand() * 5)]));
  });
  group.add(flowers);
  const limbs = solid('#a97f4c', 1);
  for (const [x0, y0, x1, y1, z] of [[-0.6, 1.7, -1.5, 3.4, -0.4], [0.6, 1.7, 1.5, 3.4, -0.4], [0, 1.8, 0, 4.1, -0.72], [-1.2, 2.8, -1.95, 2.9, -0.2], [1.2, 2.8, 1.95, 2.8, -0.2]]) {
    const len = Math.hypot(x1 - x0, y1 - y0);
    const limb = shade(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.15, len, 8), limbs));
    limb.position.set((x0 + x1) / 2, (y0 + y1) / 2, z);
    limb.rotation.z = Math.atan2(y1 - y0, x1 - x0) - Math.PI / 2;
    group.add(limb);
  }
  return group;
}

// ---------- Đĩa mây của toàn cảnh ----------
export function cloudBase() {
  const group = new THREE.Group();
  const mist = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.6, transparent: true, opacity: 0.82 });
  for (const [sx, sy, y, lobes] of [[1.62, 1.04, 0.02, 17], [1.5, 0.94, 0.06, 15]]) {
    const mesh = plate(scallop(2.7, lobes, 0.22), 0.03, mist, y);
    mesh.scale.set(sx, sy, 1);
    group.add(mesh);
  }
  return group;
}

export const STRUCTURES = {
  cakePink: { make: () => paperCake({ main: '#f48fa8', deep: '#dc5878', pale: '#ffd9e2', cream: '#fff1f0', core: '#f7b4c4', berry: '#d8283e', leaf: '#5f9c50', ribbon: '#b83252' }), x: -1.3, z: 3.1, height: 4 },
  cakeBlue: { make: () => paperCake({ main: '#7db8ea', deep: '#3f7fc4', pale: '#d6eafc', cream: '#f4faff', core: '#a8d0f2', berry: '#4a68c8', leaf: '#6aa889', ribbon: '#58a8e4' }), x: -1.3, z: 3.1, height: 4 },
  sakura: { make: sakuraHouse, x: -1.5, z: 3.3, height: 5 },
  dalat: { make: cloudBase, x: 0, z: 3.4, height: 0.2 },
};
