// Hình vẽ chi tiết: cô giáo áo dài, hoa sen, hoa hồng, sách, quả địa cầu, lớp học.
import { BACKDROPS, PROPS, PROP_SIZES, FLOORS, SERIF, SANS, fitText } from './art.js';
import { mix } from './paint.js';

let seed = 5;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

// Tô một đường dẫn SVG, tuỳ chọn chuyển sắc dọc theo các màu cho trước.
function shape(g, d, fill, box) {
  if (Array.isArray(fill)) {
    const [x0, y0, x1, y1] = box;
    const grad = g.createLinearGradient(x0, y0, x1, y1);
    fill.forEach((c, i) => grad.addColorStop(i / (fill.length - 1), c));
    g.fillStyle = grad;
  } else g.fillStyle = fill;
  g.fill(new Path2D(d));
}

function line(g, d, color, width) {
  g.strokeStyle = color;
  g.lineWidth = width;
  g.lineCap = 'round';
  g.stroke(new Path2D(d));
}

function dot(g, x, y, rx, ry, fill, rot = 0) {
  g.fillStyle = fill;
  g.beginPath();
  g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  g.fill();
}

function glow(g, x, y, r, color) {
  const grad = g.createRadialGradient(x, y, 0, x, y, r);
  grad.addColorStop(0, color);
  grad.addColorStop(1, color.replace(/[\d.]+\)$/, '0)'));
  g.fillStyle = grad;
  g.fillRect(x - r, y - r, r * 2, r * 2);
}

// Cánh hoa nhọn đầu, đậm dần về phía chóp, có gân.
function petal(g, x, y, length, width, angle, base, tip) {
  g.save();
  g.translate(x, y);
  g.rotate(angle);
  const grad = g.createLinearGradient(0, 0, 0, -length);
  grad.addColorStop(0, base);
  grad.addColorStop(1, tip);
  g.fillStyle = grad;
  g.beginPath();
  g.moveTo(0, 0);
  g.bezierCurveTo(-width, -length * 0.25, -width * 0.8, -length * 0.8, 0, -length);
  g.bezierCurveTo(width * 0.8, -length * 0.8, width, -length * 0.25, 0, 0);
  g.fill();
  g.strokeStyle = 'rgba(190,60,100,.28)';
  g.lineWidth = 1;
  for (const k of [-0.35, 0, 0.35]) {
    g.beginPath();
    g.moveTo(0, -4);
    g.quadraticCurveTo(k * width, -length * 0.5, k * width * 0.35, -length * 0.86);
    g.stroke();
  }
  g.restore();
}

function leaf(g, x, y, length, angle, color = '#5d8a48') {
  g.save();
  g.translate(x, y);
  g.rotate(angle);
  const grad = g.createLinearGradient(-length * 0.3, 0, length * 0.3, -length);
  grad.addColorStop(0, mix(color, 'dark', 0.3));
  grad.addColorStop(1, mix(color, 'light', 0.3));
  g.fillStyle = grad;
  g.beginPath();
  g.moveTo(0, 0);
  g.quadraticCurveTo(-length * 0.42, -length * 0.55, 0, -length);
  g.quadraticCurveTo(length * 0.42, -length * 0.55, 0, 0);
  g.fill();
  g.strokeStyle = 'rgba(240,250,210,.5)';
  g.lineWidth = 1.2;
  g.beginPath();
  g.moveTo(0, -3);
  g.quadraticCurveTo(length * 0.05, -length * 0.5, 0, -length * 0.88);
  g.stroke();
  g.restore();
}

function lotus(g, x, y, s) {
  for (const a of [-1.45, 1.45, -1.05, 1.05]) petal(g, x, y + 12 * s, 78 * s, 25 * s, a, '#fbe3ea', '#e0668f');
  for (const a of [-0.72, 0.72, -0.2, 0.2]) petal(g, x, y + 8 * s, 92 * s, 27 * s, a, '#fff0f2', '#ea7ba2');
  dot(g, x, y - 20 * s, 22 * s, 12 * s, '#e9c23c');
  for (let i = 0; i < 18; i++) dot(g, x + (rand() - 0.5) * 46 * s, y - 26 * s + (rand() - 0.5) * 16 * s, 2.6 * s, 2.6 * s, '#fff0a0');
  for (const a of [-0.95, 0.95]) petal(g, x + a * 8 * s, y + 14 * s, 62 * s, 25 * s, a, '#fff6f6', '#ee8fb0');
  petal(g, x, y + 18 * s, 54 * s, 28 * s, 0, '#fffaf8', '#f2a0bc');
}

function rose(g, x, y, r) {
  dot(g, x, y, r, r, '#8e1330');
  for (let ring = 0; ring < 4; ring++) {
    const rr = r * (1 - ring * 0.22);
    const count = 6 - ring;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + ring * 0.7;
      const px = x + Math.cos(a) * rr * 0.45, py = y + Math.sin(a) * rr * 0.45;
      const grad = g.createRadialGradient(x, y, rr * 0.1, px, py, rr * 0.75);
      grad.addColorStop(0, '#90152f');
      grad.addColorStop(1, ['#d12f4c', '#de4560', '#ea6178', '#f48896'][ring]);
      dot(g, px, py, rr * 0.55, rr * 0.45, grad, a + Math.PI / 2);
      g.strokeStyle = 'rgba(255,210,215,.55)';
      g.lineWidth = Math.max(1, r * 0.035);
      g.beginPath();
      g.ellipse(px, py, rr * 0.55, rr * 0.45, a + Math.PI / 2, a - 2.4, a - 0.7);
      g.stroke();
    }
  }
  dot(g, x, y, r * 0.13, r * 0.11, '#8e1330');
}

function porcelain(g, cx, top, bottom, width) {
  const h = bottom - top;
  const d = `M ${cx - width * 0.28} ${top} C ${cx - width * 0.18} ${top + h * 0.2} ${cx - width * 0.62} ${top + h * 0.42} ${cx - width * 0.46} ${top + h * 0.74} C ${cx - width * 0.4} ${top + h * 0.9} ${cx - width * 0.28} ${bottom} ${cx - width * 0.24} ${bottom} L ${cx + width * 0.24} ${bottom} C ${cx + width * 0.28} ${bottom} ${cx + width * 0.4} ${top + h * 0.9} ${cx + width * 0.46} ${top + h * 0.74} C ${cx + width * 0.62} ${top + h * 0.42} ${cx + width * 0.18} ${top + h * 0.2} ${cx + width * 0.28} ${top} Z`;
  shape(g, d, ['#b9c8cc', '#ffffff', '#f2efe6', '#c3beb2'], [cx - width / 2, 0, cx + width / 2, 0]);
  for (const k of [0.46, 0.8]) line(g, `M ${cx - width * 0.43} ${top + h * k} Q ${cx} ${top + h * (k + 0.07)} ${cx + width * 0.43} ${top + h * k}`, '#d4af5a', 4);
  for (let i = -2; i <= 2; i++) {
    for (let k = 0; k < 5; k++) dot(g, cx + i * width * 0.14 + Math.cos(k * 1.26) * 6, top + h * 0.63 + Math.sin(k * 1.26) * 6, 4.5, 4.5, '#5f89b8');
  }
  dot(g, cx, top, width * 0.3, 8, '#d9c48c');
  line(g, `M ${cx - width * 0.28} ${top + h * 0.3} Q ${cx - width * 0.38} ${top + h * 0.55} ${cx - width * 0.28} ${top + h * 0.82}`, 'rgba(255,255,255,.9)', 7);
}

PROPS.vase = (g) => {
  seed = 41;
  for (const [x, y] of [[80, 190], [320, 205], [130, 105], [275, 115], [200, 170]]) line(g, `M 200 372 Q ${(x + 200) / 2} ${y + 130} ${x} ${y + 12}`, '#5b7d3e', 6);
  for (const [x, y, a, s] of [[165, 330, -1.1, 110], [235, 330, 1.1, 115], [180, 300, -0.5, 100], [225, 295, 0.55, 105], [200, 330, 0.05, 150]]) leaf(g, x, y, s, a);
  for (const [x, y, s] of [[130, 105, 0.8], [275, 115, 0.85], [80, 190, 0.72], [320, 205, 0.7], [200, 170, 1.05]]) lotus(g, x, y, s);
  porcelain(g, 200, 342, 496, 190);
};

PROPS.lotus = (g) => {
  seed = 43;
  for (const [x, y, rx] of [[200, 455, 190], [90, 430, 95], [315, 440, 90]]) {
    const grad = g.createRadialGradient(x, y - 8, 4, x, y, rx);
    grad.addColorStop(0, '#7db572');
    grad.addColorStop(1, '#256048');
    dot(g, x, y, rx, rx * 0.22, grad);
    for (let i = 0; i < 11; i++) line(g, `M ${x} ${y} L ${x + Math.cos(i * 0.57) * rx * 0.92} ${y + Math.sin(i * 0.57) * rx * 0.2}`, 'rgba(220,245,200,.4)', 1.5);
  }
  line(g, 'M 200 455 Q 188 370 200 285', '#4f7a3a', 9);
  line(g, 'M 190 455 Q 110 420 92 345', '#4f7a3a', 7);
  line(g, 'M 212 455 Q 300 420 318 335', '#4f7a3a', 7);
  lotus(g, 200, 262, 1.7);
  lotus(g, 92, 335, 0.82);
  lotus(g, 318, 325, 0.95);
};

PROPS.roses = (g) => {
  seed = 47;
  const spots = [[105, 165], [200, 92], [297, 152], [150, 238], [255, 232], [82, 265], [322, 262], [205, 172]];
  for (const [x, y] of spots) line(g, `M 200 372 Q ${(x + 200) / 2} ${y + 80} ${x} ${y}`, '#4f7a3a', 6);
  for (let i = 0; i < 42; i++) leaf(g, 200 + (rand() - 0.5) * 250, 190 + rand() * 160, 38 + rand() * 22, (rand() - 0.5) * 3.6);
  for (const [x, y] of spots) rose(g, x, y, 40 + rand() * 7);
  for (let i = 0; i < 40; i++) dot(g, 200 + (rand() - 0.5) * 300, 90 + rand() * 220, 4, 4, '#fffaf0');
  shape(g, 'M 115 345 L 285 345 L 232 498 L 168 498 Z', ['#e8cfa8', '#fff3de', '#d8b88c'], [115, 0, 285, 0]);
  shape(g, 'M 115 345 L 160 345 L 190 498 L 168 498 Z', 'rgba(160,100,60,.18)');
  shape(g, 'M 148 398 L 252 398 L 246 420 L 154 420 Z', '#b32a40');
  shape(g, 'M 200 409 C 150 375 140 440 200 413 C 260 440 250 375 200 409 Z', '#c9354c');
  line(g, 'M 195 412 L 176 458 M 205 412 L 226 452', '#b32a40', 8);
};

PROPS.books = (g) => {
  [['#8a2f3b', 438, 36, 262], ['#2f5d7c', 404, 252, 244], ['#3f7a4a', 372, 32, 232], ['#c08a2c', 340, 56, 210]].forEach(([col, y, x, w], i) => {
    const bx = i === 1 ? 48 : x;
    const bw = i === 1 ? 244 : w;
    shape(g, `M ${bx} ${y} h ${bw} q 8 17 0 34 h ${-bw} q -12 -17 0 -34 Z`, [mix(col, 'light', 0.3), col, mix(col, 'dark', 0.35)], [0, y, 0, y + 34]);
    shape(g, `M ${bx + 20} ${y + 6} h ${bw - 24} v 22 h ${-(bw - 24)} Z`, ['#fff8e6', '#e8d9b0'], [0, y, 0, y + 30]);
    for (let k = y + 10; k < y + 28; k += 4) line(g, `M ${bx + 22} ${k} h ${bw - 30}`, 'rgba(150,120,70,.35)', 1);
    line(g, `M ${bx + 8} ${y + 4} v 26 M ${bx + 15} ${y + 4} v 26`, '#e8c45a', 3);
  });
  shape(g, 'M 290 496 q 0 -18 47 -18 q 47 0 47 18 Z', ['#c89048', '#6a4220'], [290, 0, 384, 0]);
  shape(g, 'M 330 480 h 14 v -42 h -14 Z', '#8a5a2c');
  const sea = g.createRadialGradient(312, 325, 8, 337, 355, 74);
  sea.addColorStop(0, '#b9e6f4');
  sea.addColorStop(0.55, '#3f9cc8');
  sea.addColorStop(1, '#14486e');
  dot(g, 337, 355, 62, 62, sea);
  shape(g, 'M 296 322 q 22 -26 46 -14 q 4 18 -16 22 q 12 14 -6 24 q -26 2 -24 -32 Z', '#7cb264');
  shape(g, 'M 348 354 q 26 -10 38 8 q -6 30 -26 40 q -18 -14 -12 -48 Z', '#8cbc66');
  line(g, 'M 275 355 Q 337 380 399 355 M 337 293 Q 305 355 337 417', 'rgba(255,255,255,.4)', 1.5);
  line(g, 'M 382 308 A 66 66 0 0 1 337 421', '#c99c40', 7);
  dot(g, 312, 328, 15, 9, 'rgba(255,255,255,.6)', -0.7);
  dot(g, 150, 318, 24, 22, '#c8303c');
  dot(g, 142, 310, 8, 6, 'rgba(255,220,210,.8)', -0.6);
  line(g, 'M 150 298 q 4 -14 14 -18', '#5a3a20', 4);
  leaf(g, 156, 294, 24, 1.2);
};

// Cô giáo áo dài trắng, tóc dài, cầm sách và thước chỉ bảng.
PROP_SIZES.figure = [400, 700];
PROPS.figure = (g) => {
  const hair = ['#4a2c24', '#2a1714', '#1c0f10'];
  const skin = ['#ffe3cf', '#f6cbb0'];
  const silk = ['#ffffff', '#fdf8f2', '#e4dbe6'];

  shape(g, 'M 205 42 C 142 38 126 100 132 158 C 136 220 108 270 130 320 C 150 342 176 318 182 296 L 250 250 C 282 214 272 160 272 130 C 272 76 250 44 205 42 Z', hair, [130, 40, 280, 320]);
  shape(g, 'M 168 470 C 150 540 134 600 128 650 L 196 658 L 204 520 L 222 656 L 286 646 C 272 590 258 520 240 468 Z', ['#ffffff', '#d9d2e0'], [128, 0, 290, 0]);
  for (const x of [160, 248]) shape(g, `M ${x - 18} 654 q 20 -8 36 2 q 8 18 -4 22 h -30 q -12 -8 -2 -24 Z`, ['#fbf0dc', '#c9a878'], [x - 20, 650, x + 20, 680]);

  shape(g, 'M 188 188 L 218 188 L 220 214 L 238 224 C 258 232 262 262 252 292 C 242 318 236 330 238 352 C 244 400 272 470 296 598 C 244 624 160 626 106 600 C 132 478 164 404 168 352 C 168 328 158 316 152 290 C 144 258 150 232 170 224 L 188 214 Z', silk, [110, 200, 300, 610]);
  line(g, 'M 204 224 Q 232 244 242 272', '#e7c978', 3);
  line(g, 'M 188 214 Q 204 222 218 214', '#d9c48c', 5);
  for (const d of ['M 178 346 Q 172 440 134 590', 'M 224 348 Q 240 450 270 588', 'M 204 410 Q 196 470 192 520', 'M 170 340 Q 204 356 238 342']) line(g, d, 'rgba(150,130,175,.3)', 5);
  for (const [x, y] of [[145, 570], [165, 548], [132, 596], [258, 576], [275, 592], [246, 550]]) {
    for (let k = 0; k < 5; k++) dot(g, x + Math.cos(k * 1.26) * 7, y + Math.sin(k * 1.26) * 7, 5, 5, 'rgba(236,140,170,.75)');
    dot(g, x, y, 3.5, 3.5, '#e8b84a');
  }

  // tay cầm thước chỉ lên bảng
  line(g, 'M 62 78 L 124 242', '#9a6a34', 7);
  line(g, 'M 62 78 L 70 99', '#f3ead4', 8);
  shape(g, 'M 170 228 C 142 240 126 268 108 250 L 108 228 C 118 220 134 226 142 232 C 152 218 164 216 176 220 Z', silk, [108, 220, 176, 260]);
  line(g, 'M 168 234 Q 140 262 112 246', 'rgba(150,130,175,.35)', 4);
  dot(g, 112, 236, 12, 14, skin[1], -0.4);
  // tay ôm sách
  shape(g, 'M 236 226 C 262 244 276 288 272 322 C 268 342 240 338 212 330 L 214 308 C 232 308 246 310 248 304 C 246 280 238 262 226 250 Z', silk, [212, 230, 276, 340]);
  shape(g, 'M 160 282 L 236 268 L 248 326 L 172 342 Z', ['#a8455a', '#6e2238'], [160, 270, 248, 340]);
  shape(g, 'M 168 288 L 230 277 L 239 319 L 177 331 Z', 'rgba(255,230,200,.18)');
  line(g, 'M 172 342 L 248 326', '#f6ecd2', 6);
  dot(g, 214, 322, 17, 11, skin[0], -0.2);
  for (let i = 0; i < 3; i++) line(g, `M ${200 + i * 6} ${316 + i * 5} h -14`, skin[1], 5);

  shape(g, 'M 190 172 h 28 v 34 q -14 10 -28 0 Z', skin[1]);
  shape(g, 'M 204 66 C 170 66 160 94 162 124 C 164 158 186 188 205 190 C 226 188 248 160 248 124 C 248 90 238 66 204 66 Z', skin, [170, 70, 250, 190]);
  glow(g, 180, 146, 17, 'rgba(240,110,110,.45)');
  glow(g, 230, 146, 17, 'rgba(240,110,110,.45)');
  for (const x of [186, 224]) {
    dot(g, x, 128, 9, 6.5, '#fff');
    dot(g, x, 129, 5.5, 6, '#4a2a20');
    dot(g, x + 2, 126, 2, 2, '#fff');
    line(g, `M ${x - 11} 124 Q ${x} 116 ${x + 11} 123`, '#2a1410', 3);
    line(g, `M ${x - 11} 111 Q ${x} 105 ${x + 11} 110`, '#5a3428', 2.5);
  }
  line(g, 'M 204 134 q -4 14 3 17', 'rgba(180,110,90,.7)', 2.5);
  shape(g, 'M 190 163 q 8 -6 15 -1 q 7 -5 15 1 q -6 13 -15 13 q -9 0 -15 -13 Z', ['#e2606c', '#b83a50'], [0, 160, 0, 176]);
  line(g, 'M 192 163 q 13 5 26 0', '#8e2438', 1.5);

  shape(g, 'M 204 52 C 164 54 150 94 156 150 C 162 124 170 108 178 100 C 200 98 222 86 232 68 C 236 90 246 104 254 118 C 262 160 258 196 272 226 C 280 160 276 56 204 52 Z', hair, [160, 50, 272, 200]);
  shape(g, 'M 160 120 C 146 170 158 220 140 276 C 168 262 176 226 172 196 C 164 170 162 150 166 128 Z', hair, [140, 120, 180, 270]);
  line(g, 'M 190 64 Q 164 84 164 120 M 214 60 Q 244 74 250 108', 'rgba(255,205,170,.28)', 4);
  for (let k = 0; k < 5; k++) dot(g, 246 + Math.cos(k * 1.26) * 10, 84 + Math.sin(k * 1.26) * 10, 8, 8, '#fff4f6');
  dot(g, 246, 84, 6, 6, '#f0b83c');
};

// ---------- Phông lớp học ----------
function woodPanel(g, x, y, w, h, light, dark) {
  const grad = g.createLinearGradient(x, y, x, y + h);
  grad.addColorStop(0, light);
  grad.addColorStop(1, dark);
  g.fillStyle = grad;
  g.fillRect(x, y, w, h);
  for (let i = 0; i < (w * h) / 900; i++) {
    g.fillStyle = rand() > 0.5 ? 'rgba(70,35,10,.16)' : 'rgba(255,225,180,.14)';
    g.fillRect(x + rand() * Math.max(1, w - 40), y + rand() * h, Math.min(w, 20 + rand() * 40), 1.5);
  }
}

BACKDROPS.teacher = (g, card) => {
  seed = 53;
  const wall = g.createLinearGradient(0, 70, 0, 960);
  wall.addColorStop(0, '#fdf6e8');
  wall.addColorStop(1, '#f1e0c2');
  g.fillStyle = wall;
  g.fillRect(70, 70, 790, 890);
  woodPanel(g, 70, 720, 790, 240, '#d8ac78', '#b88450');
  for (let x = 150; x < 860; x += 90) line(g, `M ${x} 728 v 230`, 'rgba(110,70,30,.35)', 3);
  woodPanel(g, 70, 708, 790, 22, '#a8703e', '#7c4c26');

  // cửa sổ nhìn ra phượng vĩ
  woodPanel(g, 84, 226, 220, 440, '#c08a52', '#8a5a30');
  const sky = g.createLinearGradient(0, 240, 0, 650);
  sky.addColorStop(0, '#9fd4ee');
  sky.addColorStop(1, '#fdeccb');
  g.fillStyle = sky;
  g.fillRect(100, 242, 188, 408);
  g.save();
  g.beginPath();
  g.rect(100, 242, 188, 408);
  g.clip();
  glow(g, 240, 300, 150, 'rgba(255,240,190,.9)');
  line(g, 'M 288 640 Q 230 520 190 380 M 238 500 Q 170 460 124 470', '#7a4a2c', 9);
  for (let i = 0; i < 520; i++) {
    const cluster = [[190, 380], [124, 470], [250, 470], [170, 580], [260, 590], [130, 620]][i % 6];
    const x = cluster[0] + (rand() - 0.5) * 100, y = cluster[1] + (rand() - 0.5) * 80;
    dot(g, x, y, 4 + rand() * 6, 3 + rand() * 4, ['#e23a2c', '#f2643a', '#6f9c4e', '#c9281e', '#8cb860'][i % 5], rand() * 3);
  }
  shape(g, 'M 100 242 L 188 242 L 100 420 Z', 'rgba(255,255,255,.22)');
  g.restore();
  woodPanel(g, 189, 242, 10, 408, '#c08a52', '#8a5a30');
  woodPanel(g, 100, 440, 188, 10, '#c08a52', '#8a5a30');
  woodPanel(g, 72, 656, 244, 24, '#d09a60', '#8a5a30');
  shape(g, 'M 72 214 C 150 220 130 330 88 380 C 120 470 96 560 78 650 L 72 650 Z', ['#e8869a', '#f7b8c4'], [72, 0, 130, 0]);

  // bảng đen khung gỗ
  g.save();
  g.shadowColor = 'rgba(80,45,20,.4)';
  g.shadowBlur = 22;
  g.shadowOffsetY = 12;
  woodPanel(g, 322, 246, 540, 372, '#c8925a', '#86542a');
  g.restore();
  const board = g.createLinearGradient(342, 266, 842, 598);
  board.addColorStop(0, '#2f6650');
  board.addColorStop(0.5, '#1f4c3c');
  board.addColorStop(1, '#163a2e');
  g.fillStyle = board;
  g.fillRect(342, 266, 500, 332);
  for (let i = 0; i < 26; i++) glow(g, 360 + rand() * 460, 290 + rand() * 290, 20 + rand() * 50, 'rgba(255,255,255,.05)');
  g.textAlign = 'center';
  g.fillStyle = '#fdf6dc';
  fitText(g, card.cover, 592, 352, 460, 52, SERIF, 'italic 700');
  line(g, 'M 470 374 Q 592 392 714 372', '#f4d675', 3);
  g.font = `italic 400 22px ${SERIF}`;
  g.fillStyle = '#e9f2e4';
  g.fillText('“Một chữ cũng là thầy, nửa chữ cũng là thầy”', 592, 428);
  g.font = `500 20px ${SANS}`;
  g.fillText('Chào mừng ngày Nhà giáo Việt Nam 20-11', 592, 474);
  for (const [x, y, s] of [[390, 545, 1], [795, 540, 0.8]]) for (let k = 0; k < 5; k++) dot(g, x + Math.cos(k * 1.26) * 17 * s, y + Math.sin(k * 1.26) * 17 * s, 14 * s, 9 * s, 'rgba(255,190,200,.55)', k * 1.26);
  woodPanel(g, 330, 614, 524, 16, '#d8a468', '#8a5a30');
  for (const [x, c] of [[380, '#fff'], [430, '#ffd84a'], [470, '#ff9aa8']]) {
    g.fillStyle = c;
    g.fillRect(x, 606, 32, 8);
  }
  // đồng hồ và hạc giấy
  dot(g, 200, 150, 52, 52, '#9a6636');
  dot(g, 200, 150, 42, 42, '#fffaf0');
  line(g, 'M 200 150 v -28 M 200 150 l 20 10', '#4a2a1a', 5);
  shape(g, 'M 690 238 l 34 -26 l 6 18 l 30 -30 l -10 34 l 26 4 Z', ['#f6d67a', '#c8982c'], [690, 200, 780, 240]);
  glow(g, 120, 120, 420, 'rgba(255,236,180,.35)');
};

FLOORS.teacher = (g) => {
  seed = 57;
  woodPanel(g, 60, 60, 1280, 880, '#f0d8b0', '#e2c08c');
  for (let y = 60; y <= 940; y += 80) {
    line(g, `M 60 ${y} H 1340`, 'rgba(130,90,45,.35)', 2.5);
    for (let x = 60 + ((y / 80) % 3) * 140; x < 1340; x += 420) line(g, `M ${x} ${y} v ${Math.min(80, 940 - y)}`, 'rgba(130,90,45,.35)', 2);
  }
  g.strokeStyle = '#d4b26a';
  g.lineWidth = 6;
  g.strokeRect(78, 78, 1244, 844);
};
