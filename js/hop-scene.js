// Cảnh 3D của Hộp Ký Ức: hộp sơn mài đỏ trên bàn ngày Tết, mở nắp là từng tấm ký ức bay lên.
import * as THREE from 'three';
import { tetYear } from './hop.js';

const W = 3.2;
const H = 1.35;
const D = 3.2;
const T = 0.12;
const BASE = 0.14; // đế hộp
const CW = 1.5; // tấm ký ức
const CH = 1.8;
const SERIF = '"Playfair Display", Georgia, serif';
const SANS = '"Be Vietnam Pro", system-ui, sans-serif';
const GOLD = '#e9bd5c';

function canvas(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  return c;
}
function texture(c, repeat = 0) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); }
  return t;
}

// Họa tiết mây cuộn kiểu sơn mài
function cloud(g, x, y, s) {
  g.beginPath();
  g.arc(x, y, s, Math.PI * 0.9, Math.PI * 2.1);
  g.arc(x + s * 1.3, y + s * 0.2, s * 0.7, Math.PI, Math.PI * 2.2);
  g.arc(x - s * 1.2, y + s * 0.25, s * 0.6, Math.PI * 0.8, Math.PI * 2);
  g.stroke();
  g.beginPath();
  g.arc(x, y + s * 0.1, s * 0.45, Math.PI, Math.PI * 2.6);
  g.stroke();
}
function blossom(g, x, y, r, petal = '#ffd23a', heart = '#d9661c') {
  g.fillStyle = petal;
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    g.beginPath();
    g.ellipse(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.5, r * 0.36, a, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = heart;
  g.beginPath();
  g.arc(x, y, r * 0.22, 0, Math.PI * 2);
  g.fill();
}
function lacquer(g, w, h) {
  const grad = g.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#b3161d');
  grad.addColorStop(1, '#7c0d12');
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);
}
function frame(g, w, h, m, colour = GOLD) {
  g.strokeStyle = colour;
  g.lineWidth = m * 0.18;
  g.strokeRect(m, m, w - 2 * m, h - 2 * m);
  g.lineWidth = m * 0.07;
  g.strokeRect(m * 1.45, m * 1.45, w - 2.9 * m, h - 2.9 * m);
}

function sideCanvas() {
  return canvas(1024, 432, (g, w, h) => {
    lacquer(g, w, h);
    frame(g, w, h, 34);
    g.strokeStyle = GOLD;
    g.lineWidth = 5;
    for (let i = 0; i < 4; i++) cloud(g, 170 + i * 230, 232 + (i % 2 ? -26 : 26), 34);
    for (const x of [80, w - 80]) blossom(g, x, h / 2, 34);
  });
}
function lidCanvas(box) {
  const { year, name } = tetYear();
  return canvas(1024, 1024, (g, w, h) => {
    lacquer(g, w, h);
    frame(g, w, h, 44);
    for (const [x, y] of [[120, 120], [w - 120, 120], [120, h - 120], [w - 120, h - 120]]) {
      blossom(g, x, y, 40);
      blossom(g, x + (x < w / 2 ? 58 : -58), y + 14, 24);
    }
    g.strokeStyle = GOLD;
    g.lineWidth = 4;
    for (let i = 0; i < 3; i++) { cloud(g, 300 + i * 212, 205, 30); cloud(g, 300 + i * 212, h - 190, 30); }
    g.lineWidth = 10;
    g.beginPath();
    g.arc(w / 2, h / 2 - 40, 210, 0, Math.PI * 2);
    g.stroke();
    g.lineWidth = 3;
    g.beginPath();
    g.arc(w / 2, h / 2 - 40, 186, 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = GOLD;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = `italic 700 150px ${SERIF}`;
    g.fillText('Xuân', w / 2, h / 2 - 60);
    g.font = `500 34px ${SANS}`;
    g.fillText(`${name} ${year}`, w / 2, h / 2 + 60);
    g.font = `italic 700 54px ${SERIF}`;
    g.fillText('Hộp Ký Ức', w / 2, h / 2 + 238);
    const to = (box.to || '').trim();
    if (to) {
      g.font = `400 40px ${SANS}`;
      g.fillText(`gửi ${to}`.slice(0, 32), w / 2, h / 2 + 300);
    }
  });
}
function bandCanvas() {
  return canvas(1024, 96, (g, w, h) => {
    lacquer(g, w, h);
    g.fillStyle = GOLD;
    g.fillRect(0, 14, w, 6);
    g.fillRect(0, h - 20, w, 6);
  });
}
function silkCanvas() {
  return canvas(512, 512, (g, w, h) => {
    const r = g.createRadialGradient(w / 2, h / 2, 30, w / 2, h / 2, w * 0.75);
    r.addColorStop(0, '#ffe7a6');
    r.addColorStop(1, '#c48d31');
    g.fillStyle = r;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(255,255,255,.18)';
    g.lineWidth = 2;
    for (let i = -h; i < w; i += 14) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.stroke(); }
  });
}
function woodCanvas() {
  return canvas(1024, 1024, (g, w, h) => {
    g.fillStyle = '#4b2216';
    g.fillRect(0, 0, w, h);
    let seed = 7;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < 220; i++) {
      const y = rnd() * h;
      g.strokeStyle = rnd() < 0.5 ? `rgba(20,6,2,${0.12 + rnd() * 0.2})` : `rgba(140,70,40,${0.08 + rnd() * 0.12})`;
      g.lineWidth = 1 + rnd() * 4;
      g.beginPath();
      g.moveTo(0, y);
      for (let x = 0; x <= w; x += 64) g.lineTo(x, y + Math.sin(x / 140 + i) * 6);
      g.stroke();
    }
  });
}
function matCanvas() {
  return canvas(1024, 1024, (g, w, h) => {
    const r = g.createRadialGradient(w / 2, h / 2, 50, w / 2, h / 2, w / 2);
    r.addColorStop(0, '#9e1218');
    r.addColorStop(1, '#5c070c');
    g.fillStyle = r;
    g.beginPath();
    g.arc(w / 2, h / 2, w / 2, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = GOLD;
    for (const [rad, lw] of [[w / 2 - 22, 10], [w / 2 - 44, 3], [w / 2 - 150, 3]]) { g.lineWidth = lw; g.beginPath(); g.arc(w / 2, h / 2, rad, 0, Math.PI * 2); g.stroke(); }
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      blossom(g, w / 2 + Math.cos(a) * (w / 2 - 96), h / 2 + Math.sin(a) * (w / 2 - 96), 26);
    }
  });
}
function backdropCanvas() {
  return canvas(1024, 1024, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#1a0306');
    grad.addColorStop(0.6, '#4a0a0e');
    grad.addColorStop(1, '#6e1a10');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
    let seed = 3;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < 70; i++) {
      const x = rnd() * w;
      const y = rnd() * h * 0.85;
      const r = 8 + rnd() * 46;
      const b = g.createRadialGradient(x, y, 0, x, y, r);
      const warm = rnd() < 0.7 ? '255,190,90' : '255,110,90';
      b.addColorStop(0, `rgba(${warm},${0.18 + rnd() * 0.25})`);
      b.addColorStop(1, `rgba(${warm},0)`);
      g.fillStyle = b;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }
  });
}
function petalCanvas(petal, heart) {
  return canvas(64, 64, (g) => blossom(g, 32, 32, 28, petal, heart));
}
function glowCanvas() {
  return canvas(128, 128, (g, w) => {
    const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    r.addColorStop(0, 'rgba(255,240,200,1)');
    r.addColorStop(0.3, 'rgba(255,200,110,.55)');
    r.addColorStop(1, 'rgba(255,160,60,0)');
    g.fillStyle = r;
    g.fillRect(0, 0, w, w);
  });
}

// Chữ xuống dòng theo bề rộng, trả về các dòng
function wrap(g, text, width, maxLines) {
  const lines = [];
  for (const para of String(text).split('\n')) {
    let line = '';
    for (const word of para.split(/\s+/)) {
      const next = line ? `${line} ${word}` : word;
      if (g.measureText(next).width > width && line) { lines.push(line); line = word; } else line = next;
    }
    lines.push(line);
  }
  if (lines.length > maxLines) { lines.length = maxLines; lines[maxLines - 1] = `${lines[maxLines - 1].replace(/\s*\S*$/, '')}…`; }
  return lines;
}

// Mặt trước tấm ký ức: ảnh kiểu polaroid, hoặc mảnh giấy viết tay nếu không có ảnh.
export function memoryCanvas(item, img) {
  return canvas(600, 720, (g, w, h) => {
    g.fillStyle = '#fffaf0';
    g.fillRect(0, 0, w, h);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    if (img) {
      const [x, y, s] = [36, 36, 528];
      const k = Math.max(s / img.width, s / img.height);
      const sw = s / k;
      const sh = s / k;
      g.drawImage(img, (img.width - sw) / 2, (img.height - sh) * 0.35, sw, sh, x, y, s, s);
      g.strokeStyle = 'rgba(60,40,20,.2)';
      g.lineWidth = 2;
      g.strokeRect(x, y, s, s);
      g.fillStyle = '#4a3322';
      g.font = `italic 700 34px ${SERIF}`;
      const lines = wrap(g, item.caption || item.text || '', 520, 2);
      lines.forEach((l, i) => g.fillText(l, w / 2, 618 + (i - (lines.length - 1) / 2) * 42));
    } else {
      g.strokeStyle = 'rgba(160,60,50,.18)';
      g.lineWidth = 2;
      for (let y = 140; y < 640; y += 52) { g.beginPath(); g.moveTo(40, y); g.lineTo(w - 40, y); g.stroke(); }
      g.fillStyle = '#7c0d12';
      g.font = `italic 700 40px ${SERIF}`;
      if (item.caption) g.fillText(item.caption.slice(0, 26), w / 2, 84);
      g.fillStyle = '#3d2c1e';
      g.font = `italic 400 34px ${SERIF}`;
      const lines = wrap(g, item.text || (item.voice ? 'Một lời nhắn bằng giọng nói' : ''), 500, 9);
      lines.forEach((l, i) => g.fillText(l, w / 2, 166 + i * 52 - 26));
    }
    if (item.name) {
      g.fillStyle = '#8a2a1c';
      g.font = `500 26px ${SANS}`;
      g.textAlign = 'right';
      g.fillText(`— ${item.name}`.slice(0, 30), w - 40, h - 34);
    }
    if (item.year) {
      // dấu năm đỏ như con dấu
      g.save();
      g.translate(w - 78, 74);
      g.rotate(-0.18);
      g.fillStyle = 'rgba(190,20,30,.9)';
      g.beginPath();
      g.arc(0, 0, 56, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#fff3d6';
      g.lineWidth = 3;
      g.beginPath();
      g.arc(0, 0, 47, 0, Math.PI * 2);
      g.stroke();
      g.fillStyle = '#fff3d6';
      g.textAlign = 'center';
      g.font = `700 30px ${SANS}`;
      g.fillText(item.year, 0, 2);
      g.restore();
    }
    if (item.voice) {
      g.fillStyle = '#b3161d';
      g.textAlign = 'left';
      g.font = `500 24px ${SANS}`;
      g.fillText('♪ có giọng nói', 40, h - 34);
    }
  });
}
function cardBackCanvas() {
  return canvas(300, 360, (g, w, h) => {
    lacquer(g, w, h);
    frame(g, w, h, 18);
    blossom(g, w / 2, h / 2, 46);
  });
}

const loadImage = (src) => new Promise((resolve) => {
  if (!src) { resolve(null); return; }
  const i = new Image();
  i.onload = () => resolve(i);
  i.onerror = () => resolve(null);
  i.src = src;
});

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export function createHopStage(root, box, { onBoxTap, onCardTap, onSwipe } = {}) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.className = 'hop-canvas';
  root.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = texture(backdropCanvas());
  scene.fog = new THREE.Fog(0x2a0508, 14, 30);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 80);
  const camPos = new THREE.Vector3(0, 4.6, 8.4);
  const camLook = new THREE.Vector3(0, 1.1, 0);
  const wantPos = camPos.clone();
  const wantLook = camLook.clone();
  camera.position.copy(camPos);

  scene.add(new THREE.HemisphereLight(0xffe2c0, 0x3a0a08, 1.1));
  const key = new THREE.DirectionalLight(0xfff0dc, 2.4);
  key.position.set(-4, 9, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 30 });
  key.shadow.bias = -0.0015;
  scene.add(key);
  const fill = new THREE.PointLight(0xff6040, 14, 18, 1.6);
  fill.position.set(4, 4, 2);
  scene.add(fill);

  // Bàn gỗ và tấm lót đỏ
  const table = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ map: texture(woodCanvas(), 5), roughness: 0.55, metalness: 0.05 }));
  table.rotation.x = -Math.PI / 2;
  table.receiveShadow = true;
  scene.add(table);
  const mat = new THREE.Mesh(new THREE.CircleGeometry(3.4, 64), new THREE.MeshStandardMaterial({ map: texture(matCanvas()), roughness: 0.9 }));
  mat.rotation.x = -Math.PI / 2;
  mat.position.y = 0.005;
  mat.receiveShadow = true;
  scene.add(mat);

  // Hộp sơn mài
  const side = new THREE.MeshStandardMaterial({ map: texture(sideCanvas()), roughness: 0.28, metalness: 0.12 });
  const silk = new THREE.MeshStandardMaterial({ map: texture(silkCanvas()), roughness: 0.6, metalness: 0.2 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xd9a443, roughness: 0.3, metalness: 0.85 });
  const red = new THREE.MeshStandardMaterial({ color: 0x8e1016, roughness: 0.3, metalness: 0.1 });
  const body = new THREE.Group();
  body.position.y = BASE;
  scene.add(body);
  const part = (geo, mats, x, y, z) => {
    const m = new THREE.Mesh(geo, mats);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    m.userData.kind = 'box';
    body.add(m);
    return m;
  };
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(W + 0.3, BASE, D + 0.3), [gold, gold, red, gold, gold, gold]);
  plinth.position.y = BASE / 2;
  plinth.castShadow = plinth.receiveShadow = true;
  plinth.userData.kind = 'box';
  scene.add(plinth);
  part(new THREE.BoxGeometry(W, T, D), [red, red, silk, red, red, red], 0, T / 2, 0);
  // thứ tự mặt BoxGeometry: +x, -x, +y, -y, +z, -z
  part(new THREE.BoxGeometry(W, H, T), [red, red, gold, red, side, silk], 0, H / 2, D / 2 - T / 2);
  part(new THREE.BoxGeometry(W, H, T), [red, red, gold, red, silk, side], 0, H / 2, -D / 2 + T / 2);
  part(new THREE.BoxGeometry(T, H, D - 2 * T), [silk, side, gold, red, red, red], -W / 2 + T / 2, H / 2, 0);
  part(new THREE.BoxGeometry(T, H, D - 2 * T), [side, silk, gold, red, red, red], W / 2 - T / 2, H / 2, 0);

  // Nắp có bản lề phía sau
  const hinge = new THREE.Group();
  hinge.position.set(0, BASE + H, -D / 2 - 0.07);
  scene.add(hinge);
  const band = new THREE.MeshStandardMaterial({ map: texture(bandCanvas()), roughness: 0.28, metalness: 0.12 });
  const lidTop = new THREE.MeshStandardMaterial({ map: texture(lidCanvas(box)), roughness: 0.25, metalness: 0.12 });
  const lid = new THREE.Mesh(new THREE.BoxGeometry(W + 0.14, 0.3, D + 0.14), [band, band, lidTop, silk, band, band]);
  lid.position.set(0, 0.15, (D + 0.14) / 2);
  lid.castShadow = lid.receiveShadow = true;
  lid.userData.kind = 'box';
  hinge.add(lid);

  // Dây ruy băng vàng và nơ: tự tháo khi mở
  const ribbonMat = new THREE.MeshStandardMaterial({ color: 0xf0c25a, roughness: 0.35, metalness: 0.7, transparent: true });
  const ribbon = new THREE.Group();
  ribbon.position.set(0, BASE + H + 0.3, 0);
  const RX = W * 0.3;
  const RZ = D * 0.28;
  scene.add(ribbon);
  const strapA = new THREE.Mesh(new THREE.BoxGeometry(W + 0.2, 0.03, 0.34), ribbonMat);
  strapA.position.z = RZ;
  const strapB = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.03, D + 0.2), ribbonMat);
  strapB.position.x = RX;
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 14), ribbonMat);
  knot.position.set(RX, 0.1, RZ);
  ribbon.add(strapA, strapB, knot);
  for (const s of [-1, 1]) {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.075, 12, 30), ribbonMat);
    loop.scale.set(1, 0.62, 1);
    loop.position.set(RX + s * 0.36, 0.16, RZ);
    loop.rotation.set(0, 0, s * 0.35);
    ribbon.add(loop);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.025, 0.7), ribbonMat);
    tail.position.set(RX + s * 0.2, 0.03, RZ + 0.42);
    tail.rotation.y = s * 0.45;
    ribbon.add(tail);
  }
  for (const m of ribbon.children) { m.castShadow = true; m.userData.kind = 'box'; }

  // Ánh sáng trong hộp khi mở
  const inner = new THREE.PointLight(0xffc870, 0, 9, 1.4);
  inner.position.set(0, BASE + 0.9, 0);
  scene.add(inner);
  const glowTex = texture(glowCanvas());
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffd890, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  halo.position.set(0, BASE + H + 0.3, 0);
  halo.scale.set(5, 5, 1);
  scene.add(halo);

  // Quýt và bánh chưng nhỏ trên bàn
  const orange = new THREE.MeshStandardMaterial({ color: 0xf28a16, roughness: 0.55 });
  const leaf = new THREE.MeshStandardMaterial({ color: 0x2f7a32, roughness: 0.6, side: THREE.DoubleSide });
  for (const [x, z, r] of [[2.7, 1.9, 0.3], [3.25, 1.35, 0.27], [2.95, 1.25, 0.25]]) {
    const o = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), orange);
    o.scale.y = 0.86;
    o.position.set(x, r * 0.86, z);
    o.castShadow = true;
    scene.add(o);
    const l = new THREE.Mesh(new THREE.CircleGeometry(0.12, 12), leaf);
    l.scale.set(1, 0.45, 1);
    l.position.set(x + 0.05, r * 1.7, z);
    l.rotation.set(-1.1, 0.4, 0);
    scene.add(l);
  }
  const chung = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.32, 0.9), new THREE.MeshStandardMaterial({ color: 0x2c6b2a, roughness: 0.7 }));
  chung.position.set(-2.85, 0.16, 1.75);
  chung.rotation.y = 0.35;
  chung.castShadow = true;
  scene.add(chung);
  const twine = new THREE.MeshStandardMaterial({ color: 0xe8d7a6, roughness: 0.9 });
  for (const [sx, sz] of [[0.92, 0.04], [0.04, 0.92]]) for (const off of [-0.22, 0.22]) {
    const t2 = new THREE.Mesh(new THREE.BoxGeometry(sx, 0.335, sz), twine);
    t2.position.set(sx < 0.5 ? off : 0, 0, sz < 0.5 ? off : 0);
    chung.add(t2);
  }

  // Đèn lồng treo phía sau
  const lanterns = [];
  const lanternMat = new THREE.MeshStandardMaterial({ color: 0xd8181f, emissive: 0xc01010, emissiveIntensity: 0.9, roughness: 0.5 });
  for (const [x, y, z] of [[-4.6, 5.6, -3.4], [-2.4, 6.4, -5], [2.5, 6.2, -5], [4.7, 5.4, -3.2]]) {
    const g = new THREE.Group();
    g.position.set(x, y + 3, z);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.55, 28, 18), lanternMat);
    ball.scale.set(1, 0.82, 1);
    ball.position.y = -3;
    const capT = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.14, 20), gold);
    capT.position.y = -2.52;
    const capB = capT.clone();
    capB.position.y = -3.48;
    const string = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 2.5, 6), gold);
    string.position.y = -1.25;
    const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.11, 0.55, 10), new THREE.MeshStandardMaterial({ color: 0xf0c25a, roughness: 0.8 }));
    tassel.position.y = -3.8;
    g.add(ball, capT, capB, string, tassel);
    const lg = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xff5a30, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }));
    lg.position.y = -3;
    lg.scale.set(3, 3, 1);
    g.add(lg);
    g.userData.phase = Math.random() * 6;
    scene.add(g);
    lanterns.push(g);
  }
  const lanternLight = new THREE.PointLight(0xff4020, 10, 14, 1.5);
  lanternLight.position.set(0, 5, -4);
  scene.add(lanternLight);

  // Cánh hoa mai, hoa đào rơi
  const petals = [];
  const PETALS = reduced ? 30 : 110;
  for (const [petal, heart, n] of [['#ffd23a', '#d9661c', 0.65], ['#ffb3c4', '#e0507a', 0.35]]) {
    const count = Math.round(PETALS * n);
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) pos.set([(Math.random() - 0.5) * 18, Math.random() * 10, -7 + Math.random() * 11], i * 3);
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ map: texture(petalCanvas(petal, heart)), size: 0.24, transparent: true, depthWrite: false, alphaTest: 0.05 }));
    pts.userData.speed = Array.from({ length: count }, () => 0.25 + Math.random() * 0.35);
    scene.add(pts);
    petals.push(pts);
  }

  // Bụi vàng và pháo hoa
  const bursts = [];
  function burst(origin, colour, count = 140, power = 2.6, life = 1.8, gravity = 1.2) {
    if (reduced) count = Math.round(count / 3);
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos.set([origin.x, origin.y, origin.z], i * 3);
      const u = Math.random() * 2 - 1;
      const a = Math.random() * Math.PI * 2;
      const s = power * (0.6 + Math.random() * 0.4);
      const r = Math.sqrt(1 - u * u);
      vel.set([Math.cos(a) * r * s, u * s, Math.sin(a) * r * s], i * 3);
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ map: glowTex, color: colour, size: 0.32, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    pts.userData = { vel, age: 0, life, gravity };
    scene.add(pts);
    bursts.push(pts);
  }
  function fountain() {
    // bụi vàng trào lên từ lòng hộp
    const count = reduced ? 60 : 220;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos.set([(Math.random() - 0.5) * W * 0.8, BASE + H * 0.6, (Math.random() - 0.5) * D * 0.8], i * 3);
      vel.set([(Math.random() - 0.5) * 1.6, 2 + Math.random() * 3.4, (Math.random() - 0.5) * 1.6], i * 3);
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ map: glowTex, color: 0xffd27a, size: 0.22, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    pts.userData = { vel, age: 0, life: 2.6, gravity: 1.6 };
    scene.add(pts);
    bursts.push(pts);
  }

  // Tấm ký ức
  const back = new THREE.MeshStandardMaterial({ map: texture(cardBackCanvas()), roughness: 0.5 });
  const edge = new THREE.MeshStandardMaterial({ color: 0xf3e6cf, roughness: 0.8 });
  const cards = box.items.map((item, i) => {
    const front = new THREE.MeshStandardMaterial({ color: 0xfffaf0, roughness: 0.75, transparent: true });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(CW, CH, 0.016), [edge, edge, edge, edge, front, back]);
    mesh.castShadow = true;
    mesh.userData = { kind: 'card', index: i };
    mesh.position.set(0, BASE + 0.3, 0);
    mesh.rotation.set(-Math.PI / 2, 0, 0);
    mesh.scale.setScalar(0.5);
    mesh.visible = false;
    const tilt = ((i * 37) % 11) / 11 - 0.5;
    scene.add(mesh);
    return { mesh, front, item, tilt, showAt: 0, target: null };
  });
  const ready = (async () => {
    try { await Promise.all([document.fonts.load(`italic 700 40px ${SERIF}`), document.fonts.load(`400 26px ${SANS}`), document.fonts.load(`500 26px ${SANS}`)]); } catch { /* dùng phông dự phòng */ }
    lidTop.map.dispose();
    lidTop.map = texture(lidCanvas(box));
    lidTop.needsUpdate = true;
    await Promise.all(cards.map(async (c) => {
      const img = await loadImage(c.item.photo);
      c.front.map = texture(memoryCanvas(c.item, img));
      c.front.needsUpdate = true;
    }));
  })();

  let phase = 'closed';
  let openStart = 0; // tính theo đồng hồ thật: khung hình chậm cũng không lỡ nhịp
  let focusIndex = 0;
  let clock = 0;
  let fireworkTimer = 0;
  let disposed = false;
  const tmpPos = new THREE.Vector3();
  const tmpQ = new THREE.Quaternion();
  const tmpE = new THREE.Euler();
  const narrow = () => camera.aspect < 0.8;

  function layout() {
    const n = cards.length;
    cards.forEach((c, i) => {
      if (phase === 'finale') {
        const a = n > 1 ? -0.95 + (1.9 * i) / (n - 1) : 0;
        const R = narrow() ? 3 : 4.4;
        c.target = { pos: new THREE.Vector3(Math.sin(a) * R, 3.25 + Math.cos(a * 2) * 0.25, -1.2 - Math.cos(a) * 0.6), rot: new THREE.Euler(0, -a * 0.6, c.tilt * 0.12), scale: n > 10 ? 0.5 : 0.62, opacity: 1 };
        return;
      }
      const d = i - focusIndex;
      const ad = Math.abs(d);
      const s = Math.sign(d);
      const spread = narrow() ? 0.55 : 1;
      c.target = {
        pos: new THREE.Vector3(d === 0 ? 0 : s * (1.45 + (ad - 1) * 0.85) * spread, d === 0 ? (narrow() ? 3.05 : 2.55) : 2.4 - ad * 0.06, d === 0 ? (narrow() ? 3.4 : 2.45) : 1.9 - Math.min(ad, 4) * 0.5),
        rot: new THREE.Euler(d === 0 ? -0.06 : -0.04, d === 0 ? 0 : -s * Math.min(0.55, 0.3 + ad * 0.06), c.tilt * (d === 0 ? 0.05 : 0.14)),
        scale: d === 0 ? 1 : 0.74,
        opacity: ad > 4 ? 0 : 1,
      };
    });
  }

  function view() {
    const far = narrow() ? 1.55 : 1;
    if (phase === 'closed') { wantPos.set(0, 5 * far, 9.6 * far); wantLook.set(0, 1.1, 0); }
    else if (phase === 'finale') { wantPos.set(0, 3.6, 9.6 * far); wantLook.set(0, 2.5, 0); }
    else if (narrow()) { wantPos.set(0, 3, 8.2); wantLook.set(0, 2.3, 0); } else { wantPos.set(0, 2.75, 7.6); wantLook.set(0, 1.9, 0); }
  }

  function resize() {
    const w = Math.max(1, root.clientWidth);
    const h = Math.max(1, root.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = camera.aspect < 0.8 ? 48 : 40;
    camera.updateProjectionMatrix();
    view();
    if (phase !== 'closed' && phase !== 'opening') layout();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(root);
  resize();

  // Chạm và vuốt
  const ray = new THREE.Raycaster();
  const ptr = new THREE.Vector2();
  let down = null;
  const el = renderer.domElement;
  el.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
  el.addEventListener('pointerup', (e) => {
    if (!down) return;
    const dx = e.clientX - down.x;
    const dy = e.clientY - down.y;
    down = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { onSwipe?.(dx < 0 ? 1 : -1); return; }
    if (Math.hypot(dx, dy) > 12) return;
    const r = el.getBoundingClientRect();
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const hit = ray.intersectObjects([plinth, ...body.children, lid, ...ribbon.children, ...cards.filter((c) => c.mesh.visible).map((c) => c.mesh)], false)[0];
    if (!hit) return;
    if (hit.object.userData.kind === 'card') onCardTap?.(hit.object.userData.index);
    else onBoxTap?.();
  });

  let last = performance.now();
  function frame(now) {
    if (disposed) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    clock += dt;
    const k = 1 - Math.exp(-dt * 3.2);

    if (openStart) {
      const openT = (now - openStart) / 1000;
      ribbonMat.opacity = Math.max(0, 1 - openT / 0.5);
      ribbon.scale.setScalar(1 + openT * 0.5);
      ribbon.visible = ribbonMat.opacity > 0;
      const t = ease(Math.min(1, Math.max(0, (openT - 0.35) / 1.4)));
      hinge.rotation.x = -t * 1.92;
      inner.intensity = t * (24 + Math.sin(clock * 2) * 3);
      halo.material.opacity = Math.min(0.9, t * 1.2) * Math.max(0.15, 1 - Math.max(0, openT - 2.4) / 2);
      if (phase === 'opening' && openT > 1.6) { phase = 'gallery'; view(); layout(); }
    } else {
      // hộp khẽ nhún, mời chạm
      const bob = reduced ? 0 : Math.max(0, Math.sin(clock * 2.2)) * 0.03;
      ribbon.position.y = BASE + H + 0.3 + bob;
      hinge.position.y = BASE + H + bob;
    }

    camPos.lerp(wantPos, k * 0.7);
    camLook.lerp(wantLook, k * 0.7);
    const sway = phase === 'closed' && !reduced ? Math.sin(clock * 0.3) * 0.6 : 0;
    camera.position.set(camPos.x + sway, camPos.y, camPos.z);
    camera.lookAt(camLook);

    for (const c of cards) {
      if (!c.target) continue;
      if (now < c.showAt) continue;
      c.mesh.visible = true;
      const kk = 1 - Math.exp(-dt * 4.2);
      tmpPos.copy(c.target.pos);
      if (!reduced) tmpPos.y += Math.sin(clock * 1.1 + c.tilt * 9) * 0.03;
      c.mesh.position.lerp(tmpPos, kk);
      tmpQ.setFromEuler(c.target.rot);
      c.mesh.quaternion.slerp(tmpQ, kk);
      const s = c.mesh.scale.x + (c.target.scale - c.mesh.scale.x) * kk;
      c.mesh.scale.setScalar(s);
      c.front.opacity += (c.target.opacity - c.front.opacity) * kk;
      c.mesh.visible = c.front.opacity > 0.03;
    }

    for (const g of lanterns) g.rotation.z = reduced ? 0 : Math.sin(clock * 0.8 + g.userData.phase) * 0.04;
    for (const pts of petals) {
      const p = pts.geometry.attributes.position;
      const sp = pts.userData.speed;
      for (let i = 0; i < p.count; i++) {
        let y = p.getY(i) - sp[i] * dt;
        let x = p.getX(i) + Math.sin(clock * 0.9 + i) * dt * 0.25;
        if (y < 0) { y = 10; x = (Math.random() - 0.5) * 18; }
        p.setXY(i, x, y);
      }
      p.needsUpdate = true;
    }
    for (let b = bursts.length - 1; b >= 0; b--) {
      const pts = bursts[b];
      const u = pts.userData;
      u.age += dt;
      const p = pts.geometry.attributes.position;
      for (let i = 0; i < p.count; i++) {
        u.vel[i * 3 + 1] -= u.gravity * dt;
        u.vel[i * 3] *= 0.985; u.vel[i * 3 + 1] *= 0.985; u.vel[i * 3 + 2] *= 0.985;
        p.setXYZ(i, p.getX(i) + u.vel[i * 3] * dt, p.getY(i) + u.vel[i * 3 + 1] * dt, p.getZ(i) + u.vel[i * 3 + 2] * dt);
      }
      p.needsUpdate = true;
      pts.material.opacity = Math.max(0, 1 - u.age / u.life);
      if (u.age >= u.life) { scene.remove(pts); pts.geometry.dispose(); pts.material.dispose(); bursts.splice(b, 1); }
    }
    if (phase === 'finale') {
      fireworkTimer -= dt;
      if (fireworkTimer <= 0) {
        fireworkTimer = 0.7 + Math.random() * 0.6;
        const colours = [0xffd24a, 0xff5a4a, 0xff9ad0, 0x9ad8ff, 0xfff2c0];
        burst(new THREE.Vector3((Math.random() - 0.5) * 10, 6 + Math.random() * 2.5, -6 - Math.random() * 3), colours[Math.floor(Math.random() * colours.length)], 160, 2.8, 2, 0.8);
      }
    }
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  return {
    ready,
    canvas: el,
    get phase() { return phase; },
    open() {
      if (phase !== 'closed') return;
      phase = 'opening';
      openStart = performance.now();
      fountain();
      cards.forEach((c, i) => { c.showAt = openStart + 1100 + i * (reduced ? 20 : 120); c.target = { pos: new THREE.Vector3(0, BASE + H + 0.4, 0.3), rot: new THREE.Euler(-0.3, 0, 0), scale: 0.6, opacity: 1 }; });
    },
    focus(i) {
      focusIndex = Math.max(0, Math.min(cards.length - 1, i));
      if (phase === 'finale') { phase = 'gallery'; view(); }
      if (phase === 'gallery') layout();
    },
    finale() {
      phase = 'finale';
      fireworkTimer = 0;
      view();
      layout();
      burst(new THREE.Vector3(0, BASE + H + 0.6, 0), 0xffd27a, 200, 3.2, 2.2, 1.4);
    },
    dispose() {
      disposed = true;
      observer.disconnect();
      scene.traverse((o) => {
        o.geometry?.dispose();
        for (const m of [o.material].flat()) if (m) { m.map?.dispose(); m.dispose(); }
      });
      renderer.dispose();
      el.remove();
    },
  };
}
