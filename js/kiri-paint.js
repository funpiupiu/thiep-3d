// Kirigami in màu: tô màu và hoạ tiết lên chính các khối của tờ giấy (vẫn một tờ liền mạch).
// Mỗi khối có paint: { style, body, crown, top, trim, snow, flowers }. Cùng một tranh dùng cho web và bản in.
import { riserOutline, treadOutline } from './kiri.js';
import { canvas } from './art.js';

export const PX = 150; // điểm ảnh mỗi đơn vị thiệp
const RAINBOW = ['#e8403a', '#f0c040', '#3a7ad8', '#4ab870', '#a858d0', '#ff8a3a'];
let seed = 1;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const shade = (hex, k) => {
  const n = parseInt(hex.slice(1), 16);
  const f = (c) => Math.max(0, Math.min(255, Math.round(c * (1 + k))));
  return `#${[(n >> 16) & 255, (n >> 8) & 255, n & 255].map(f).map((c) => c.toString(16).padStart(2, '0')).join('')}`;
};

// Vẽ trong hệ toạ độ thân khối: u (x thiệp), v (độ cao, hướng lên).
function frame(w, h, x0) {
  const [c, g] = canvas(Math.max(2, Math.round(w * PX)), Math.max(2, Math.round(h * PX)));
  g.setTransform(PX, 0, 0, -PX, -x0 * PX, h * PX);
  g.lineJoin = g.lineCap = 'round';
  return [c, g];
}
const trace = (g, pts) => { g.beginPath(); pts.forEach(([u, v], i) => (i ? g.lineTo(u, v) : g.moveTo(u, v))); g.closePath(); };

export function paintRiser(all, i) {
  const st = all[i];
  const p = st.paint || {};
  seed = 11 + i * 97;
  const w = st.x1 - st.x0, h = st.top;
  const [c, g] = frame(w, h, st.x0);
  const outline = riserOutline(all, i);
  g.save();
  trace(g, outline);
  g.clip();
  // thân: chuyển màu nhẹ từ chân lên mái
  const body = p.body || '#fbf8f1';
  const grad = g.createLinearGradient(0, 0, 0, st.H);
  grad.addColorStop(0, shade(body, -0.1));
  grad.addColorStop(1, shade(body, 0.04));
  g.fillStyle = grad;
  g.fillRect(st.x0, 0, w, st.H + 0.001);
  pattern(g, st, p);
  decorate(g, st, p, 'body');
  // mái / chóp / ngọn cây
  if (st.top > st.H + 0.01) {
    g.save();
    g.beginPath();
    g.rect(st.x0, st.H, w, h - st.H + 0.01);
    g.clip();
    crown(g, st, p);
    g.restore();
    decorate(g, st, p, 'top');
  }
  // mép mái và chân tường
  if (p.trim) {
    g.fillStyle = p.trim;
    g.fillRect(st.x0, st.H - 0.06, w, 0.06);
    g.fillRect(st.x0, 0, w, 0.07);
  }
  // khung cửa sổ quanh các lỗ khoét
  for (const hl of st.holes) {
    g.strokeStyle = p.trim || shade(body, -0.35);
    g.lineWidth = 0.07;
    trace(g, hl);
    g.stroke();
    const low = Math.min(...hl.map(([, v]) => v)), lo = Math.min(...hl.map(([u]) => u)), hi = Math.max(...hl.map(([u]) => u));
    if (hi - lo > 0.2) { g.fillStyle = p.trim || shade(body, -0.3); g.fillRect(lo - 0.04, low - 0.07, hi - lo + 0.08, 0.05); }
  }
  g.restore();
  return c;
}

function pattern(g, st, p) {
  const w = st.x1 - st.x0;
  g.save();
  switch (p.style) {
    case 'stone':
      g.strokeStyle = 'rgba(120,90,60,.18)';
      g.lineWidth = 0.012;
      for (let v = 0.2, r = 0; v < st.H; v += 0.2, r++) {
        g.beginPath(); g.moveTo(st.x0, v); g.lineTo(st.x1, v); g.stroke();
        for (let u = st.x0 + (r % 2) * 0.2; u < st.x1; u += 0.4) { g.beginPath(); g.moveTo(u, v - 0.2); g.lineTo(u, v); g.stroke(); }
      }
      break;
    case 'brick':
      for (let v = 0.06, r = 0; v < st.H; v += 0.12, r++) for (let u = st.x0 - (r % 2) * 0.11; u < st.x1; u += 0.22) {
        g.fillStyle = `rgba(255,255,255,${0.05 + rand() * 0.06})`;
        g.fillRect(u + 0.01, v + 0.01, 0.2, 0.1);
      }
      break;
    case 'wood':
      g.strokeStyle = 'rgba(70,40,20,.28)';
      g.lineWidth = 0.02;
      for (let u = st.x0 + 0.12; u < st.x1; u += 0.14) { g.beginPath(); g.moveTo(u, 0); g.lineTo(u, st.H); g.stroke(); }
      break;
    case 'hedge':
      for (let k = 0; k < w * 18; k++) { g.fillStyle = ['#2f8a4f', '#3fa060', '#256e3e'][k % 3]; g.beginPath(); g.arc(st.x0 + rand() * w, rand() * st.H, 0.06 + rand() * 0.05, 0, 7); g.fill(); }
      if (p.snow) { g.fillStyle = '#ffffff'; g.fillRect(st.x0, st.H - 0.12, w, 0.12); }
      break;
    case 'pot':
      g.fillStyle = shade(p.body, -0.25);
      for (let u = st.x0; u < st.x1; u += 0.3) g.fillRect(u, st.H * 0.45, 0.15, 0.06);
      break;
    case 'lacquer':
      g.strokeStyle = p.trim || '#f0c040';
      g.lineWidth = 0.025;
      g.strokeRect(st.x0 + 0.08, 0.1, w - 0.16, st.H - 0.22);
      break;
    case 'pastel':
      for (let k = 0; k < w * 6; k++) { g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.arc(st.x0 + rand() * w, rand() * st.H, 0.03 + rand() * 0.03, 0, 7); g.fill(); }
      break;
    default:
  }
  g.restore();
}

function crown(g, st, p) {
  const w = st.x1 - st.x0;
  const col = p.crown || '#3f62b0';
  const grad = g.createLinearGradient(0, st.H, 0, st.top);
  grad.addColorStop(0, shade(col, -0.12));
  grad.addColorStop(1, shade(col, 0.12));
  g.fillStyle = grad;
  g.fillRect(st.x0, st.H, w, st.top - st.H + 0.01);
  if (p.style === 'pine' || p.tree === 'pine') {
    // tầng lá, quả châu, tuyết
    for (let k = 0; k < 40 * w; k++) { g.fillStyle = 'rgba(0,40,20,.18)'; g.beginPath(); g.arc(st.x0 + rand() * w, st.H + rand() * (st.top - st.H), 0.05, 0, 7); g.fill(); }
    for (let k = 0; k < 14 * w; k++) { g.fillStyle = RAINBOW[k % RAINBOW.length]; g.beginPath(); g.arc(st.x0 + rand() * w, st.H + 0.2 + rand() * (st.top - st.H - 0.5), 0.045, 0, 7); g.fill(); }
    g.fillStyle = '#ffd24a';
    for (const c of st.crown) { const tip = c.reduce((a, b) => (b[1] > a[1] ? b : a)); star(g, tip[0], tip[1] - 0.1, 0.11); }
  } else if (p.flowers) {
    // tán hoa: thân cây nâu, hoa nhiều lớp
    g.fillStyle = '#6a3e22';
    for (const c of st.crown) { const xs = c.map(([u]) => u); const m = (Math.min(...xs) + Math.max(...xs)) / 2; g.fillRect(m - 0.05, st.H, 0.1, (st.top - st.H) * 0.5); }
    for (let k = 0; k < 120 * w; k++) {
      const u = st.x0 + rand() * w, v = st.H + 0.3 + rand() * (st.top - st.H - 0.3);
      g.fillStyle = p.flowers[k % p.flowers.length];
      for (let q = 0; q < 5; q++) { g.beginPath(); g.arc(u + Math.cos(q * 1.26) * 0.035, v + Math.sin(q * 1.26) * 0.035, 0.03, 0, 7); g.fill(); }
      g.fillStyle = '#fff3b0'; g.beginPath(); g.arc(u, v, 0.015, 0, 7); g.fill();
    }
  } else {
    // mái ngói: các hàng ngói song song
    g.strokeStyle = 'rgba(0,0,0,.16)';
    g.lineWidth = 0.02;
    for (let v = st.H + 0.12; v < st.top; v += 0.12) { g.beginPath(); g.moveTo(st.x0, v); g.lineTo(st.x1, v); g.stroke(); }
    if (p.gold) {
      // chóp vàng, thánh giá vàng ở phần cao nhất
      g.fillStyle = p.gold;
      g.fillRect(st.x0, st.top - 0.42, w, 0.43);
    }
  }
  if (p.snow) {
    // tuyết phủ theo mép trên của mái
    g.strokeStyle = '#ffffff';
    g.lineWidth = 0.13;
    for (const c of st.crown) { g.beginPath(); c.forEach(([u, v], k) => (k ? g.lineTo(u, v) : g.moveTo(u, v))); g.stroke(); }
  }
  if (p.ridge) {
    g.strokeStyle = p.ridge;
    g.lineWidth = 0.06;
    for (const c of st.crown) { g.beginPath(); c.forEach(([u, v], k) => (k ? g.lineTo(u, v) : g.moveTo(u, v))); g.stroke(); }
  }
}

function star(g, x, y, r) {
  g.beginPath();
  for (let k = 0; k < 10; k++) { const a = Math.PI / 2 + (k * Math.PI) / 5, d = k % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); }
  g.closePath();
  g.fill();
}

// Đoạn ngang (u, t): nhìn từ trên xuống là mái bằng / mặt đất.
export function paintTread(all, i) {
  const st = all[i];
  const p = st.paint || {};
  seed = 31 + i * 53;
  const w = st.x1 - st.x0;
  const [c, g] = frame(w, st.L, st.x0);
  trace(g, treadOutline(all, i));
  g.clip();
  const col = p.top || (p.snow ? '#ffffff' : shade(p.crown || p.body || '#fbf8f1', 0.05));
  g.fillStyle = col;
  g.fillRect(st.x0, 0, w, st.L);
  g.fillStyle = 'rgba(0,0,0,.06)';
  for (let k = 0; k < 30 * w; k++) { g.beginPath(); g.arc(st.x0 + rand() * w, rand() * st.L, 0.03, 0, 7); g.fill(); }
  return c;
}

// ---------- Trang trí chi tiết vẽ lên khối ----------
const FONT = '"Playfair Display", Georgia, serif';
function label(g, text, u, v, size, color, weight = '700') {
  g.save();
  g.translate(u, v);
  g.scale(1, -1);
  g.fillStyle = color;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `${weight} ${size}px ${FONT}`;
  g.fillText(text, 0, 0);
  g.restore();
}
const box = (g, u, v, w, h, r, color) => { g.fillStyle = color; g.beginPath(); g.roundRect(u, v, w, h, r); g.fill(); };
const bulb = (g, u, v, r, color) => {
  const rg = g.createRadialGradient(u, v, 0, u, v, r * 3);
  rg.addColorStop(0, 'rgba(255,240,180,.75)');
  rg.addColorStop(1, 'rgba(255,240,180,0)');
  g.fillStyle = rg;
  g.fillRect(u - r * 3, v - r * 3, r * 6, r * 6);
  g.fillStyle = color;
  g.beginPath(); g.arc(u, v, r, 0, 7); g.fill();
};
// dọc theo một đường gấp khúc, mỗi bước đặt một điểm
function along(pts, step, fn) {
  let n = 0;
  for (let k = 1; k < pts.length; k++) {
    const [x0, y0] = pts[k - 1], [x1, y1] = pts[k], len = Math.hypot(x1 - x0, y1 - y0);
    for (let t = 0; t < len; t += step) fn(x0 + ((x1 - x0) * t) / len, y0 + ((y1 - y0) * t) / len, n++);
  }
}

export function decorate(g, st, p, phase) {
  for (const d of p.deco || []) {
    if (phase === 'body') {
      if (d.t === 'sign') { box(g, d.u - d.w / 2, d.v - d.h / 2, d.w, d.h, 0.04, d.bg || '#2a5aa8'); g.strokeStyle = d.edge || '#f0c040'; g.lineWidth = 0.025; g.strokeRect(d.u - d.w / 2 + 0.03, d.v - d.h / 2 + 0.03, d.w - 0.06, d.h - 0.06); label(g, d.text, d.u, d.v - 0.005, d.h * 0.55, d.fg || '#fff3d0'); }
      if (d.t === 'awning') {
        const n = Math.max(3, Math.round((d.u1 - d.u0) / 0.12));
        const sw = (d.u1 - d.u0) / n;
        for (let k = 0; k < n; k++) { g.fillStyle = (d.colors || ['#e8403a', '#ffffff'])[k % 2]; g.fillRect(d.u0 + k * sw, d.v - d.h, sw, d.h); g.beginPath(); g.arc(d.u0 + k * sw + sw / 2, d.v - d.h, sw / 2, Math.PI, 0); g.fill(); }
      }
      if (d.t === 'door') {
        box(g, d.u - d.w / 2, d.v, d.w, d.h - d.w / 2, 0.01, d.color || '#7a3a22');
        g.fillStyle = d.color || '#7a3a22'; g.beginPath(); g.arc(d.u, d.v + d.h - d.w / 2, d.w / 2, 0, Math.PI); g.fill();
        g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 0.015; g.beginPath(); g.moveTo(d.u, d.v); g.lineTo(d.u, d.v + d.h); g.stroke();
        g.fillStyle = '#f0c040'; g.beginPath(); g.arc(d.u + d.w * 0.28, d.v + d.h * 0.45, 0.025, 0, 7); g.fill();
      }
      if (d.t === 'wreath') {
        for (let k = 0; k < 18; k++) { const a = (k / 18) * Math.PI * 2; g.fillStyle = k % 2 ? '#2f7a45' : '#3f9a5a'; g.beginPath(); g.ellipse(d.u + Math.cos(a) * d.r, d.v + Math.sin(a) * d.r, d.r * 0.42, d.r * 0.26, a, 0, 7); g.fill(); }
        for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2 + 0.3; g.fillStyle = '#e8303a'; g.beginPath(); g.arc(d.u + Math.cos(a) * d.r, d.v + Math.sin(a) * d.r, d.r * 0.14, 0, 7); g.fill(); }
        g.fillStyle = '#d42a2a'; g.beginPath(); g.ellipse(d.u - d.r * 0.3, d.v - d.r, d.r * 0.32, d.r * 0.18, 0.5, 0, 7); g.ellipse(d.u + d.r * 0.3, d.v - d.r, d.r * 0.32, d.r * 0.18, -0.5, 0, 7); g.fill();
      }
      if (d.t === 'garland') {
        const v = d.v ?? st.H - 0.1, span = 0.4;
        g.strokeStyle = '#2f7a45'; g.lineWidth = 0.06;
        for (let u = st.x0; u < st.x1 - 0.01; u += span) { g.beginPath(); g.moveTo(u, v); g.quadraticCurveTo(u + span / 2, v - 0.16, Math.min(st.x1, u + span), v); g.stroke(); }
        for (let u = st.x0 + span / 2; u < st.x1; u += span) bulb(g, u, v - 0.08, 0.03, RAINBOW[Math.round(u * 7) % RAINBOW.length]);
      }
      if (d.t === 'boxes') { box(g, d.u - d.w / 2, d.v - 0.08, d.w, 0.08, 0.01, '#7a4a22'); for (let k = 0; k < d.w * 26; k++) { g.fillStyle = ['#e8403a', '#ffd24a', '#f48fb1', '#ffffff'][k % 4]; g.beginPath(); g.arc(d.u - d.w / 2 + 0.02 + rand() * (d.w - 0.04), d.v + rand() * 0.06, 0.022, 0, 7); g.fill(); } }
      if (d.t === 'banner') { box(g, d.u - d.w / 2, d.v, d.w, d.h, 0.02, d.bg || '#c8202a'); g.strokeStyle = '#f0c040'; g.lineWidth = 0.02; g.strokeRect(d.u - d.w / 2 + 0.025, d.v + 0.025, d.w - 0.05, d.h - 0.05); (d.words || [...d.text]).forEach((ch, k, all) => label(g, ch, d.u, d.v + d.h - (k + 0.55) * (d.h / all.length), Math.min(d.w * (d.words ? 0.32 : 0.7), (d.h / all.length) * 0.7), '#ffe27a')); }
      if (d.t === 'lanterns') {
        g.strokeStyle = 'rgba(60,30,20,.7)'; g.lineWidth = 0.015; g.beginPath(); g.moveTo(d.u0, d.v); g.quadraticCurveTo((d.u0 + d.u1) / 2, d.v - 0.12, d.u1, d.v); g.stroke();
        for (let k = 0; k < d.n; k++) {
          const t = (k + 0.5) / d.n, u = d.u0 + (d.u1 - d.u0) * t, v = d.v - 0.12 * 4 * t * (1 - t) * 1 - 0.1;
          bulb(g, u, v, 0.001, '#fff');
          g.fillStyle = (d.colors || ['#e8303a', '#f0a020', '#e8303a', '#d84aa0'])[k % (d.colors?.length || 4)];
          g.beginPath(); g.ellipse(u, v, 0.07, 0.085, 0, 0, 7); g.fill();
          g.fillStyle = '#f0c040'; g.fillRect(u - 0.04, v + 0.07, 0.08, 0.025); g.fillRect(u - 0.04, v - 0.095, 0.08, 0.025);
        }
      }
      if (d.t === 'clock') { g.fillStyle = '#fffaf0'; g.beginPath(); g.arc(d.u, d.v, d.r, 0, 7); g.fill(); g.strokeStyle = '#3a2a22'; g.lineWidth = d.r * 0.12; g.stroke(); g.lineWidth = d.r * 0.1; g.beginPath(); g.moveTo(d.u, d.v); g.lineTo(d.u, d.v + d.r * 0.65); g.moveTo(d.u, d.v); g.lineTo(d.u + d.r * 0.45, d.v); g.stroke(); }
      if (d.t === 'balcony') { g.fillStyle = d.color || '#5a3a22'; g.fillRect(d.u0, d.v, d.u1 - d.u0, 0.035); g.fillRect(d.u0, d.v + 0.2, d.u1 - d.u0, 0.03); for (let u = d.u0; u <= d.u1 + 0.001; u += 0.08) g.fillRect(u - 0.01, d.v, 0.02, 0.2); }
      if (d.t === 'gifts') { let u = st.x0 + 0.05; let k = 0; while (u < st.x1 - 0.18) { const w = 0.14 + rand() * 0.1, h = 0.12 + rand() * 0.14; box(g, u, 0.02, w, h, 0.01, RAINBOW[k % RAINBOW.length]); g.fillStyle = '#fff3d0'; g.fillRect(u + w / 2 - 0.012, 0.02, 0.024, h); g.fillRect(u, 0.02 + h / 2 - 0.012, w, 0.024); u += w + 0.03; k++; } }
      if (d.t === 'text') label(g, d.text, d.u, d.v, d.size || 0.16, d.color || '#fff3d0', d.weight || 'italic 700');
      if (d.t === 'rect' && !d.top) box(g, d.u, d.v, d.w, d.h, d.r || 0.01, d.color);
    } else if (d.t === 'rect' && d.top) box(g, d.u, d.v, d.w, d.h, d.r || 0.01, d.color);
    else if (d.t === 'dot') { g.fillStyle = d.color; g.beginPath(); g.arc(d.u, d.v, d.r, 0, 7); g.fill(); }
    else if (d.t === 'glow') bulb(g, d.u, d.v, d.r || 0.06, d.color || '#ffd24a');
    // ảnh người in lên khối dáng người (canvas đang lật trục dọc nên lật lại khi vẽ ảnh)
    else if (d.t === 'image') { g.save(); g.translate(d.u, d.vTop); g.scale(1, -1); g.drawImage(d.img, 0, 0, d.w, d.h); g.restore(); }
    else if (d.t === 'lights') {
      for (const c of st.crown) along(c, 0.13, (u, v, n) => bulb(g, u, v, 0.03, RAINBOW[n % RAINBOW.length]));
    }
  }
  if (phase === 'body') {
    for (const hl of st.holes) {
      const xs = hl.map(([u]) => u), ys = hl.map(([, v]) => v), lo = Math.min(...xs), hi = Math.max(...xs), bt = Math.min(...ys), tp = Math.max(...ys);
      if (p.shutters && hi - lo < 0.6) { g.fillStyle = p.shutters; g.fillRect(lo - 0.1, bt, 0.08, tp - bt); g.fillRect(hi + 0.02, bt, 0.08, tp - bt); }
      if (p.sills && hi - lo < 0.7) { g.fillStyle = p.sills; g.beginPath(); g.roundRect(lo - 0.06, bt - 0.05, hi - lo + 0.12, 0.06, 0.03); g.fill(); }
    }
  }
}
