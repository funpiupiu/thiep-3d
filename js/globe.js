// Quả cầu tuyết cho thiệp Noel: chạm hoặc lắc điện thoại, tuyết bay tung rồi tụ lại thành lời chúc.
import { el } from './util.js';

export const GLOBE_LINES = ['Giáng Sinh an lành', 'Mãi bình an nhé', 'Yêu thương đầy nhà', 'Ước gì được nấy', 'Ấm áp cả mùa đông'];
export const globeText = (card, pick = Math.random) => (String(card.globeText || '').trim().slice(0, 60) || GLOBE_LINES[Math.floor(pick() * GLOBE_LINES.length)]);

// Chia chữ thành tối đa 3 dòng vừa bề ngang.
export function wrapWords(text, fits) {
  const lines = [];
  let cur = '';
  for (const w of text.split(/\s+/).filter(Boolean)) {
    const next = cur ? `${cur} ${w}` : w;
    if (cur && !fits(next)) { lines.push(cur); cur = w; } else cur = next;
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 3);
}

const W = 300, H = 360, CX = 150, CY = 150, RAD = 128;
const FONT = '"Playfair Display", Georgia, serif';
const SANS = '"Be Vietnam Pro", system-ui, sans-serif';

// Điểm mục tiêu cho từng bông tuyết: lấy mẫu các điểm có chữ.
function textPoints(text) {
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  let size = 40;
  let lines;
  for (; size > 20; size -= 2) {
    g.font = `800 ${size}px ${SANS}`;
    lines = wrapWords(text, (s) => g.measureText(s).width < RAD * 1.6);
    if (lines.every((l) => g.measureText(l).width < RAD * 1.6) && lines.length * size * 1.15 < RAD * 0.95) break;
  }
  g.fillStyle = '#000';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  lines.forEach((l, i) => g.fillText(l, CX, CY - 38 + (i - (lines.length - 1) / 2) * size * 1.15));
  const data = g.getImageData(0, 0, W, H).data;
  const pts = [];
  const gap = size > 30 ? 3 : 2;
  for (let y = 0; y < H; y += gap) for (let x = 0; x < W; x += gap) if (data[(y * W + x) * 4 + 3] > 128) pts.push([x, y]);
  for (let i = pts.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pts[i], pts[j]] = [pts[j], pts[i]]; }
  return pts.slice(0, 1500);
}

function miniScene(g, theme) {
  g.save();
  g.beginPath();
  g.arc(CX, CY, RAD, 0, Math.PI * 2);
  g.clip();
  const sky = g.createLinearGradient(0, CY - RAD, 0, CY + RAD);
  sky.addColorStop(0, '#1c2a5a');
  sky.addColorStop(1, '#5a7ab0');
  g.fillStyle = sky;
  g.fillRect(0, 0, W, H);
  g.fillStyle = '#f4f8fd';
  g.beginPath(); g.ellipse(CX, CY + RAD * 0.92, RAD * 1.2, RAD * 0.42, 0, 0, Math.PI * 2); g.fill();
  const church = theme === 'xmasChurch' || theme === 'xmasNativity';
  if (church) {
    g.fillStyle = '#f6ecd8';
    g.fillRect(CX - 34, CY + 40, 68, 56);
    g.fillRect(CX - 12, CY + 2, 24, 44);
    g.fillStyle = '#3a5a8a';
    g.beginPath(); g.moveTo(CX - 42, CY + 42); g.lineTo(CX, CY + 16); g.lineTo(CX + 42, CY + 42); g.fill();
    g.beginPath(); g.moveTo(CX - 16, CY + 4); g.lineTo(CX, CY - 26); g.lineTo(CX + 16, CY + 4); g.fill();
    g.fillStyle = '#f0c040';
    g.fillRect(CX - 2, CY - 42, 4, 18); g.fillRect(CX - 7, CY - 36, 14, 4);
    g.fillStyle = '#ffd877';
    g.beginPath(); g.arc(CX, CY + 82, 10, Math.PI, 0); g.fillRect(CX - 10, CY + 82, 20, 14); g.fill();
    g.beginPath(); g.arc(CX, CY + 58, 8, 0, Math.PI * 2); g.fill();
  } else {
    g.fillStyle = '#c0623c';
    g.fillRect(CX + 6, CY + 52, 56, 42);
    g.fillStyle = '#2e4a66';
    g.beginPath(); g.moveTo(CX, CY + 54); g.lineTo(CX + 34, CY + 26); g.lineTo(CX + 68, CY + 54); g.fill();
    g.fillStyle = '#ffd877';
    g.fillRect(CX + 16, CY + 62, 14, 12); g.fillRect(CX + 38, CY + 62, 14, 12);
    for (let k = 0; k < 4; k++) {
      g.fillStyle = k % 2 ? '#2a6a44' : '#3f8f58';
      const y = CY + 90 - k * 22, w = 40 - k * 8;
      g.beginPath(); g.moveTo(CX - 40 - w, y); g.lineTo(CX - 40, y - 34); g.lineTo(CX - 40 + w, y); g.fill();
    }
    g.fillStyle = '#ffd24a';
    g.beginPath(); g.arc(CX - 40, CY + 4, 6, 0, Math.PI * 2); g.fill();
  }
  g.restore();
}

function glass(g) {
  const shine = g.createRadialGradient(CX - 50, CY - 60, 10, CX, CY, RAD);
  shine.addColorStop(0, 'rgba(255,255,255,.35)');
  shine.addColorStop(0.5, 'rgba(255,255,255,.05)');
  shine.addColorStop(1, 'rgba(255,255,255,.18)');
  g.fillStyle = shine;
  g.beginPath(); g.arc(CX, CY, RAD, 0, Math.PI * 2); g.fill();
  g.strokeStyle = 'rgba(255,255,255,.75)';
  g.lineWidth = 3;
  g.stroke();
  g.strokeStyle = 'rgba(255,255,255,.6)';
  g.lineWidth = 6;
  g.beginPath(); g.arc(CX, CY, RAD - 16, Math.PI * 1.1, Math.PI * 1.35); g.stroke();
}

function base(g, to, accent) {
  const wood = g.createLinearGradient(0, CY + RAD - 10, 0, H);
  wood.addColorStop(0, '#8a5a36');
  wood.addColorStop(1, '#5e3a22');
  g.fillStyle = wood;
  g.beginPath();
  g.moveTo(CX - RAD * 0.86, CY + RAD - 24);
  g.lineTo(CX + RAD * 0.86, CY + RAD - 24);
  g.lineTo(CX + RAD + 6, H - 6);
  g.lineTo(CX - RAD - 6, H - 6);
  g.closePath();
  g.fill();
  g.fillStyle = accent;
  g.fillRect(CX - 86, H - 58, 172, 34);
  g.fillStyle = '#ffe9a8';
  g.font = `italic 700 17px ${FONT}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(to ? `Gửi ${to}`.slice(0, 22) : 'Giáng Sinh', CX, H - 41);
}

export function globeDialog({ card, accent = '#8a2430', onShake, onClose }) {
  const text = globeText(card);
  const canvas = el('canvas', { width: W * 2, height: H * 2, className: 'globe-canvas' });
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'Quả cầu tuyết, chạm để lắc');
  const said = el('p', { className: 'said', role: 'status' });
  const hint = el('p', { className: 'hint', textContent: 'Chạm vào quả cầu, hoặc lắc nhẹ điện thoại' });
  const close = el('button', { type: 'button', className: 'primary', textContent: 'Để sau' });
  const dialog = el('dialog', { className: 'letter globe' }, el('h2', { textContent: 'Quả cầu tuyết' }), hint, canvas, said, close);
  const g = canvas.getContext('2d');
  g.scale(2, 2);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let targets = [];
  let flakes = [];
  let phase = 'rest';
  let since = 0;
  let raf = 0;
  const inside = () => { const a = Math.random() * Math.PI * 2, d = Math.sqrt(Math.random()) * (RAD - 12); return [CX + Math.cos(a) * d, CY + Math.sin(a) * d]; };
  function seed() {
    targets = textPoints(text);
    flakes = targets.map(([tx, ty]) => ({ x: CX + (Math.random() - 0.5) * RAD * 1.6, y: CY + RAD * 0.7 + Math.random() * 20, vx: 0, vy: 0, tx, ty, r: 1.5 + Math.random() * 0.8 }));
    for (let i = 0; i < 120; i++) { const [x] = inside(); flakes.push({ x, y: CY + RAD * 0.75 + Math.random() * 14, vx: 0, vy: 0, tx: null, r: 1 + Math.random() * 1.4 }); }
  }
  function shake() {
    if (!flakes.length) seed();
    phase = 'storm';
    since = performance.now();
    dialog.classList.remove('wobble');
    void dialog.offsetWidth;
    dialog.classList.add('wobble');
    for (const f of flakes) { f.vx = (Math.random() - 0.5) * 9; f.vy = -4 - Math.random() * 7; }
    said.textContent = '';
    hint.textContent = 'Tuyết đang bay…';
    onShake?.();
    if (still) {
      for (const f of flakes) if (f.tx !== null) { f.x = f.tx; f.y = f.ty; }
      settle();
      draw();
      return;
    }
    if (!raf) raf = requestAnimationFrame(frame);
  }
  function settle() {
    phase = 'word';
    said.textContent = text;
    hint.textContent = 'Chạm lần nữa để lắc lại';
    close.textContent = 'Xong';
  }
  function frame(now) {
    raf = 0;
    const t = (now - since) / 1000;
    if (phase === 'storm' && t > 1.7) phase = 'gather';
    for (const f of flakes) {
      if (phase === 'storm' || f.tx === null) {
        f.vy += 0.16;
        f.vx += Math.sin(now / 300 + f.r * 9) * 0.05;
        f.vx *= 0.97; f.vy *= 0.97;
        f.x += f.vx; f.y += f.vy;
        const dx = f.x - CX, dy = f.y - CY, d = Math.hypot(dx, dy);
        if (d > RAD - 6) { f.x = CX + (dx / d) * (RAD - 6); f.y = CY + (dy / d) * (RAD - 6); f.vx *= -0.4; f.vy *= -0.4; }
      } else {
        const k = phase === 'gather' ? Math.min(0.12, 0.02 + (t - 1.7) * 0.05) : 0.2;
        f.x += (f.tx - f.x) * k;
        f.y += (f.ty - f.y) * k;
      }
    }
    if (phase === 'gather' && t > 3.6) settle();
    draw();
    if (dialog.open && phase !== 'word') raf = requestAnimationFrame(frame);
  }
  function draw() {
    g.clearRect(0, 0, W, H);
    base(g, card.to?.trim(), accent);
    miniScene(g, card.theme);
    g.save();
    g.beginPath(); g.arc(CX, CY, RAD, 0, Math.PI * 2); g.clip();
    for (const f of flakes) {
      g.fillStyle = f.tx !== null && phase !== 'storm' ? '#fffbe6' : 'rgba(255,255,255,.9)';
      g.beginPath(); g.arc(f.x, f.y, f.r, 0, Math.PI * 2); g.fill();
    }
    g.restore();
    glass(g);
  }
  canvas.addEventListener('click', shake);
  // lắc máy: iPhone cần xin quyền ngay trong lần chạm đầu
  let asked = false;
  const motion = (e) => {
    const a = e.accelerationIncludingGravity || e.acceleration;
    if (!a || !dialog.open) return;
    const m = Math.hypot(a.x || 0, a.y || 0, a.z || 0);
    if (m > 22 && performance.now() - since > 1200) shake();
  };
  canvas.addEventListener('pointerdown', () => {
    if (asked) return;
    asked = true;
    if (typeof DeviceMotionEvent?.requestPermission === 'function') DeviceMotionEvent.requestPermission().then((s) => { if (s === 'granted') addEventListener('devicemotion', motion); }).catch(() => {});
    else addEventListener('devicemotion', motion);
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => { cancelAnimationFrame(raf); raf = 0; removeEventListener('devicemotion', motion); onClose?.(phase === 'word'); });
  dialog.present = () => {
    dialog.showModal();
    if (!flakes.length) seed();
    draw();
    close.textContent = 'Để sau';
  };
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  return dialog;
}
