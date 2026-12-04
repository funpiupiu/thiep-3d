// Các khối dựng thiệp: hình cắt bìa cứng có độ dày, bàn, cổng hoa, nến.
import * as THREE from 'three';
import { woodTexture, canvas } from './art.js';

export const solid = (color, roughness = 0.8) => new THREE.MeshStandardMaterial({ color, roughness });

export function textureFactory(anisotropy) {
  const cache = new WeakMap();
  return (source, keep = false) => {
    if (cache.has(source)) return cache.get(source);
    const t = new THREE.CanvasTexture(source);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = anisotropy;
    if (keep) { t.userData.keep = true; cache.set(source, t); }
    return t;
  };
}

const THICKNESS = 0.075;
const EDGE_LAYERS = 6;

// Bìa cắt theo hình: mặt trước in tranh, thân và mặt sau là lõi giấy kem.
// bend > 0: hai mép cong về phía người xem; bend < 0: cong ra sau.
// both: in tranh cả mặt sau (soi gương).
export function standee(source, texture, height, bend = 0, both = false) {
  const width = height * (source.width / source.height);
  const geometry = new THREE.PlaneGeometry(width, height, bend ? 48 : 1, 1).translate(0, height / 2, 0);
  if (bend) {
    const p = geometry.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, bend * p.getX(i) ** 2);
    geometry.computeVertexNormals();
  }
  const front = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ map: texture, alphaTest: 0.5, alphaToCoverage: true, roughness: 0.82 }));
  front.position.z = THICKNESS;
  front.receiveShadow = true;

  const core = new THREE.MeshStandardMaterial({ map: texture, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1 });
  core.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb = vec3(0.9, 0.84, 0.74);');
  };
  const body = new THREE.InstancedMesh(geometry, core, EDGE_LAYERS);
  const m = new THREE.Matrix4();
  for (let i = 0; i < EDGE_LAYERS; i++) body.setMatrixAt(i, m.makeTranslation(0, 0, (THICKNESS * i) / EDGE_LAYERS));
  body.castShadow = true;
  body.receiveShadow = true;

  const group = new THREE.Group();
  group.add(front, body);
  if (both) {
    const back = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ map: texture, alphaTest: 0.5, alphaToCoverage: true, roughness: 0.82, side: THREE.BackSide }));
    back.position.z = -0.004;
    group.add(back);
  }
  group.userData = { front, width, height, source };
  return group;
}

// Điểm bấm có rơi vào phần nhìn thấy của hình không.
const [probe, probeCtx] = canvas(1, 1);
export function opaqueAt(source, uv) {
  probeCtx.clearRect(0, 0, 1, 1);
  probeCtx.drawImage(source, Math.floor(uv.x * (source.width - 1)), Math.floor((1 - uv.y) * (source.height - 1)), 1, 1, 0, 0, probe.width, probe.height);
  return probeCtx.getImageData(0, 0, 1, 1).data[3] > 100;
}

let shadowTexture = null;
export function contactShadow(width) {
  if (!shadowTexture) {
    const [c, g] = canvas(128, 128);
    const grad = g.createRadialGradient(64, 64, 4, 64, 64, 64);
    grad.addColorStop(0, 'rgba(50,25,15,.55)');
    grad.addColorStop(1, 'rgba(50,25,15,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    shadowTexture = new THREE.CanvasTexture(c);
    shadowTexture.userData.keep = true;
  }
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false }));
  mesh.rotation.x = -Math.PI / 2;
  mesh.scale.set(width * 0.95, 0.75, 1);
  return mesh;
}

export function desk(w, h, toTexture) {
  const grain = (tint) => {
    const map = toTexture(woodTexture());
    map.repeat.set(0.5, 0.5);
    return new THREE.MeshStandardMaterial({ map, color: tint, roughness: 0.5 });
  };
  const wood = grain('#c4743c');
  const dark = grain('#8a4a26');
  const group = new THREE.Group();
  const box = (bw, bh, bd, mat, x, y, z) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  };
  box(w, 0.12, 0.95, wood, 0, h, 0);
  box(w * 0.9, h * 0.72, 0.08, dark, 0, h * 0.6, 0.3);
  box(w * 0.72, h * 0.4, 0.03, wood, 0, h * 0.6, 0.35);
  for (const sx of [-1, 1]) box(0.1, h, 0.8, dark, sx * (w / 2 - 0.12), h / 2, 0);
  box(0.55, 0.025, 0.4, solid('#fffaf0'), w * 0.18, h + 0.075, 0.1).rotation.y = 0.2;
  return group;
}

export function arch(colors) {
  const group = new THREE.Group();
  const gold = new THREE.MeshStandardMaterial({ color: '#d8ae55', metalness: 0.75, roughness: 0.3 });
  for (const r of [3.9, 3.62]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.055, 12, 96, Math.PI), gold);
    ring.castShadow = true;
    group.add(ring);
  }
  const flagShape = new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-0.17, 0), new THREE.Vector2(0.17, 0), new THREE.Vector2(0, -0.4)]));
  for (let i = 1; i < 16; i++) {
    const a = (i / 16) * Math.PI;
    const flag = new THREE.Mesh(flagShape, new THREE.MeshStandardMaterial({ color: colors[i % colors.length], side: THREE.DoubleSide, roughness: 0.9 }));
    flag.position.set(Math.cos(a) * 3.55, Math.sin(a) * 3.55, 0.02);
    flag.castShadow = true;
    group.add(flag);
  }
  const pearls = new THREE.InstancedMesh(new THREE.SphereGeometry(0.075, 12, 10), new THREE.MeshStandardMaterial({ color: '#fff6e4', metalness: 0.1, roughness: 0.15 }), 41);
  const m = new THREE.Matrix4();
  for (let i = 0; i <= 40; i++) pearls.setMatrixAt(i, m.makeTranslation(Math.cos((i / 40) * Math.PI) * 3.76, Math.sin((i / 40) * Math.PI) * 3.76, 0));
  group.add(pearls);

  const petal = new THREE.SphereGeometry(0.16, 10, 8).scale(1, 1, 0.55);
  const eye = new THREE.SphereGeometry(0.06, 8, 6);
  const eyeMat = solid('#ffd45a');
  const mats = colors.map((c) => solid(c, 0.7));
  for (let i = 0; i < 30; i++) {
    const spread = (i / 30) * 0.6;
    const a = i % 2 ? spread : Math.PI - spread;
    const r = 3.76 + Math.sin(i * 2.4) * 0.2;
    const flower = new THREE.Group();
    for (let k = 0; k < 5; k++) {
      const p = new THREE.Mesh(petal, mats[i % mats.length]);
      p.position.set(Math.cos(k * 1.256) * 0.13, Math.sin(k * 1.256) * 0.13, 0);
      p.castShadow = true;
      flower.add(p);
    }
    const centre = new THREE.Mesh(eye, eyeMat);
    centre.position.z = 0.1;
    flower.add(centre);
    flower.position.set(Math.cos(a) * r, Math.sin(a) * r + 0.1, 0.1 + (i % 3) * 0.05);
    flower.scale.setScalar(0.6 + (i % 4) * 0.12);
    group.add(flower);
  }
  return group;
}

export function candles() {
  const [c, g] = canvas(64, 128);
  const grad = g.createRadialGradient(32, 84, 2, 32, 74, 46);
  grad.addColorStop(0, '#fffbe0');
  grad.addColorStop(0.35, 'rgba(255,190,80,.95)');
  grad.addColorStop(1, 'rgba(255,120,20,0)');
  g.fillStyle = grad;
  g.beginPath();
  g.moveTo(32, 4);
  g.bezierCurveTo(70, 70, 56, 120, 32, 122);
  g.bezierCurveTo(8, 120, -6, 70, 32, 4);
  g.fill();
  const flameMat = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), blending: THREE.AdditiveBlending, depthWrite: false });
  const wax = new THREE.MeshStandardMaterial({ color: '#fff3dc', roughness: 0.5, emissive: '#ff9a40', emissiveIntensity: 0.22 });
  const brass = new THREE.MeshStandardMaterial({ color: '#c89a48', metalness: 0.8, roughness: 0.3 });
  const group = new THREE.Group();
  group.userData.flames = [];
  group.userData.wax = wax;
  const sets = [];
  for (const [x, z, h] of [[-6.4, 4.6, 1.5], [-7.2, 5.6, 1], [6.4, 4, 1.7], [7.1, 5.2, 1.1]]) {
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.32, h, 24), wax);
    body.position.set(x, h / 2, z);
    body.castShadow = true;
    const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.5, 0.1, 28), brass);
    dish.position.set(x, 0.05, z);
    const flame = new THREE.Sprite(flameMat);
    flame.position.set(x, h + 0.36, z);
    flame.scale.set(0.42, 0.84, 1);
    group.add(body, dish, flame);
    group.userData.flames.push(flame);
    sets.push([body, dish, flame]);
  }
  // khung dọc: nến đứng trước thiệp để không lọt ra ngoài màn hình
  const WIDE = [[-6.4, 4.6], [-7.2, 5.6], [6.4, 4], [7.1, 5.2]];
  const TALL = [[-3.5, 8.3], [-2.1, 8.9], [3.4, 8.2], [2.2, 8.9]];
  group.userData.arrange = (tall) => (tall ? TALL : WIDE).forEach(([x, z], i) => { for (const o of sets[i]) { o.position.x = x; o.position.z = z; } });
  return group;
}

// Ép kim: vùng màu vàng trên bìa trở thành kim loại.
export function foilMap(source) {
  const [c, g] = canvas(source.width, source.height);
  g.drawImage(source, 0, 0);
  const img = g.getImageData(0, 0, c.width, c.height);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const gold = d[i] > 150 && d[i + 1] > 120 && d[i] - d[i + 2] > 45 && d[i] - d[i + 1] < 70;
    d[i] = 0;
    d[i + 1] = gold ? 82 : 190;
    d[i + 2] = gold ? 215 : 0;
  }
  g.putImageData(img, 0, 0);
  return c;
}
