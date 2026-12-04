// Tranh cho các mẫu thủ công giấy: toàn cảnh Đà Lạt, thú bông, phông và nền.
import { BACKDROPS, PROPS, PROP_SIZES, FLOORS, SERIF, fitText, ellipse } from './art.js';
import { mix } from './paint.js';

let seed = 3;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
export const prop = (name, w, h, draw) => {
  PROP_SIZES[name] = [w, h];
  PROPS[name] = (g) => { seed = 13 + name.length * 91; g.lineJoin = g.lineCap = 'round'; draw(g, w, h); if (/^(dl|ho)[A-Z]/.test(name)) scallopSides(g, w, h); };
};

// Bo hai mép bên thành vành mây.
function scallopSides(g, w, h) {
  const mask = new Path2D();
  mask.rect(40, 0, w - 80, h);
  for (let y = h - 20, k = 0; y > -40; y -= 46, k++) {
    const inset = k === 0 ? 26 : k === 1 ? 8 : 0;
    mask.ellipse(42 + inset, y, 38, 32, 0, 0, Math.PI * 2);
    mask.closePath();
    mask.ellipse(w - 42 - inset, y, 38, 32, 0, 0, Math.PI * 2);
    mask.closePath();
  }
  g.globalCompositeOperation = 'destination-in';
  g.fillStyle = '#000';
  g.fill(mask, 'nonzero');
  g.globalCompositeOperation = 'source-over';
}

const INK = 'rgba(52,34,40,.75)';
export function ink(g, d, fill, width = 1.6, stroke = INK) {
  const path = typeof d === 'string' ? new Path2D(d) : d;
  if (fill) { g.fillStyle = fill; g.fill(path); }
  if (width) { g.strokeStyle = stroke; g.lineWidth = width; g.stroke(path); }
}
export function grad(g, y0, y1, ...colors) {
  const l = g.createLinearGradient(0, y0, 0, y1);
  colors.forEach((c, i) => l.addColorStop(i / (colors.length - 1), c));
  return l;
}
export function dot(g, x, y, rx, ry, fill, rot = 0) {
  g.fillStyle = fill;
  g.beginPath();
  g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  g.fill();
}

function pine(g, x, base, h, hue = 0) {
  const greens = [['#2f6b45', '#163f2e'], ['#3f7d4a', '#1d4a33'], ['#55904e', '#28583a']][hue % 3];
  g.fillStyle = '#5a3a24';
  g.fillRect(x - h * 0.03, base - h * 0.12, h * 0.06, h * 0.12);
  for (let k = 0; k < 6; k++) {
    const y = base - h * (0.08 + k * 0.145), w = h * (0.24 - k * 0.034);
    const p = new Path2D();
    p.moveTo(x, y - h * 0.24);
    for (let s = 1; s <= 4; s++) p.lineTo(x + w * (s / 4) + (s % 2 ? 2 : -2), y - h * 0.24 + h * 0.24 * (s / 4));
    for (let s = 6; s >= 0; s--) p.lineTo(x - w + (w * 2 * s) / 6, y + (s % 2 ? -h * 0.025 : h * 0.02));
    p.closePath();
    const l = g.createLinearGradient(x - w, 0, x + w, 0);
    l.addColorStop(0, mix(greens[0], 'light', 0.25));
    l.addColorStop(0.5, greens[0]);
    l.addColorStop(1, greens[1]);
    ink(g, p, l, 0.9);
  }
}

export function blossom(g, cx, cy, rx, ry, colors, count, size) {
  for (let i = 0; i < count; i++) {
    const a = rand() * 6.28, r = Math.sqrt(rand());
    const x = cx + Math.cos(a) * rx * r, y = cy + Math.sin(a) * ry * r, s = size * (0.6 + rand() * 0.7);
    const col = colors[i % colors.length];
    for (let k = 0; k < 5; k++) dot(g, x + Math.cos(k * 1.256) * s * 0.55, y + Math.sin(k * 1.256) * s * 0.55, s * 0.5, s * 0.5, k > 2 ? mix(col, 'dark', 0.12) : col);
    dot(g, x, y, s * 0.26, s * 0.26, '#ffe27a');
  }
}

export function hydrangea(g, x, y, r, color) {
  dot(g, x, y, r, r * 0.92, mix(color, 'dark', 0.4));
  for (let i = 0; i < 26; i++) {
    const a = rand() * 6.28, d = Math.sqrt(rand()) * r * 0.86;
    const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * 0.92, s = r * 0.2;
    const c = mix(color, d < r * 0.5 && py < y ? 'light' : 'dark', rand() * 0.35);
    for (let k = 0; k < 4; k++) dot(g, px + Math.cos(k * 1.57) * s * 0.6, py + Math.sin(k * 1.57) * s * 0.6, s * 0.55, s * 0.55, c);
    dot(g, px, py, s * 0.2, s * 0.2, '#fff6d0');
  }
}

export function leaves(g, cx, cy, rx, ry, count, size = 13) {
  for (let i = 0; i < count; i++) {
    const a = rand() * 6.28, r = Math.sqrt(rand());
    dot(g, cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r, size * (0.6 + rand() * 0.6), size * 0.36, ['#3c7a3e', '#57994a', '#79b45a', '#2c6038'][i % 4], rand() * 6.28);
  }
}

// Đường viền mây vòng cung, chiều cao theo hàm f(0..1).
export function cloudOutline(w, h, f, lobes, bump) {
  const p = new Path2D();
  p.moveTo(6, h);
  let px = 6, py = f(0);
  p.lineTo(px, py);
  for (let i = 1; i <= lobes; i++) {
    const x = 6 + ((w - 12) * i) / lobes, y = f(i / lobes);
    p.bezierCurveTo(px + (x - px) * 0.05, Math.min(py, y) - bump, x - (x - px) * 0.05, Math.min(py, y) - bump, x, y);
    px = x;
    py = y;
  }
  p.lineTo(w - 6, h);
  p.closePath();
  return p;
}

// ---------- Đà Lạt ----------
prop('dlSky', 1400, 680, (g, w, h) => {
  const shape = cloudOutline(w, h, (t) => 250 - Math.sin(t * Math.PI) * 175, 15, 46);
  g.save();
  g.clip(shape);
  g.fillStyle = grad(g, 0, h, '#4f9fe0', '#a8d8f4', '#fdf0d0', '#f6d8b0');
  g.fillRect(0, 0, w, h);
  for (const [x, y, s] of [[180, 190, 1.2], [420, 90, 1], [760, 70, 1.3], [1080, 130, 1.1], [1260, 230, 1], [620, 180, 0.8]]) {
    for (const [dx, dy, r] of [[0, 0, 42], [46, -20, 50], [96, -4, 42], [48, 14, 46]]) dot(g, x + dx * s, y + dy * s, r * s, r * 0.62 * s, 'rgba(255,255,255,.92)');
    dot(g, x + 46 * s, y + 24 * s, 70 * s, 14 * s, 'rgba(150,180,215,.35)');
  }
  ink(g, 'M0 400 C120 330 220 300 320 340 C440 220 540 160 640 250 C700 300 730 250 800 190 C900 110 1000 250 1080 290 C1200 260 1320 330 1400 350 L1400 680 L0 680Z', grad(g, 130, 520, '#6a88b8', '#7fa8a0', '#8ab87a'), 1.5);
  ink(g, 'M0 450 C200 380 360 420 520 390 C700 330 900 360 1060 400 C1200 380 1300 400 1400 430 L1400 680 L0 680Z', grad(g, 360, 600, '#8fbf6a', '#4f8f4e'), 1.5);
  for (let i = 0; i < 150; i++) pine(g, rand() * 1400, 440 + rand() * 110, 34 + rand() * 34, i);
  g.font = `900 66px ${SERIF}`;
  g.textAlign = 'center';
  g.lineWidth = 9;
  g.strokeStyle = '#35603c';
  g.strokeText('LANGBIANG', 1000, 300);
  g.fillStyle = '#fffdf4';
  g.fillText('LANGBIANG', 1000, 300);
  g.restore();
});

prop('dlHills', 1400, 520, (g, w, h) => {
  const shape = cloudOutline(w, h, (t) => 250 - Math.abs(t - 0.5) * 330, 13, 26);
  g.save();
  g.clip(shape);
  g.fillStyle = grad(g, 60, h, '#a9cf6c', '#6ba651', '#3c7a42');
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < 16; i++) {
    g.strokeStyle = i % 2 ? 'rgba(40,96,52,.55)' : 'rgba(205,232,130,.6)';
    g.lineWidth = 7;
    g.beginPath();
    g.moveTo(-20, 300 + i * 20);
    g.bezierCurveTo(350, 180 + i * 22, 900, 380 + i * 14, 1420, 220 + i * 20);
    g.stroke();
  }
  for (let i = 0; i < 46; i++) { const left = i % 2; pine(g, left ? rand() * 420 : 1000 + rand() * 400, 330 + rand() * 180, 90 + rand() * 80, i); }
  g.restore();
  // nhà vòm hoa dã quỳ và nụ kính
  const gold = grad(g, 210, 400, '#ffe37a', '#f2a420', '#c86c14');
  for (let k = -4; k <= 4; k++) {
    g.save();
    g.translate(650, 400);
    g.rotate(k * 0.2);
    ink(g, 'M-34 0 C-60 -70 -40 -140 0 -186 C40 -140 60 -70 34 0Z', gold, 2);
    ink(g, 'M0 0 L0 -176', null, 1.4, 'rgba(140,70,10,.6)');
    g.restore();
  }
  ink(g, 'M520 400 H780 L764 440 H536Z', '#fff3da', 2);
  for (let x = 552; x < 760; x += 34) ink(g, `M${x} 408 h18 v28 h-18Z`, '#6f98b4', 1);
  ink(g, 'M900 430 C840 360 860 250 930 206 C1000 250 1020 360 960 430Z', grad(g, 206, 430, '#e6fbe0', '#86cf9a', '#3f8f72'), 2);
  for (const d of ['M930 206 C900 290 900 370 915 430', 'M930 206 C960 290 960 370 945 430', 'M872 330 Q930 350 990 330', 'M884 278 Q930 296 978 278', 'M872 386 Q930 404 990 386']) ink(g, d, null, 1.5, 'rgba(255,255,255,.75)');
});

prop('dlChurch', 1400, 620, (g, w, h) => {
  const shape = new Path2D('M6 620 L6 200 C60 150 120 190 150 230 C230 260 300 330 420 400 C560 470 800 480 960 430 C1100 380 1180 300 1240 250 C1290 200 1340 190 1394 220 L1394 620Z');
  g.save();
  g.clip(shape);
  g.fillStyle = grad(g, 180, h, '#7fb05c', '#4b8a4a', '#2a5f3c');
  g.fillRect(0, 0, w, h);
  g.restore();
  for (let i = 0; i < 26; i++) pine(g, 30 + rand() * 330, 400 + rand() * 190, 170 + rand() * 130, i);
  for (let i = 0; i < 22; i++) pine(g, 1080 + rand() * 300, 410 + rand() * 190, 150 + rand() * 140, i + 1);
  // nhà thờ con gà
  const wall = grad(g, 180, 600, '#f8b896', '#e88a6c', '#c9664e');
  ink(g, 'M390 600 V380 L440 340 L490 380 V600Z', wall, 2);
  ink(g, 'M560 600 V380 L610 340 L660 380 V600Z', wall, 2);
  ink(g, 'M470 600 V240 H580 V600Z', grad(g, 240, 600, '#fcc6a6', '#ee9878', '#d4725a'), 2);
  ink(g, 'M458 244 L525 40 L592 244Z', grad(g, 40, 244, '#b65a4a', '#8a3a34'), 2);
  ink(g, 'M525 40 V6 M512 18 H538', null, 5, '#5a3a30');
  for (const [x, y, ww, hh] of [[506, 280, 38, 70], [506, 480, 38, 120], [420, 430, 34, 70], [596, 430, 34, 70]]) {
    ink(g, `M${x} ${y + hh} V${y + ww / 2} A${ww / 2} ${ww / 2} 0 0 1 ${x + ww} ${y + ww / 2} V${y + hh}Z`, grad(g, y, y + hh, '#8fc7e8', '#3f6a9c'), 2, '#fff2e0');
  }
  dot(g, 525, 402, 26, 26, '#fff4e0');
  dot(g, 525, 402, 20, 20, '#5f8fc0');
  ink(g, 'M525 384 V420 M507 402 H543', null, 2.4, '#fff4e0');
  // biệt thự vàng có vòm
  ink(g, 'M150 600 V440 H400 V600Z', grad(g, 440, 600, '#ffe6a0', '#f2bf5c'), 2);
  ink(g, 'M130 446 L190 380 H370 L420 446Z', grad(g, 380, 446, '#d8583c', '#a63a2c'), 2);
  for (let x = 166; x < 380; x += 54) {
    ink(g, `M${x} 590 V530 A20 20 0 0 1 ${x + 40} 530 V590Z`, '#8a5a3c', 1.6);
    ink(g, `M${x + 6} 462 h28 v34 h-28Z`, '#a8d4ea', 1.6);
  }
  blossom(g, 60, 420, 70, 60, ['#f7a8c0', '#f48fb1', '#fbd0dc'], 80, 13);
  blossom(g, 1330, 360, 70, 80, ['#f7a8c0', '#f48fb1', '#fbd0dc'], 100, 13);
  blossom(g, 1210, 520, 90, 50, ['#f29cb6', '#fbd0dc'], 80, 12);
});

prop('dlTown', 1400, 420, (g, w) => {
  ink(g, 'M6 420 V250 C80 210 160 260 240 300 C420 330 960 330 1120 300 C1220 250 1320 220 1394 250 V420Z', grad(g, 220, 420, '#86b860', '#3f7c42'), 0);
  for (let i = 0; i < 10; i++) { pine(g, 20 + rand() * 180, 400, 130 + rand() * 110, i); pine(g, 1210 + rand() * 170, 400, 130 + rand() * 110, i); }
  // nhà ga mái đỏ
  const roof = grad(g, 90, 240, '#f2604a', '#d83a30', '#a82420');
  ink(g, 'M300 400 V226 H1100 V400Z', grad(g, 226, 400, '#fff2cc', '#f6cf80'), 2);
  ink(g, 'M270 232 L320 168 H1080 L1130 232Z', roof, 2);
  for (const x of [430, 700, 970]) {
    ink(g, `M${x - 116} 240 L${x} 70 L${x + 116} 240Z`, roof, 2.4);
    ink(g, `M${x - 84} 236 L${x} 112 L${x + 84} 236Z`, grad(g, 112, 236, '#fff6dc', '#f8d890'), 1.8);
    for (const [dx, c] of [[-38, '#e8584a'], [-14, '#f4c24a'], [10, '#5aa86a']]) ink(g, `M${x + dx} 232 V${190 - (dx === -14 ? 18 : 0)} h26 V232Z`, c, 1.6);
    ink(g, `M${x - 44} 400 V310 A44 44 0 0 1 ${x + 44} 310 V400Z`, grad(g, 270, 400, '#7a4a30', '#4a2a1c'), 2);
    ink(g, `M${x} 72 V40`, null, 3, '#8a3a30');
  }
  dot(g, 700, 206, 21, 21, '#fffaf0');
  ink(g, 'M700 206 V192 M700 206 L710 210', null, 2.6, '#3a2420');
  for (const x of [330, 540, 585, 815, 860, 1050]) ink(g, `M${x - 14} 350 V290 h28 V350Z`, '#8cc4e0', 2);
  g.strokeStyle = 'rgba(120,24,20,.5)';
  g.lineWidth = 1.4;
  for (let x = 300; x < 1110; x += 12) { g.beginPath(); g.moveTo(x, 176); g.lineTo(x, 230); g.stroke(); }
  leaves(g, 700, 404, 420, 14, 160);
  blossom(g, 700, 404, 420, 12, ['#f2527a', '#fff', '#ffd23c', '#b07ae0'], 110, 9);
  blossom(g, 90, 280, 90, 60, ['#f7a8c0', '#f48fb1', '#fbd0dc'], 100, 13);
  blossom(g, 1310, 280, 80, 60, ['#f7a8c0', '#f48fb1', '#fbd0dc'], 100, 13);
});

prop('dlLake', 1300, 240, (g, w, h) => {
  const shape = new Path2D('M6 240 V120 C90 60 170 40 260 62 C420 90 860 92 1040 60 C1140 40 1220 70 1294 120 V240Z');
  g.save();
  g.clip(shape);
  g.fillStyle = grad(g, 40, h, '#cfe9ee', '#6fb0c8', '#2f6f94');
  g.fillRect(0, 0, w, h);
  for (const x of [430, 650, 870]) { g.globalAlpha = 0.35; ink(g, `M${x - 80} 74 L${x} 190 L${x + 80} 74Z`, '#d84a3c', 0); g.globalAlpha = 1; }
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + rand() * 0.45})`; g.fillRect(rand() * w, 80 + rand() * 150, 20 + rand() * 60, 2.4); }
  g.restore();
  for (const [x, s] of [[520, 1], [760, 0.85]]) {
    g.save();
    g.translate(x, 150);
    g.scale(s, s);
    ink(g, 'M-50 6 C-40 34 40 34 52 2 C40 -4 30 -14 14 -10 C0 -30 -30 -24 -50 6Z', '#fff', 1.8);
    ink(g, 'M38 4 C60 -8 52 -40 40 -46 C28 -52 22 -38 34 -34', null, 8, '#fff');
    ink(g, 'M30 -40 l-14 5 14 3Z', '#f08a30', 1);
    g.restore();
  }
  for (const x of [70, 150, 1150, 1230]) { leaves(g, x, 130, 80, 40, 90); blossom(g, x, 118, 70, 32, ['#f48fb1', '#ffd23c', '#fff'], 46, 10); }
});

prop('dlFlowers', 1400, 380, (g) => {
  const ground = new Path2D('M6 380 V150 C70 90 150 130 220 220 C330 300 430 318 560 326 H840 C980 318 1080 300 1180 220 C1250 130 1330 90 1394 150 V380Z');
  ink(g, ground, grad(g, 120, 380, '#5f9c4c', '#2c6038'), 0);
  for (let i = 0; i < 16; i++) leaves(g, 60 + i * 86, 320 + Math.sin(i) * 14 - (Math.abs(i - 7.5) > 5 ? 90 : 0), 80, 56, 60, 17);
  for (const [cx, cy] of [[120, 190], [1280, 190]]) blossom(g, cx, cy, 120, 100, ['#f7a8c0', '#f48fb1', '#fbd0dc', '#ee7fa4'], 170, 16);
  const tones = ['#7a8be8', '#b07ae0', '#f08ab4', '#8ac4f0', '#e86a9a', '#c4a0f0'];
  for (let i = 0; i < 30; i++) {
    const x = 40 + i * 45.5;
    const side = Math.abs(x - 700) / 700;
    if (side < 0.36) continue;
    hydrangea(g, x, 350 - side * 70 - rand() * 46, 30 + rand() * 16, tones[i % 6]);
  }
  for (let i = 0; i < 10; i++) {
    const x = 470 + i * 51;
    hydrangea(g, x, 358, 20 + rand() * 6, tones[(i + 2) % 6]);
  }
  // biển gỗ
  ink(g, 'M1060 380 V180 h14 V380Z', '#7a4a28', 2);
  for (const [y, d, t] of [[190, 1, 'Hồ Xuân Hương'], [234, -1, 'Vườn Hoa'], [278, 1, 'Đồi Chè']]) {
    g.save();
    g.translate(1067, y);
    ink(g, d > 0 ? 'M-66 0 H74 L92 17 L74 34 H-66Z' : 'M66 0 H-74 L-92 17 L-74 34 H66Z', grad(g, 0, 34, '#e0b070', '#a86c38'), 2);
    g.fillStyle = '#4a2814';
    g.font = `700 18px ${SERIF}`;
    g.textAlign = 'center';
    g.fillText(t, 0, 24);
    g.restore();
  }
  g.font = `900 118px ${SERIF}`;
  g.textAlign = 'center';
  g.lineWidth = 24;
  g.strokeStyle = '#fffaf0';
  g.strokeText('ĐÀ LẠT', 700, 340);
  g.lineWidth = 9;
  g.strokeStyle = '#7a1420';
  g.strokeText('ĐÀ LẠT', 700, 340);
  g.fillStyle = grad(g, 240, 345, '#ff8a6a', '#e02c34', '#b0182a');
  g.fillText('ĐÀ LẠT', 700, 340);
});

// ---------- Thú bông ----------
function animal(g, kind, body, blush, holding) {
  const dark = mix(body, 'dark', 0.14);
  const outline = '#6a4a44';
  if (kind === 'bunny') {
    for (const s of [-1, 1]) {
      g.save();
      g.translate(200 + s * 52, 120);
      g.rotate(s * 0.16);
      ink(g, 'M-34 40 C-46 -30 -30 -108 0 -108 C30 -108 46 -30 34 40Z', body, 5, outline);
      ink(g, 'M-15 30 C-20 -20 -14 -76 0 -76 C14 -76 20 -20 15 30Z', blush, 0);
      g.restore();
    }
  } else {
    for (const s of [-1, 1]) {
      ink(g, `M${200 + s * 92} 62 a44 44 0 1 0 .1 0Z`, body, 5, outline);
      dot(g, 200 + s * 92, 106, 23, 23, blush);
    }
  }
  ink(g, 'M200 300 C130 300 104 360 108 420 C112 480 160 492 200 492 C240 492 288 480 292 420 C296 360 270 300 200 300Z', body, 5, outline);
  for (const s of [-1, 1]) ink(g, `M${200 + s * 58} 458 a36 25 0 1 0 .1 0Z`, body, 4.5, outline);
  ink(g, 'M200 100 C110 100 62 160 62 222 C62 294 120 326 200 326 C280 326 338 294 338 222 C338 160 290 100 200 100Z', g.createRadialGradient ? (() => { const r = g.createRadialGradient(165, 165, 20, 200, 215, 160); r.addColorStop(0, '#fff'); r.addColorStop(0.6, body); r.addColorStop(1, dark); return r; })() : body, 5, outline);
  for (const s of [-1, 1]) {
    dot(g, 200 + s * 58, 222, 13, 16, '#3a2724');
    dot(g, 200 + s * 58 + 4, 215, 5, 6, '#fff');
    dot(g, 200 + s * 96, 256, 25, 15, blush);
  }
  ink(g, 'M188 244 q12 -10 24 0 q-3 13 -12 13 q-9 0 -12 -13Z', '#e87a8a', 2.5, outline);
  ink(g, 'M200 257 q-3 18 -22 15 M200 257 q3 18 22 15', null, 4, outline);
  holding(g);
  for (const s of [-1, 1]) ink(g, `M${200 + s * 78} 344 c${s * 34} 4 ${s * 40} 46 ${s * 10} 52 c${-s * 24} 0 ${-s * 30} -44 ${-s * 10} -52Z`, body, 4.5, outline);
}

const holdGift = (c1, c2) => (g) => {
  ink(g, 'M138 366 H262 V470 H138Z', c1, 4, '#6a4a44');
  ink(g, 'M188 366 h24 v104 h-24Z M138 404 h124 v20 h-124Z', c2, 0);
  ink(g, 'M200 364 C160 320 130 352 200 366 C270 352 240 320 200 364Z', c2, 4, '#6a4a44');
};
const holdBalloon = (color) => (g) => {
  ink(g, 'M296 372 Q330 260 344 170', null, 3.5, '#8a6a60');
  ink(g, 'M344 60 C300 60 290 106 304 140 C314 160 330 172 344 174 C358 172 374 160 384 140 C398 106 388 60 344 60Z', color, 4.5, '#6a4a44');
  dot(g, 326, 92, 9, 16, 'rgba(255,255,255,.75)', 0.5);
};
const holdCake = (c1, c2) => (g) => {
  ink(g, 'M126 400 H274 V462 H126Z', '#fff4e2', 4, '#6a4a44');
  ink(g, 'M126 400 H274 V420 q-12 20 -25 0 q-12 22 -25 0 q-12 20 -25 0 q-12 22 -25 0 q-12 20 -25 0 q-12 18 -24 0Z', c1, 3.5, '#6a4a44');
  ink(g, 'M194 400 v-34 h12 v34Z', c2, 3, '#6a4a44');
  dot(g, 200, 352, 7, 13, '#ffb428');
};
prop('bunnyGift', 420, 500, (g) => animal(g, 'bunny', '#fff3f2', '#f9a9b8', holdGift('#f48fa8', '#fff0d8')));
prop('bunnyCake', 420, 500, (g) => animal(g, 'bunny', '#fffaf2', '#f9b4a8', holdCake('#f48fa8', '#f4c24a')));
prop('bearBalloon', 420, 500, (g) => animal(g, 'bear', '#f2f8ff', '#a8cdf4', holdBalloon('#6aaee8')));
prop('bearGift', 420, 500, (g) => animal(g, 'bear', '#fffdf8', '#f7c0c8', holdGift('#6aaee8', '#fff0b8')));

function cuteGift(g, c1, c2) {
  ink(g, 'M60 150 H340 V380 H60Z', grad(g, 150, 380, mix(c1, 'light', 0.3), c1), 6, '#6a4a44');
  ink(g, 'M40 110 H360 V170 H40Z', c1, 6, '#6a4a44');
  ink(g, 'M176 110 h48 v270 h-48Z', c2, 4, '#6a4a44');
  ink(g, 'M200 108 C110 10 50 70 200 112 C350 70 290 10 200 108Z', c2, 6, '#6a4a44');
  for (const [x, y] of [[110, 230], [290, 230], [110, 320], [290, 320]]) ink(g, `M${x} ${y + 16} c-34 -24 -20 -46 0 -28 c20 -18 34 4 0 28Z`, '#fff', 0);
}
prop('giftRose', 400, 400, (g) => cuteGift(g, '#f07a98', '#fff0d0'));
prop('giftSky', 400, 400, (g) => cuteGift(g, '#6aa8e4', '#ffe9a0'));

prop('tagTo', 420, 300, (g) => {
  ink(g, 'M30 60 H390 V270 H30Z', grad(g, 60, 270, '#ffe2e8', '#f9b8c8'), 6, '#b8486a');
  for (let x = 60; x < 390; x += 36) ink(g, `M${x} 36 v44`, null, 6, '#b8486a');
  g.fillStyle = '#a02c50';
  g.textAlign = 'center';
  g.font = `italic 700 58px ${SERIF}`;
  g.fillText('Happy', 210, 160);
  g.fillText('Birthday', 210, 230);
});

prop('sakuraSprig', 500, 300, (g) => {
  ink(g, 'M10 290 C150 240 260 180 470 60 M210 210 C260 130 300 100 340 40 M330 140 C400 150 440 160 480 150', null, 9, '#7a5238');
  for (const [x, y] of [[470, 60], [340, 40], [480, 150], [270, 130], [380, 110], [200, 214], [120, 250], [420, 90]]) blossom(g, x, y, 34, 26, ['#f7b7c8', '#f29cb4', '#ffe0e8'], 14, 22);
});
prop('lanternStone', 260, 420, (g) => {
  const stone = grad(g, 40, 410, '#d8d2c8', '#a8a298', '#7f7a74');
  for (const d of ['M60 410 h140 l-16 -40 h-108Z', 'M104 370 h52 v-120 h-52Z', 'M60 250 h140 l-12 -30 h-116Z', 'M78 220 h104 v-92 h-104Z', 'M30 130 C70 96 100 84 130 50 C160 84 190 96 230 130Z']) ink(g, d, stone, 3);
  ink(g, 'M104 206 v-54 h52 v54Z', grad(g, 150, 206, '#fff0b0', '#f8b84a'), 3);
  dot(g, 130, 44, 13, 13, '#a8a298');
});
prop('deer', 420, 420, (g) => {
  const fur = grad(g, 90, 410, '#e8b87c', '#c98a4c');
  for (const x of [120, 160, 250, 285]) ink(g, `M${x} 290 l6 120 h18 l8 -120Z`, '#c08448', 3);
  ink(g, 'M100 230 C120 180 230 190 290 200 C330 220 330 300 290 320 C220 340 130 330 108 300 C92 280 92 250 100 230Z', fur, 3.5);
  ink(g, 'M270 220 C280 170 290 140 300 120 L350 130 C340 170 340 220 320 250Z', fur, 3.5);
  ink(g, 'M290 90 C320 70 360 84 384 120 C390 140 370 150 350 148 C320 150 292 140 290 90Z', fur, 3.5);
  ink(g, 'M306 88 C286 60 292 30 280 8 M292 52 l-24 -8 M322 82 C330 50 352 40 356 10 M342 48 l26 -2', null, 8, '#8a5a34');
  ink(g, 'M292 96 C262 86 252 98 258 112 C272 122 288 116 292 110Z', '#d8a468', 3);
  dot(g, 342, 110, 6, 7, '#2a1a14');
  dot(g, 384, 130, 8, 6, '#3a2420');
  for (const [x, y] of [[140, 230], [175, 215], [210, 232], [245, 220], [160, 262], [200, 268], [238, 262]]) dot(g, x, y, 9, 8, '#fff0d8');
  ink(g, 'M100 240 q-26 -10 -24 -34 q22 2 34 20Z', '#fff4e0', 3);
});

// ---------- Phông ----------
BACKDROPS.dalat = (g, card) => {
  g.fillStyle = grad(g, 0, 1000, '#dcebf0', '#f6f0e0', '#e2ecd8');
  g.fillRect(44, 44, 1312, 912);
  seed = 201;
  for (let i = 0; i < 70; i++) {
    const x = 60 + rand() * 1280, y = 60 + rand() * 880, r = 20 + rand() * 70;
    dot(g, x, y, r, r * 0.8, `rgba(${[['120,170,110'], ['255,255,255'], ['150,190,150'], ['200,180,120']][i % 4]},.2)`);
  }
  leaves(g, 110, 90, 66, 46, 60, 16);
  leaves(g, 800, 84, 66, 34, 44, 14);
  blossom(g, 110, 90, 50, 34, ['#f7a8c0', '#fff', '#f4c24a'], 16, 13);
  g.textAlign = 'center';
  g.fillStyle = '#1f5a3c';
  fitText(g, card.cover, 460, 190, 640, 72, SERIF, 'italic 700');
};
FLOORS.dalat = (g) => {
  g.fillStyle = grad(g, 0, 1000, '#e4ede4', '#f4eedc', '#dfe9e8');
  g.fillRect(44, 44, 1312, 912);
  seed = 211;
  for (let i = 0; i < 90; i++) { const r = 16 + rand() * 60; dot(g, 50 + rand() * 1300, 50 + rand() * 900, r, r, `rgba(${i % 2 ? '255,255,255' : '110,165,100'},.22)`); }
  for (const [x, y] of [[120, 880], [1270, 860], [1200, 120], [160, 140]]) { leaves(g, x, y, 120, 70, 70, 20); blossom(g, x, y, 90, 50, ['#f4c24a', '#fff3c0'], 26, 14); }
};

function polka(g, base, spot) {
  g.fillStyle = base;
  g.fillRect(0, 0, 1400, 1000);
  for (let y = 28, r = 0; y < 1000; y += 40, r++) for (let x = r % 2 ? 20 : 40; x < 1400; x += 40) dot(g, x, y, 5, 5, spot);
}
function cakeBack(g, card, base, spot, panel, text) {
  polka(g, base, spot);
  g.fillStyle = panel;
  g.beginPath();
  g.roundRect(90, 90, 740, 820, 60);
  g.fill();
  g.setLineDash([16, 12]);
  g.strokeStyle = text;
  g.lineWidth = 4;
  g.beginPath();
  g.roundRect(112, 112, 696, 776, 46);
  g.stroke();
  g.setLineDash([]);
  seed = 231;
  for (let i = 0; i < 9; i++) {
    const x = 150 + i * 78, y = 280 + Math.sin(i * 0.8) * 26;
    g.fillStyle = [text, spot, '#ffd45e'][i % 3];
    g.beginPath();
    g.moveTo(x, y); g.lineTo(x + 58, y); g.lineTo(x + 29, y + 58); g.fill();
  }
  g.textAlign = 'center';
  g.fillStyle = text;
  fitText(g, card.cover, 460, 218, 620, 70, SERIF, 'italic 700');
}
BACKDROPS.cakePink = (g, card) => cakeBack(g, card, '#f9c6d2', '#ffe6ec', '#fff3f3', '#b8365c');
BACKDROPS.cakeBlue = (g, card) => cakeBack(g, card, '#bcdcf6', '#e6f4ff', '#f6fbff', '#2a62a4');
FLOORS.cakePink = (g) => { polka(g, '#fbd4dd', '#fff0f3'); g.strokeStyle = '#fff'; g.lineWidth = 10; g.strokeRect(50, 50, 1300, 900); };
FLOORS.cakeBlue = (g) => { polka(g, '#cfe6fa', '#f2f9ff'); g.strokeStyle = '#fff'; g.lineWidth = 10; g.strokeRect(50, 50, 1300, 900); };

// Mép giấy xếp chồng: trên hồng, dưới kem.
export function paperStack(g, w, h) {
  seed = 251;
  for (let y = 0; y < h; y += 3.2) {
    const t = y / h;
    const c = t < 0.42 ? ['#f3b6bf', '#eda3b0', '#f8c8cc'] : t < 0.5 ? ['#f2cdb4', '#f0c0b0', '#f4d8bc'] : ['#f2e0b0', '#e8d29c', '#f6e8c2'];
    g.fillStyle = c[Math.floor(rand() * 3)];
    g.fillRect(0, y, w, 3.4);
    g.fillStyle = 'rgba(120,70,50,.2)';
    g.fillRect(0, y + 2.6, w, 0.8);
  }
}
BACKDROPS.sakura = (g, card) => {
  paperStack(g, 1400, 1000);
  for (const x of [70, 850]) {
    g.strokeStyle = '#b89a6a';
    g.lineWidth = 7;
    g.setLineDash([26, 5]);
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1000); g.stroke();
    g.setLineDash([]);
  }
  g.textAlign = 'center';
  g.lineWidth = 10;
  g.lineJoin = 'round';
  g.strokeStyle = 'rgba(255,246,236,.85)';
  g.fillStyle = '#8e2a4c';
  g.font = `italic 700 66px ${SERIF}`;
  if (g.measureText(card.cover).width > 680) g.font = `italic 700 44px ${SERIF}`;
  g.strokeText(card.cover, 460, 120, 720);
  g.fillText(card.cover, 460, 120, 720);
};
FLOORS.sakura = (g) => {
  g.fillStyle = grad(g, 0, 1000, '#f4e2dc', '#f8ece4');
  g.fillRect(0, 0, 1400, 1000);
  seed = 261;
  for (let i = 0; i < 70; i++) {
    const x = 60 + rand() * 1280, y = 120 + rand() * 840, s = 9 + rand() * 14, a0 = rand() * 6;
    for (const [off, c] of [[-2, 'rgba(90,30,40,.35)'], [0, ['#c25a6c', '#d97a8a', '#e89aa8'][i % 3]]]) {
      for (let k = 0; k < (i % 4 ? 5 : 1); k++) {
        const a = a0 + k * 1.256;
        ellipse(g, x + Math.cos(a) * s * 0.7, y + Math.sin(a) * s * 0.7 + off, s * 0.62, s * 0.4, c, a);
      }
    }
  }
};
