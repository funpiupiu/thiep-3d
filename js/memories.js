// Cuộn ký ức: dây đèn treo ảnh, lơ lửng phía trên thiệp. Chỉ dựng khi người nhận mở xem.
import * as THREE from 'three';
import { SERIF } from './art.js';

export const MAX_MEMORIES = 8;
const GAP = 4.3;
const HIGH = 24; // cao hẳn khỏi thiệp để hai cảnh không lẫn nhau
const PW = 3;
const PH = 3.6;

function polaroid(img, caption) {
  const c = document.createElement('canvas');
  c.width = 700;
  c.height = 840;
  const g = c.getContext('2d');
  g.fillStyle = '#fffcf4';
  g.fillRect(0, 0, 700, 840);
  const [x, y, w, h] = [38, 38, 624, 640];
  const k = Math.max(w / img.width, h / img.height);
  const sw = w / k;
  const sh = h / k;
  // ảnh dọc: ưu tiên phần trên, nơi thường có gương mặt
  g.drawImage(img, (img.width - sw) / 2, (img.height - sh) * 0.35, sw, sh, x, y, w, h);
  g.strokeStyle = 'rgba(60, 40, 20, .18)';
  g.lineWidth = 2;
  g.strokeRect(x, y, w, h);
  if (caption) {
    g.fillStyle = '#4a3322';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    let size = 50;
    do { g.font = `italic 700 ${size}px ${SERIF}`; size -= 2; } while (g.measureText(caption).width > 620 && size > 22);
    g.fillText(caption, 350, 758);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255, 246, 214, 1)');
  r.addColorStop(0.25, 'rgba(255, 214, 140, .55)');
  r.addColorStop(1, 'rgba(255, 190, 100, 0)');
  g.fillStyle = r;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

const sag = (x) => HIGH + 0.16 * Math.cos((x / GAP) * Math.PI * 2) + 0.12;

export function buildMemories(photos) {
  const group = new THREE.Group();
  const own = [];
  const keep = (o) => { own.push(o); return o; };
  const start = -GAP * 1.5;
  const end = (photos.length + 0.5) * GAP;
  const curve = new THREE.CatmullRomCurve3(Array.from({ length: 60 }, (_, i) => { const x = start + ((end - start) * i) / 59; return new THREE.Vector3(x, sag(x), -0.14); }));
  group.add(new THREE.Mesh(keep(new THREE.TubeGeometry(curve, 160, 0.025, 6)), keep(new THREE.MeshBasicMaterial({ color: '#c9a56a', fog: false }))));

  // màn đêm ấm phía sau, tan dần ở mép dưới
  const sky = document.createElement('canvas');
  sky.width = 256;
  sky.height = 256;
  const g = sky.getContext('2d');
  const warm = g.createRadialGradient(128, 118, 8, 128, 118, 150);
  warm.addColorStop(0, '#6b3d2c');
  warm.addColorStop(0.5, '#3d211b');
  warm.addColorStop(1, '#1d0f10');
  g.fillStyle = warm;
  g.fillRect(0, 0, 256, 256);
  g.globalCompositeOperation = 'destination-out';
  const fadeOut = g.createLinearGradient(0, 190, 0, 256);
  fadeOut.addColorStop(0, 'rgba(0,0,0,0)');
  fadeOut.addColorStop(1, '#000');
  g.fillStyle = fadeOut;
  g.fillRect(0, 190, 256, 66);
  const skyMap = keep(new THREE.CanvasTexture(sky));
  skyMap.colorSpace = THREE.SRGBColorSpace;
  const night = new THREE.Mesh(keep(new THREE.PlaneGeometry(end - start + 60, 46)), keep(new THREE.MeshBasicMaterial({ map: skyMap, transparent: true, fog: false, depthWrite: false })));
  night.position.set((start + end) / 2, HIGH - 2, -13);
  night.renderOrder = -1;
  group.add(night);

  const glow = keep(glowTexture());
  const lamp = (x, y, z, size, opacity, colour) => {
    const s = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: glow, color: colour, transparent: true, opacity, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })));
    s.position.set(x, y, z);
    s.scale.setScalar(size);
    group.add(s);
    return { s, opacity, phase: Math.random() * 6 };
  };
  const lamps = [];
  for (let x = start; x < end; x += GAP / 4) lamps.push(lamp(x + 0.4, sag(x + 0.4) - 0.08, -0.1, 0.5, 0.95, '#ffe2a6'));
  // đốm sáng mờ phía sau
  for (let i = 0; i < 34; i++) lamps.push(lamp(start + Math.random() * (end - start), HIGH - 6 + Math.random() * 9, -3 - Math.random() * 7, 0.5 + Math.random() * 1.6, 0.1 + Math.random() * 0.16, i % 3 ? '#ffc27a' : '#ff9d8a'));

  const plane = keep(new THREE.PlaneGeometry(PW, PH));
  const back = keep(new THREE.MeshBasicMaterial({ color: '#e9dfcc', side: THREE.BackSide, fog: false }));
  const peg = keep(new THREE.BoxGeometry(0.13, 0.46, 0.12));
  const wood = keep(new THREE.MeshBasicMaterial({ color: '#b98b52', fog: false }));
  const hung = photos.map(({ img, caption }, i) => {
    const hang = new THREE.Group();
    hang.position.set(i * GAP, sag(i * GAP), 0.06);
    const map = keep(polaroid(img, caption));
    const front = new THREE.Mesh(plane, keep(new THREE.MeshBasicMaterial({ map, fog: false })));
    front.position.y = -PH / 2 + 0.06;
    const rear = new THREE.Mesh(plane, back);
    rear.position.copy(front.position);
    const clip = new THREE.Mesh(peg, wood);
    clip.position.set(0, 0, 0.06);
    hang.add(front, rear, clip);
    group.add(hang);
    return { hang, front, tilt: (i % 2 ? 1 : -1) * 0.025 };
  });

  return {
    group,
    count: photos.length,
    // Máy quay đứng trước ảnh thứ i, vừa khung cả màn ngang lẫn dọc.
    spot(i, camera) {
      const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const far = Math.max(5.6, PH / 0.6 / (2 * half), PW / 0.8 / (2 * half * camera.aspect));
      const target = new THREE.Vector3(i * GAP, HIGH - PH / 2 - (camera.aspect < 0.85 ? 0.3 : 0.25), 0);
      return { target, pos: target.clone().add(new THREE.Vector3(far * 0.07, far * 0.12, far)) };
    },
    update(now, focus) {
      hung.forEach(({ hang, front, tilt }, i) => {
        hang.rotation.z = tilt + Math.sin(now / 1500 + i * 1.9) * 0.018;
        hang.rotation.y = Math.sin(now / 2300 + i) * 0.05;
        // ảnh đang xem sáng rõ, ảnh bên cạnh lùi vào tối
        const want = i === focus ? 1 : 0.42;
        const shade = front.material.color.r + (want - front.material.color.r) * 0.05;
        front.material.color.setScalar(shade);
      });
      for (const l of lamps) l.s.material.opacity = l.opacity * (0.82 + Math.sin(now / 700 + l.phase) * 0.18);
    },
    dispose() {
      group.removeFromParent();
      for (const o of own) o.dispose();
    },
  };
}
