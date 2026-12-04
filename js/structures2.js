// Cấu trúc giấy 3D có chuyển động. Mỗi hàm trả về nhóm, kèm userData.animate(giây) nếu có.
import * as THREE from 'three';
import { canvas } from './art.js';
import { solid } from './pieces.js';
import { STRUCTURES, scallop, plate, star, heart, shade, polygon, rng, cloudBase } from './structures.js';

const box = (w, h, d, mat, x, y, z) => {
  const m = shade(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat));
  m.position.set(x, y, z);
  return m;
};
const tube = (r0, r1, h, mat, x, y, z, seg = 24) => {
  const m = shade(new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, seg), mat));
  m.position.set(x, y, z);
  return m;
};
const glow = (color) => new THREE.MeshBasicMaterial({ color });
const gold = () => new THREE.MeshStandardMaterial({ color: '#f0c468', metalness: 0.35, roughness: 0.35 });

// Đặt nhiều bản sao: list gồm [x, y, z, rx, ry, rz, cỡ, màu].
function scatter(geometry, material, list) {
  const mesh = shade(new THREE.InstancedMesh(geometry, material, list.length));
  const d = new THREE.Object3D();
  const c = new THREE.Color();
  list.forEach(([x, y, z, rx = 0, ry = 0, rz = 0, s = 1, color], i) => {
    d.position.set(x, y, z);
    d.rotation.set(rx, ry, rz, 'YXZ');
    d.scale.setScalar(s);
    d.updateMatrix();
    mesh.setMatrixAt(i, d.matrix);
    if (color) mesh.setColorAt(i, c.set(color));
  });
  return mesh;
}
const ringOf = (n, r, y, f) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return f(Math.cos(a) * r, y, Math.sin(a) * r, a, i); });

// Các cánh giấy mỏng cắt qua trục, ghép thành khối tròn xoay.
function fins(profile, count, colors, thickness = 0.035) {
  const full = [...profile, ...profile.slice().reverse().map(([x, y]) => [-x, y])];
  const geo = new THREE.ExtrudeGeometry(polygon(full), { depth: thickness, bevelEnabled: false }).translate(0, 0, -thickness / 2);
  return scatter(geo, solid('#ffffff', 0.9), Array.from({ length: count }, (_, i) => [0, 0, 0, 0, (i / count) * Math.PI, 0, 1, colors[i % colors.length]]));
}

// ---------- Đu quay ngựa gỗ ----------
export function carousel({ piece }) {
  const group = new THREE.Group();
  const pink = solid('#f3a3b8'), cream = solid('#fff6e6'), mint = solid('#9fd8cc'), au = gold();
  group.add(plate(scallop(2.35, 24, 0.14), 0.1, cream, 0.02), plate(scallop(2.15, 20, 0.06), 0.12, pink, 0.12), plate(scallop(1.98, 8, 0), 0.06, solid('#fbe3d0'), 0.24));
  group.add(scatter(new THREE.SphereGeometry(0.055, 10, 8), au, ringOf(40, 2.2, 0.28, (x, y, z) => [x, y, z])));

  const spin = new THREE.Group();
  const roof = new THREE.Group();
  roof.position.y = 0.45;
  spin.add(tube(0.34, 0.4, 3, cream, 0, 1.75, 0, 12));
  for (const [x, , z, a] of ringOf(12, 0.4, 0, (x, y, z, a) => [x, y, z, a])) {
    const panel = box(0.17, 2.7, 0.03, x > 0 ? pink : mint, x, 1.72, z);
    panel.rotation.y = -a + Math.PI / 2;
    spin.add(panel);
  }
  // mái: các múi màu xen kẽ
  for (const [mat, odd] of [[pink, 0], [cream, 1]]) {
    const pos = [];
    for (let i = 0; i < 16; i++) {
      if (i % 2 !== odd) continue;
      const a0 = (i / 16) * Math.PI * 2, a1 = ((i + 1) / 16) * Math.PI * 2;
      for (const [r0, y0, r1, y1] of [[2.25, 2.78, 1.1, 3.35], [1.1, 3.35, 0.06, 4.25]]) {
        const P = (r, y, a) => [Math.cos(a) * r, y, Math.sin(a) * r];
        pos.push(...P(r0, y0, a0), ...P(r1, y1, a0), ...P(r1, y1, a1), ...P(r0, y0, a0), ...P(r1, y1, a1), ...P(r0, y0, a1));
      }
    }
    const geo = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
    geo.computeVertexNormals();
    const m = mat.clone();
    m.side = THREE.DoubleSide;
    roof.add(shade(new THREE.Mesh(geo, m)));
  }
  const lobe = new THREE.Shape();
  lobe.moveTo(-0.21, 0.14);
  lobe.lineTo(0.21, 0.14);
  lobe.lineTo(0.21, -0.1);
  lobe.quadraticCurveTo(0, -0.36, -0.21, -0.1);
  roof.add(scatter(new THREE.ExtrudeGeometry(lobe, { depth: 0.04, bevelEnabled: false }), solid('#ffffff'), ringOf(34, 2.24, 2.72, (x, y, z, a, i) => [x, y, z, 0, -a + Math.PI / 2, 0, 1, ['#f3a3b8', '#fff6e6', '#9fd8cc'][i % 3]])));
  roof.add(scatter(new THREE.SphereGeometry(0.06, 10, 8), glow('#ffe08a'), [...ringOf(34, 2.3, 2.84, (x, y, z) => [x, y, z]), ...ringOf(18, 1.15, 3.4, (x, y, z) => [x, y, z])]));
  const top = shade(new THREE.Mesh(new THREE.ExtrudeGeometry(star(0.3), { depth: 0.07, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 }), au));
  top.position.set(0, 4.55, -0.03);
  roof.add(top, tube(0.02, 0.02, 0.4, au, 0, 4.3, 0, 8));
  spin.add(roof);

  const horses = ringOf(6, 1.55, 0, (x, y, z, a, i) => {
    const h = piece(['horsePink', 'horseBlue'][i % 2], 1.5, true);
    const arm = new THREE.Group();
    arm.position.set(x, 0.75, z);
    arm.rotation.y = -a;
    h.position.y = -0.2;
    arm.add(h, tube(0.028, 0.028, 2.9, au, 0, 0.92, 0.03, 8));
    spin.add(arm);
    return { h, phase: i * 1.6 };
  });
  group.add(spin);
  group.userData.animate = (t) => {
    spin.rotation.y = t * 0.32;
    for (const { h, phase } of horses) h.position.y = -0.2 + Math.sin(t * 1.7 + phase) * 0.17;
  };
  return group;
}

// ---------- Khinh khí cầu ----------
function oneBalloon(r, colors, count) {
  const g = new THREE.Group();
  const profile = [];
  for (let i = 0; i <= 26; i++) {
    const t = i / 26, y = -1.25 + t * 2.3;
    const w = y > 0 ? Math.sqrt(Math.max(0, 1 - (y / 1.05) ** 2)) : 1 - 0.72 * (y / -1.25) ** 1.7;
    profile.push([Math.max(0.01, w) * r, y * r]);
  }
  g.add(fins(profile, count, colors));
  const band = shade(new THREE.Mesh(new THREE.TorusGeometry(r * 0.3, r * 0.035, 8, 30), gold()));
  band.rotation.x = Math.PI / 2;
  band.position.y = -1.24 * r;
  g.add(band);
  return g;
}

export function airBalloon({ piece }) {
  const group = new THREE.Group();
  const main = new THREE.Group();
  const envelope = oneBalloon(1.75, ['#f58a8a', '#ffd28a', '#fff3d6', '#8fd0d8', '#f7a8c4'], 20);
  envelope.position.y = 3.55;
  main.add(envelope);
  const wicker = ['#c98f52', '#b57d42', '#d8a468'];
  for (let k = 0; k < 8; k++) {
    const hoop = shade(new THREE.Mesh(new THREE.TorusGeometry(0.5 - 0.012 * (7 - k), 0.055, 6, 28).rotateX(Math.PI / 2), solid(wicker[k % 3])));
    hoop.position.y = 0.18 + k * 0.085;
    main.add(hoop);
  }
  main.add(tube(0.5, 0.42, 0.66, solid('#a87038'), 0, 0.5, 0));
  for (const [x, , z] of ringOf(8, 0.5, 0, (x, y, z) => [x, y, z])) {
    const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.66, 5), solid('#8a5a34'));
    rope.position.set(x, 1.12, z);
    main.add(rope);
  }
  for (const [x, z] of [[-0.26, 0.14], [0.26, 0.14]]) {
    const bear = piece(x < 0 ? 'bunnyCake' : 'bearGift', 0.86);
    bear.position.set(x, 0.46, z);
    main.add(bear);
  }
  main.add(scatter(new THREE.ShapeGeometry(heart(0.13)), new THREE.MeshStandardMaterial({ color: '#e05a78', side: THREE.DoubleSide }), ringOf(7, 0.57, 0.48, (x, y, z, a) => [x, y, z, 0, -a + Math.PI / 2, 0])));
  main.position.y = 0.55;
  group.add(main);

  const minis = [[-2.6, 3, -1.3, 0.5, ['#9fc6f2', '#ffffff']], [2.7, 2.55, -1.4, 0.55, ['#f9c0d0', '#fff0c8', '#c8e6c0']]].map(([x, y, z, r, cols], i) => {
    const b = oneBalloon(r, cols, 12);
    b.position.set(x, y, z);
    const basket = box(r * 0.5, r * 0.36, r * 0.5, solid('#b57d42'), 0, -1.72 * r, 0);
    b.add(basket);
    group.add(b);
    return { b, y, i };
  });
  // mây giấy xếp quanh
  const puff = [];
  const rand = rng(21);
  for (let i = 0; i < 46; i++) {
    const a = rand() * 6.28, r = 0.9 + rand() * 1.6;
    puff.push([Math.cos(a) * r, 0.12 + rand() * 0.22 + (r < 1.4 ? 0.12 : 0), Math.sin(a) * r, 0, 0, 0, 0.7 + rand() * 0.9]);
  }
  group.add(scatter(new THREE.SphereGeometry(0.34, 18, 12).scale(1.25, 0.72, 1), solid('#ffffff', 1), puff));
  group.add(tube(0.03, 0.03, 0.9, gold(), 0, 0.4, 0, 8));
  group.userData.animate = (t) => {
    main.position.y = 0.6 + Math.sin(t * 0.8) * 0.12;
    envelope.rotation.y = t * 0.18;
    for (const { b, y, i } of minis) { b.position.y = y + Math.sin(t * 0.9 + i * 2) * 0.16; b.rotation.y = -t * 0.25; }
  };
  return group;
}

// ---------- Bó hoa hồng giấy ----------
export function bouquet() {
  const group = new THREE.Group();
  const petalGeo = (a, b, hgt, wide, lip) => {
    const U = 8, V = 6, pos = [], idx = [];
    for (let v = 0; v <= V; v++) for (let u = 0; u <= U; u++) {
      const t = v / V, s = (u / U) * 2 - 1;
      const edge = 1 - 0.16 * s * s * t;
      const r = a + b * t ** 1.6 + lip * Math.max(0, t - 0.75) * 4 * 0.25;
      const y = hgt * t * edge - lip * Math.max(0, t - 0.78) * 1.6;
      pos.push(Math.sin(s * wide) * r, y, Math.cos(s * wide) * r);
    }
    for (let v = 0; v < V; v++) for (let u = 0; u < U; u++) { const p = v * (U + 1) + u; idx.push(p, p + 1, p + U + 1, p + 1, p + U + 2, p + U + 1); }
    const geo = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  };
  const rings = [[petalGeo(0.03, 0.03, 0.4, 1.5, 0), 3], [petalGeo(0.07, 0.07, 0.4, 1.05, 0.06), 4], [petalGeo(0.1, 0.16, 0.36, 0.85, 0.14), 5], [petalGeo(0.12, 0.28, 0.3, 0.72, 0.2), 6], [petalGeo(0.13, 0.4, 0.2, 0.62, 0.24), 7]];
  const rand = rng(45);
  const list = [];
  const roses = [];
  const palettes = [['#c8213c', '#dc3c54', '#ee5a70'], ['#f48fa8', '#f8aebf', '#fcccd6'], ['#fff0e4', '#ffe0d0', '#fff8f0'], ['#e86a7c', '#f28a98', '#f9aab2']];
  const centre = [[0, 0.62, 0]];
  for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283; centre.push([Math.cos(a) * 0.62, 0.42, Math.sin(a) * 0.62]); }
  for (let i = 0; i < 11; i++) { const a = (i / 11) * 6.283 + 0.2; centre.push([Math.cos(a) * 1.18, 0.1, Math.sin(a) * 1.18]); }
  centre.forEach(([x, y, z], i) => roses.push([x * 1.02, 2.7 + y, z * 1.02, palettes[i % 4]]));
  const m = new THREE.Matrix4(), local = new THREE.Object3D(), head = new THREE.Object3D();
  const matrices = rings.map(() => []);
  for (const [x, y, z, pal] of roses) {
    head.position.set(x, y - 0.1, z);
    head.rotation.set(z * 0.46, rand() * 6, -x * 0.46);
    head.scale.set(0.7 + rand() * 0.1, 1.15, 0.7 + rand() * 0.1);
    head.updateMatrix();
    rings.forEach(([, n], ringNo) => {
      for (let k = 0; k < n; k++) {
        local.position.set(0, 0, 0);
        local.rotation.set(0, (k / n) * 6.283 + ringNo * 0.8, 0);
        local.updateMatrix();
        matrices[ringNo].push([m.multiplyMatrices(head.matrix, local.matrix).clone(), pal[[0, 0, 1, 1, 2][ringNo]]]);
      }
    });
  }
  const c = new THREE.Color();
  rings.forEach(([geo], ringNo) => {
    const petals = shade(new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.85 }), matrices[ringNo].length));
    matrices[ringNo].forEach(([mat, col], i) => { petals.setMatrixAt(i, mat); petals.setColorAt(i, c.set(col)); });
    group.add(petals);
  });

  // lá, hoa li ti
  const leaf = new THREE.Shape();
  leaf.moveTo(0, 0);
  leaf.quadraticCurveTo(-0.3, 0.42, 0, 0.95);
  leaf.quadraticCurveTo(0.3, 0.42, 0, 0);
  for (let i = 0; i < 22; i++) { const a = (i / 22) * 6.283, r = 1.0 + rand() * 0.28; list.push([Math.cos(a) * r, 2.15 + rand() * 0.2, Math.sin(a) * r, 0.75 + rand() * 0.4, -a + Math.PI / 2, 0, 0.9 + rand() * 0.5, ['#4f8a4a', '#6aa85a', '#3c7040'][i % 3]]); }
  group.add(scatter(new THREE.ShapeGeometry(leaf), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.9 }), list));
  const baby = [];
  for (let i = 0; i < 90; i++) { const a = rand() * 6.283, r = 0.35 + rand() * 1.35; baby.push([Math.cos(a) * r, 3.25 - r * 0.42 + rand() * 0.3, Math.sin(a) * r, 0, 0, 0, 0.6 + rand() * 0.7]); }
  group.add(scatter(new THREE.SphereGeometry(0.055, 8, 6), solid('#fffdf6'), baby));

  // giấy gói hai lớp gấp nếp
  const wrapper = (rTop, rBot, yTop, wave, color, folds) => {
    const pos = [], idx = [], steps = folds * 4;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2, f = 1 + wave * Math.cos(a * folds);
      for (let k = 0; k <= 5; k++) {
        const t = k / 5, r = (rBot + (rTop - rBot) * t ** 0.85) * (1 + (f - 1) * t);
        pos.push(Math.cos(a) * r, 0.1 + (yTop + (k === 5 ? 0.16 * Math.cos(a * folds) : 0)) * t, Math.sin(a) * r);
      }
    }
    for (let i = 0; i < steps; i++) for (let k = 0; k < 5; k++) { const p = i * 6 + k; idx.push(p, p + 1, p + 6, p + 1, p + 7, p + 6); }
    const geo = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return shade(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, side: THREE.DoubleSide, roughness: 0.9 })));
  };
  group.add(wrapper(1.62, 0.4, 2.45, 0.1, '#fff4ea', 14), wrapper(1.78, 0.46, 2.05, 0.12, '#f3b8c6', 11));
  const band = tube(0.8, 0.72, 0.2, solid('#b3203e', 0.5), 0, 0.82, 0, 40);
  group.add(band);
  const ribbon = new THREE.MeshStandardMaterial({ color: '#b3203e', side: THREE.DoubleSide, roughness: 0.5 });
  const loop = new THREE.Shape();
  loop.moveTo(0, 0);
  loop.bezierCurveTo(0.2, 0.45, 0.8, 0.5, 0.85, 0.06);
  loop.bezierCurveTo(0.8, -0.36, 0.2, -0.32, 0, 0);
  const tail = polygon([[0, 0], [0.4, -0.78], [0.56, -0.6], [0.74, -0.7], [0.14, 0]]);
  for (const s of [1, -1]) for (const [shape, dz] of [[tail, 0], [loop, 0.05]]) {
    const mesh = shade(new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.04, bevelEnabled: false }), ribbon));
    mesh.scale.x = s;
    mesh.position.set(0, 0.84, 0.9 + dz);
    group.add(mesh);
  }
  const knot = shade(new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), ribbon));
  knot.position.set(0, 0.84, 1);
  group.add(knot, plate(scallop(1.5, 18, 0.14), 0.03, solid('#fff8f2'), 0.02));
  return group;
}

// ---------- Lâu đài ----------
export function castle({ piece }) {
  const group = new THREE.Group();
  const walls = ['#fff8f2', '#f7ece8', '#fdf2ee'];
  const roofs = ['#c9a0dc', '#b88ad0', '#d8b4e8'];
  // tháp từ các lát giấy tròn xếp chồng
  const discs = [];
  const tower = (x, z, r, h) => { for (let y = 0.05, i = 0; y < h; y += 0.085, i++) discs.push([x, y, z, 0, 0, 0, r * (i % 2 ? 1 : 0.965), walls[i % 3]]); };
  const tops = [];
  const spire = (x, z, r, y, h) => { for (let i = 0; i < 18; i++) { const t = i / 18; tops.push([x, y + t * h, z, 0, 0, 0, r * 1.28 * (1 - t) ** 1.1 + 0.015, roofs[i % 3]]); } };
  for (const [x, z, r, h, s] of [[-1.75, 0.5, 0.44, 2, 1.1], [1.75, 0.5, 0.44, 2, 1.1], [-1, -0.45, 0.42, 2.9, 1.25], [1, -0.45, 0.42, 2.9, 1.25], [0, -0.75, 0.62, 3.5, 1.6]]) { tower(x, z, r, h); spire(x, z, r, h, s); }
  group.add(scatter(new THREE.CylinderGeometry(1, 1, 0.075, 36), solid('#ffffff', 0.95), discs), scatter(new THREE.CylinderGeometry(0.92, 1, 0.08, 32), solid('#ffffff', 0.85), tops));
  // tường có cổng vòm
  const wall = polygon([[-1.5, 0], [1.5, 0], [1.5, 1.45], [-1.5, 1.45]]);
  const gate = new THREE.Path();
  gate.moveTo(-0.42, 0);
  gate.lineTo(-0.42, 0.62);
  gate.absarc(0, 0.62, 0.42, Math.PI, 0, true);
  gate.lineTo(0.42, 0);
  wall.holes.push(gate);
  for (const [z, w] of [[0.5, '#fff4ee'], [0.62, '#f6e6e6']]) {
    const mesh = shade(new THREE.Mesh(new THREE.ExtrudeGeometry(wall, { depth: 0.09, bevelEnabled: false, curveSegments: 20 }), solid(w, 0.95)));
    mesh.position.set(0, 0.05, z);
    group.add(mesh);
  }
  const teeth = [];
  for (let i = 0; i < 12; i++) teeth.push([-1.4 + i * 0.255, 1.6, 0.6]);
  group.add(scatter(new THREE.BoxGeometry(0.15, 0.2, 0.2), solid('#fff8f2'), teeth));
  group.add(box(0.9, 1.1, 0.03, glow('#ffd98a'), 0, 0.6, 0.44));
  const win = new THREE.Shape();
  win.moveTo(-0.1, -0.18);
  win.lineTo(-0.1, 0.08);
  win.absarc(0, 0.08, 0.1, Math.PI, 0, true);
  win.lineTo(0.1, -0.18);
  const spots = [];
  for (const [x, z, r, ys] of [[-1.75, 0.5, 0.45, [0.9, 1.5]], [1.75, 0.5, 0.45, [0.9, 1.5]], [-1, -0.45, 0.43, [2.1, 2.55]], [1, -0.45, 0.43, [2.1, 2.55]], [0, -0.75, 0.64, [2.1, 2.6, 3.1]]]) for (const y of ys) spots.push([x, y, z + r + 0.005]);
  for (const x of [-1, 1]) spots.push([x * 0.95, 0.85, 0.72]);
  group.add(scatter(new THREE.ShapeGeometry(win), glow('#ffd070'), spots));
  // cờ tim
  const pole = gold();
  for (const [x, z, y] of [[-1.75, 0.5, 3.1], [1.75, 0.5, 3.1], [-1, -0.45, 4.15], [1, -0.45, 4.15], [0, -0.75, 5.1]]) {
    const f = shade(new THREE.Mesh(new THREE.ExtrudeGeometry(heart(0.12), { depth: 0.03, bevelEnabled: false }), solid('#e2607c', 0.5)));
    f.position.set(x, y + 0.34, z);
    group.add(tube(0.016, 0.016, 0.4, pole, x, y + 0.1, z, 6), f);
  }
  // thảm và bậc thềm
  for (let i = 0; i < 4; i++) group.add(box(1.5 - i * 0.14, 0.07, 0.24, solid(['#f6dfe4', '#fff4f2'][i % 2]), 0, 0.2 - i * 0.05, 0.82 + i * 0.22));
  group.add(box(0.7, 0.02, 1.7, solid('#e8a0b4'), 0, 0.035, 2.2));
  const couple = piece('weddingPair', 1.5);
  couple.position.set(0, 0.06, 2);
  group.add(couple);
  // cổng hoa trái tim
  const rand = rng(61);
  const flowers = [];
  for (let i = 0; i < 150; i++) {
    const a = (i / 150) * Math.PI * 2, x = 16 * Math.sin(a) ** 3, y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a);
    flowers.push([x * 0.068 + (rand() - 0.5) * 0.12, 1.28 + y * 0.068 + (rand() - 0.5) * 0.12, 1.62 + (rand() - 0.5) * 0.14, rand(), rand(), rand() * 6, 0.7 + rand() * 0.7, ['#f7a8bc', '#fff4f0', '#f3c6d4', '#e8809c', '#cfe4c4'][i % 5]]);
  }
  group.add(scatter(new THREE.IcosahedronGeometry(0.1, 0), solid('#ffffff', 0.9), flowers));
  return group;
}

// ---------- Cây thông và đoàn tàu ----------
export function trainTree() {
  const group = new THREE.Group();
  const profile = [[0.02, 4.25]];
  for (const [r, y, inner] of [[0.5, 3.5, 0.24], [0.85, 2.75, 0.45], [1.18, 2, 0.66], [1.5, 1.2, 0.86], [1.78, 0.45, 0.2]]) profile.push([r, y], [r * 0.93, y - 0.06], [inner, y + 0.02]);
  profile.push([0.2, 0.06]);
  group.add(fins(profile, 14, ['#2f7a4c', '#3f9460', '#256440', '#4ea86e'], 0.04));
  const snow = profile.map(([x, y]) => [x * 1.015 + 0.015, y + 0.03]);
  const snowFins = fins(snow, 14, ['#ffffff', '#eef6ff'], 0.018);
  snowFins.rotation.y = Math.PI / 28;
  snowFins.scale.setScalar(0.96);
  group.add(snowFins);
  const rand = rng(83);
  const balls = [], lights = [];
  for (let i = 0; i < 70; i++) {
    const y = 0.5 + rand() * 3.2, tier = [[3.5, 0.5], [2.75, 0.85], [2, 1.18], [1.2, 1.5], [0.45, 1.78]].find(([ty]) => y >= ty) || [0.45, 1.78];
    const r = tier[1] * (1 - Math.min(0.85, (y - tier[0]) * 0.9)), a = rand() * 6.283;
    balls.push([Math.cos(a) * r, y, Math.sin(a) * r, 0, 0, 0, 0.7 + rand() * 0.7, ['#d8283c', '#f2c14a', '#4a8ad8', '#ffffff', '#e86a9a'][i % 5]]);
  }
  for (let i = 0; i < 120; i++) { const t = i / 120, a = t * 34, r = 1.82 * (1 - t) + 0.1; lights.push([Math.cos(a) * r, 0.5 + t * 3.4, Math.sin(a) * r]); }
  group.add(scatter(new THREE.SphereGeometry(0.1, 16, 12), new THREE.MeshStandardMaterial({ roughness: 0.22, metalness: 0.25 }), balls));
  const bulbs = scatter(new THREE.SphereGeometry(0.035, 8, 6), glow('#ffe9a0'), lights);
  bulbs.castShadow = false;
  group.add(bulbs, tube(0.2, 0.26, 0.4, solid('#7a4a2c'), 0, 0.2, 0, 14));
  const top = shade(new THREE.Mesh(new THREE.ExtrudeGeometry(star(0.38), { depth: 0.1, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 }).translate(0, 0, -0.05), gold()));
  top.position.y = 4.55;
  group.add(top);

  // đường ray
  const R = 2.35;
  const rail = gold();
  for (const r of [R - 0.12, R + 0.12]) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.022, 6, 90).rotateX(Math.PI / 2), rail); t.position.y = 0.09; group.add(t); }
  group.add(scatter(new THREE.BoxGeometry(0.4, 0.04, 0.09), solid('#8a5a38'), ringOf(56, R, 0.05, (x, y, z, a) => [x, y, z, 0, -a, 0])));
  const cars = [];
  const car = (build) => { const g = new THREE.Group(); build(g); for (const [x, z] of [[-0.16, 0.17], [-0.16, -0.17], [0.16, 0.17], [0.16, -0.17]]) { const w = tube(0.085, 0.085, 0.05, solid('#3a2c2c'), x, 0.1, z, 14); w.rotation.x = Math.PI / 2; g.add(w); } group.add(g); cars.push(g); };
  car((g) => {
    const boiler = tube(0.16, 0.16, 0.42, solid('#c82a38', 0.45), 0.1, 0.33, 0);
    boiler.rotation.z = Math.PI / 2;
    g.add(boiler, box(0.62, 0.1, 0.32, solid('#2f5a44'), 0, 0.17, 0), box(0.22, 0.34, 0.32, solid('#d83a44'), -0.2, 0.38, 0), box(0.3, 0.05, 0.4, solid('#f2c14a'), -0.2, 0.57, 0), tube(0.07, 0.045, 0.18, solid('#3a2c2c'), 0.22, 0.56, 0, 12));
  });
  for (const [c1, c2] of [['#2f7a4c', '#e8b84a'], ['#3a6ab0', '#e86a8a'], ['#e0a03a', '#c8303c']]) car((g) => { g.add(box(0.52, 0.2, 0.32, solid(c1), 0, 0.25, 0), box(0.22, 0.2, 0.22, solid(c2), -0.1, 0.44, 0), box(0.16, 0.14, 0.18, solid('#fff4dc'), 0.13, 0.42, 0.02)); });
  group.userData.animate = (t) => {
    cars.forEach((g, i) => {
      const a = -t * 0.42 + i * 0.275;
      g.position.set(Math.cos(a) * R, 0.06, Math.sin(a) * R);
      g.rotation.y = -a + Math.PI / 2;
    });
    top.rotation.y = t * 0.9;
    bulbs.material.color.setHSL(0.12, 1, 0.74 + Math.sin(t * 3) * 0.1);
  };
  group.userData.animate(0);
  return group;
}

// ---------- Đêm Trung thu ----------
function moonTexture() {
  const [c, g] = canvas(512, 512);
  const l = g.createRadialGradient(200, 190, 40, 256, 256, 270);
  l.addColorStop(0, '#fffbe4');
  l.addColorStop(0.7, '#ffe79a');
  l.addColorStop(1, '#f6c65a');
  g.fillStyle = l;
  g.fillRect(0, 0, 512, 512);
  const rand = rng(17);
  for (let i = 0; i < 26; i++) { const r = 10 + rand() * 38; g.fillStyle = `rgba(214,160,60,${0.06 + rand() * 0.12})`; g.beginPath(); g.arc(rand() * 512, rand() * 512, r, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function cloud(w, h, depth, color) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2, 0);
  const lobes = 6;
  for (let i = 0; i < lobes; i++) {
    const x0 = -w / 2 + (w * i) / lobes, x1 = x0 + w / lobes, peak = h * (0.5 + 0.5 * Math.sin(((i + 0.5) / lobes) * Math.PI));
    s.bezierCurveTo(x0 - w * 0.02, peak, x1 + w * 0.02, peak, x1, i === lobes - 1 ? 0 : peak * 0.55);
  }
  s.lineTo(-w / 2, 0);
  return shade(new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }), solid(color, 0.95)));
}

function starLantern(size) {
  const g = new THREE.Group();
  const red = new THREE.MeshStandardMaterial({ color: '#e8303c', emissive: '#ff4a20', emissiveIntensity: 0.35, roughness: 0.6 });
  g.add(shade(new THREE.Mesh(new THREE.ExtrudeGeometry(star(size), { depth: 0.1, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.05 }).translate(0, 0, -0.05), red)));
  const ring = shade(new THREE.Mesh(new THREE.TorusGeometry(size * 1.02, 0.03, 8, 48), gold()));
  g.add(ring);
  for (let k = 0; k < 5; k++) {
    const a = Math.PI / 2 + (k / 5) * 6.283;
    const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.2, 8), solid('#ffd45e'));
    tassel.position.set(Math.cos(a) * size * 1.08, Math.sin(a) * size * 1.08 - 0.08, 0);
    g.add(tassel);
  }
  return g;
}

export function midAutumn({ piece }) {
  const group = new THREE.Group();
  const map = moonTexture();
  const moon = shade(new THREE.Mesh(new THREE.CylinderGeometry(1.85, 1.85, 0.16, 72).rotateX(Math.PI / 2), [solid('#e8b44a'), new THREE.MeshStandardMaterial({ map, emissive: '#ffd070', emissiveMap: map, emissiveIntensity: 0.4, roughness: 0.9 }), solid('#e8b44a')]));
  moon.position.set(0, 2.75, -1.2);
  group.add(moon);
  const halo = new THREE.Mesh(new THREE.TorusGeometry(2.02, 0.05, 8, 80), gold());
  halo.position.copy(moon.position);
  group.add(halo);
  for (const [x, y, z, w, h, c] of [[-1.5, 0.9, -0.75, 3, 1, '#5a78b8'], [1.5, 0.7, -0.6, 3.2, 1.1, '#4a68a8'], [0.1, 0.35, -0.3, 4.6, 1, '#7c98d0'], [-1.7, 0.1, 0.2, 2.8, 0.8, '#a4bce8'], [1.8, 0.05, 0.35, 2.8, 0.75, '#b8ccf0'], [1.9, 3.8, -0.95, 1.7, 0.5, '#c8d8f6'], [-1.95, 3.2, -0.95, 1.6, 0.5, '#d8e4fa']]) {
    const m = cloud(w, h, 0.08, c);
    m.position.set(x, y, z);
    group.add(m);
  }
  // cành cây và thỏ ngọc
  const bark = solid('#6a4630');
  const branch = new THREE.CatmullRomCurve3([[-2.9, 1, -0.9], [-2.5, 2.4, -0.85], [-1.6, 3.6, -0.8], [-0.3, 4.25, -0.8], [0.9, 4.3, -0.8]].map((p) => new THREE.Vector3(...p)));
  group.add(shade(new THREE.Mesh(new THREE.TubeGeometry(branch, 50, 0.09, 8), bark)));
  const rand = rng(29);
  const leaves = [];
  for (let i = 0; i < 150; i++) { const p = branch.getPoint(0.35 + rand() * 0.65); leaves.push([p.x + (rand() - 0.5) * 0.9, p.y + (rand() - 0.4) * 0.5, p.z + (rand() - 0.5) * 0.3, rand(), rand() * 6, rand() * 6, 0.7 + rand() * 0.7, ['#f0a030', '#e8c04a', '#d87a2c', '#f4d070'][i % 4]]); }
  const leaf = new THREE.Shape();
  leaf.moveTo(0, 0);
  leaf.quadraticCurveTo(-0.1, 0.12, 0, 0.3);
  leaf.quadraticCurveTo(0.1, 0.12, 0, 0);
  group.add(scatter(new THREE.ShapeGeometry(leaf), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.9 }), leaves));
  const rabbit = piece('moonRabbit', 1.5);
  rabbit.position.set(0.25, 1.28, -0.2);
  group.add(rabbit);
  // đèn ông sao treo
  const hung = [[-1.3, 3.1, 0.3, 0.42], [1.45, 2.9, 0.4, 0.36], [0.35, 3.6, 0.1, 0.3]].map(([x, y, z, s], i) => {
    const holder = new THREE.Group();
    holder.position.set(x, 4.2, z * 0.4 - 0.5);
    const len = 4.2 - y;
    const line = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, len, 5), solid('#e8d8a0'));
    line.position.y = -len / 2;
    const l = starLantern(s);
    l.position.y = -len - s;
    holder.add(line, l);
    group.add(holder);
    return { holder, i };
  });
  group.userData.animate = (t) => {
    for (const { holder, i } of hung) { holder.rotation.z = Math.sin(t * 1.2 + i * 2) * 0.09; holder.rotation.y = Math.sin(t * 0.7 + i) * 0.4; }
    rabbit.position.y = 1.28 + Math.abs(Math.sin(t * 1.6)) * 0.09;
  };
  return group;
}

Object.assign(STRUCTURES, {
  carousel: { make: carousel, x: -1.2, z: 3.4, height: 4.8 },
  airBalloon: { make: airBalloon, x: -1, z: 3.6, height: 5 },
  bouquet: { make: bouquet, x: -1.5, z: 3.5, height: 4 },
  castle: { make: castle, x: -0.9, z: 2.7, height: 5 },
  trainTree: { make: trainTree, x: -1.3, z: 3.4, height: 4.8 },
  midAutumn: { make: midAutumn, x: -1, z: 3, height: 4.6 },
  hoian: { make: cloudBase, x: 0, z: 3.4, height: 0.2 },
});
