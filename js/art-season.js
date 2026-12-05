// Tranh cho các mẫu mùa lễ: Làng Tuyết, Lò Sưởi, Nhà Thờ, Hang Đá, Phố Kẹo (Noel); Chợ Hoa, Múa Lân (Tết).
// Vẽ tay bằng canvas theo lối giấy cắt: mảng màu phẳng, viền mực mảnh, không dùng ảnh ngoài.
import { BACKDROPS, PROPS, PROP_SIZES, FLOORS, SERIF, fitText } from './art.js';

let seed = 5;
// Trong hình cắt, quầng sáng chỉ phủ lên phần giấy đã có, không tạo đĩa mờ quanh hình.
let atop = false;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const prop = (name, w, h, draw) => {
  PROP_SIZES[name] = [w, h];
  PROPS[name] = (g) => { seed = 17 + name.length * 53; g.lineJoin = g.lineCap = 'round'; atop = true; try { draw(g, w, h); } finally { atop = false; } };
};

const INK = 'rgba(52,34,40,.72)';
const TAU = Math.PI * 2;
// Tô một hình rồi viền mực, như mảnh giấy cắt.
function fill(g, build, color, line = 1.8) {
  g.beginPath();
  build(g);
  g.fillStyle = color;
  g.fill();
  if (line) { g.strokeStyle = INK; g.lineWidth = line; g.stroke(); }
}
const R = (x, y, w, h, r = 6) => (g) => g.roundRect(x, y, w, h, r);
const E = (x, y, rx, ry = rx, rot = 0) => (g) => g.ellipse(x, y, rx, ry, rot, 0, TAU);
const P = (pts) => (g) => { g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p); g.closePath(); };
function lin(g, x0, y0, x1, y1, ...colors) {
  const l = g.createLinearGradient(x0, y0, x1, y1);
  colors.forEach((c, i) => l.addColorStop(i / (colors.length - 1), c));
  return l;
}
function line(g, pts, width, color = INK) {
  g.strokeStyle = color;
  g.lineWidth = width;
  g.beginPath();
  g.moveTo(...pts[0]);
  if (pts.length === 3) g.quadraticCurveTo(...pts[1], ...pts[2]);
  else for (const p of pts.slice(1)) g.lineTo(...p);
  g.stroke();
}
function glow(g, x, y, r, color) {
  const rg = g.createRadialGradient(x, y, 0, x, y, r);
  rg.addColorStop(0, color);
  rg.addColorStop(1, 'rgba(255,220,140,0)');
  g.save();
  if (atop) g.globalCompositeOperation = 'source-atop';
  g.fillStyle = rg;
  g.fillRect(x - r, y - r, r * 2, r * 2);
  g.restore();
}
// Lớp tuyết phủ: dải trắng có giọt rủ xuống.
function snowCap(g, x0, x1, y, depth) {
  fill(g, (c) => {
    c.moveTo(x0 - 8, y + depth * 0.3);
    c.quadraticCurveTo(x0, y - depth * 0.6, (x0 + x1) / 2, y - depth * 0.7);
    c.quadraticCurveTo(x1, y - depth * 0.6, x1 + 8, y + depth * 0.3);
    for (let x = x1; x > x0; x -= 34) {
      const drip = depth * (0.35 + rand() * 0.6);
      c.quadraticCurveTo(x - 8, y + drip + 10, x - 17, y + depth * 0.2);
    }
    c.closePath();
  }, '#fbfdff', 1.4);
}
function star(g, x, y, r, color, points = 5) {
  fill(g, (c) => {
    for (let i = 0; i < points * 2; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / points, d = i % 2 ? r * 0.45 : r;
      i ? c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d) : c.moveTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
    }
    c.closePath();
  }, color, 1.4);
}
function bow(g, x, y, s, color) {
  fill(g, E(x - 16 * s, y, 18 * s, 11 * s, -0.4), color, 1.2);
  fill(g, E(x + 16 * s, y, 18 * s, 11 * s, 0.4), color, 1.2);
  fill(g, E(x, y, 7 * s), color, 1.2);
}
function gift(g, x, y, w, h, box, ribbon) {
  fill(g, R(x, y, w, h, 6), box);
  fill(g, R(x - 6, y - 4, w + 12, h * 0.22, 6), box);
  g.fillStyle = ribbon;
  g.fillRect(x + w / 2 - w * 0.07, y - 4, w * 0.14, h + 4);
  bow(g, x + w / 2, y - 10, Math.min(w, h) / 90, ribbon);
}
function title(g, text, color, y) {
  g.save();
  g.textAlign = 'center';
  g.fillStyle = color;
  g.shadowColor = 'rgba(0,0,0,.3)';
  g.shadowBlur = 12;
  fitText(g, text, 460, y, 680, 72, SERIF, 'italic 700');
  g.restore();
}
function frame(g, grad) { fill(g, R(70, 70, 780, 890, 24), grad, 0); }
function snowfall(g, n, x0 = 80, y0 = 80, w = 760, h = 860) {
  for (let i = 0; i < n; i++) fill(g, E(x0 + rand() * w, y0 + rand() * h, 2 + rand() * 4), `rgba(255,255,255,${0.5 + rand() * 0.5})`, 0);
}

// ================= Làng Tuyết Đêm Noel =================
prop('snowCottage', 900, 720, (g) => {
  fill(g, R(140, 70, 70, 190, 4), '#8a3a2e');
  for (const [x, y, r] of [[175, 40, 26], [205, 10, 20], [240, -10, 16]]) fill(g, E(x, y + 20, r), 'rgba(240,244,250,.9)', 1);
  fill(g, R(130, 330, 640, 360, 6), lin(g, 0, 330, 0, 690, '#c0623c', '#9a4428'));
  for (let y = 360; y < 680; y += 36) line(g, [[140, y], [760, y]], 1.2, 'rgba(70,30,20,.25)');
  fill(g, P([[60, 360], [450, 70], [840, 360]]), lin(g, 0, 70, 0, 360, '#4a6a8a', '#2e4a66'));
  snowCap(g, 60, 840, 345, 46);
  fill(g, P([[440, 90], [450, 80], [460, 90], [652, 232], [248, 232]]), '#fbfdff', 1.2);
  for (const [x, c] of [[220, '#ff6b6b'], [300, '#ffd24a'], [380, '#6bd0ff'], [520, '#9bff8a'], [600, '#ff6b6b'], [680, '#ffd24a']]) {
    const y = 380 - Math.abs(450 - x) * 0.08;
    glow(g, x, y, 26, 'rgba(255,230,150,.8)');
    fill(g, E(x, y, 9, 12), c, 1);
  }
  for (const x of [190, 590]) {
    glow(g, x + 60, 470, 120, 'rgba(255,214,120,.75)');
    fill(g, R(x, 420, 120, 110, 8), '#ffd877');
    line(g, [[x + 60, 420], [x + 60, 530]], 5, '#7a3a22');
    line(g, [[x, 475], [x + 120, 475]], 5, '#7a3a22');
    fill(g, R(x - 10, 528, 140, 16, 4), '#fbfdff', 1.2);
  }
  fill(g, (c) => { c.moveTo(380, 690); c.lineTo(380, 520); c.arc(450, 520, 70, Math.PI, 0); c.lineTo(520, 690); c.closePath(); }, '#5e2a1a');
  for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; fill(g, E(450 + Math.cos(a) * 34, 540 + Math.sin(a) * 34, 12, 9, a), i % 2 ? '#2f7a45' : '#3f8f52', 0.8); }
  bow(g, 450, 574, 0.9, '#d42a2a');
  fill(g, E(500, 610, 7), '#f0c050', 1);
  fill(g, (c) => { c.moveTo(20, 720); c.quadraticCurveTo(200, 650, 450, 680); c.quadraticCurveTo(700, 650, 880, 720); c.closePath(); }, '#fbfdff', 1.4);
});

function snowPineAt(g, x, base, h) {
  fill(g, R(x - h * 0.04, base - h * 0.12, h * 0.08, h * 0.12, 3), '#6a4228');
  for (let k = 0; k < 5; k++) {
    const y = base - h * (0.1 + k * 0.17), w = h * (0.34 - k * 0.055), top = y - h * 0.26;
    fill(g, P([[x, top], [x + w, y], [x - w, y]]), lin(g, x - w, 0, x + w, 0, '#3f7d55', '#255a3c', '#163f2a'), 1.4);
    fill(g, (c) => { c.moveTo(x - w * 0.95, y); c.quadraticCurveTo(x - w * 0.4, y - h * 0.06, x, y - h * 0.03); c.quadraticCurveTo(x + w * 0.4, y - h * 0.07, x + w * 0.95, y); c.quadraticCurveTo(x, y + h * 0.03, x - w * 0.95, y); }, '#f6faff', 1);
  }
  fill(g, (c) => { c.moveTo(x, base - h * 0.95); c.lineTo(x + h * 0.06, base - h * 0.84); c.lineTo(x - h * 0.06, base - h * 0.84); c.closePath(); }, '#f6faff', 1);
}
prop('snowPine', 380, 640, (g) => snowPineAt(g, 190, 630, 620));

prop('santa', 440, 560, (g) => {
  fill(g, P([[300, 150], [420, 230], [400, 400], [260, 380]]), '#9a6a3a');
  fill(g, E(350, 160, 50, 30), '#9a6a3a');
  line(g, [[320, 170], [350, 185], [380, 170]], 3);
  for (const s of [-1, 1]) fill(g, R(220 + s * 40 - 26, 470, 52, 80, 14), '#2b2224');
  fill(g, P([[120, 480], [160, 250], [280, 250], [320, 480]]), lin(g, 0, 250, 0, 480, '#e03a36', '#b21f22'));
  fill(g, R(116, 462, 208, 28, 12), '#fbf7f0');
  fill(g, R(212, 250, 16, 220, 4), '#fbf7f0', 1.2);
  fill(g, R(140, 380, 160, 26, 4), '#2b2224');
  fill(g, R(204, 378, 32, 30, 4), '#f0c050', 1.4);
  for (const s of [-1, 1]) {
    fill(g, R(220 + s * 92 - 22, 270, 44, 130, 20), '#c92a2a');
    fill(g, E(220 + s * 92, 410, 24, 20), '#2f6b45');
  }
  fill(g, E(220, 190, 58, 56), '#f8d2b8');
  fill(g, (c) => { c.moveTo(150, 190); c.quadraticCurveTo(150, 330, 220, 345); c.quadraticCurveTo(290, 330, 290, 190); c.quadraticCurveTo(220, 230, 150, 190); }, '#fbfbf8');
  fill(g, E(200, 220, 22, 12, 0.3), '#fbfbf8', 1);
  fill(g, E(240, 220, 22, 12, -0.3), '#fbfbf8', 1);
  fill(g, E(220, 200, 11, 9), '#e88a7a', 1);
  for (const s of [-1, 1]) fill(g, E(220 + s * 22, 180, 5, 6), '#2b2224', 0);
  for (const s of [-1, 1]) fill(g, E(220 + s * 36, 205, 10, 6), 'rgba(240,120,110,.45)', 0);
  fill(g, (c) => { c.moveTo(158, 150); c.quadraticCurveTo(210, 30, 320, 110); c.lineTo(290, 150); c.closePath(); }, '#d42a2a');
  fill(g, R(150, 136, 140, 30, 14), '#fbf7f0');
  fill(g, E(326, 116, 18), '#fbf7f0');
});

prop('reindeer', 480, 460, (g) => {
  for (const [x0, x1] of [[150, 140], [190, 200], [320, 310], [360, 370]]) fill(g, R(Math.min(x0, x1) - 10, 280, 22, 150, 10), '#8a5a36');
  for (const x of [140, 200, 310, 370]) fill(g, R(x - 13, 420, 26, 22, 6), '#3a2a22');
  fill(g, E(260, 270, 140, 70), lin(g, 0, 200, 0, 340, '#b07a4a', '#8a5a36'));
  fill(g, E(260, 300, 90, 34), '#e8cfae', 0);
  fill(g, E(118, 250, 18, 26, -0.5), '#fbf7f0', 1.2);
  fill(g, P([[340, 240], [380, 140], [430, 160], [400, 260]]), '#a06c40');
  fill(g, E(410, 130, 48, 40, 0.2), '#b07a4a');
  fill(g, E(445, 150, 24, 18, 0.3), '#d8b48a', 1.2);
  glow(g, 462, 148, 26, 'rgba(255,80,80,.7)');
  fill(g, E(462, 148, 12), '#e0303a', 1.2);
  fill(g, E(400, 118, 7, 8), '#2b2224', 0);
  fill(g, E(372, 100, 18, 9, -0.7), '#8a5a36', 1.2);
  for (const s of [-1, 1]) {
    const bx = 400 + s * 16;
    line(g, [[bx, 92], [bx + s * 10, 50], [bx + s * 30, 10]], 8, '#6a4228');
    line(g, [[bx + s * 6, 62], [bx + s * 34, 52], [bx + s * 46, 30]], 6, '#6a4228');
    line(g, [[bx + s * 14, 36], [bx - s * 6, 20], [bx - s * 10, 4]], 6, '#6a4228');
  }
  line(g, [[350, 250], [380, 230], [420, 210]], 10, '#c92a2a');
  fill(g, E(372, 262, 14), '#f0c050', 1.4);
});

prop('candyCanes', 300, 420, (g) => {
  for (const [x, s] of [[110, 1], [210, 0.85]]) {
    g.save();
    g.translate(x, 410);
    g.scale(s, s);
    const path = new Path2D('M0 0 L0 -300 C0 -380 -100 -380 -100 -300');
    g.lineWidth = 40; g.strokeStyle = INK; g.stroke(path);
    g.lineWidth = 36; g.strokeStyle = '#fbfbf8'; g.stroke(path);
    g.setLineDash([22, 22]); g.lineWidth = 36; g.strokeStyle = '#d42a2a'; g.stroke(path);
    g.restore();
    g.setLineDash([]);
  }
  bow(g, 120, 150, 1, '#2f7a45');
});

prop('xmasGifts', 540, 380, (g) => {
  gift(g, 40, 170, 200, 200, '#d42a2a', '#f0c050');
  gift(g, 250, 210, 240, 160, '#2f7a45', '#fbf7f0');
  gift(g, 150, 60, 150, 112, '#f0c050', '#d42a2a');
  gift(g, 330, 110, 110, 98, '#6aa8e4', '#fbf7f0');
});

BACKDROPS.xmasVillage = (g, card) => {
  frame(g, lin(g, 0, 70, 0, 960, '#0d1838', '#1d3566', '#4a6aa0'));
  g.save();
  g.globalAlpha = 0.5;
  for (let i = 0; i < 3; i++) fill(g, (c) => { c.moveTo(70, 380 + i * 40); c.bezierCurveTo(300, 250 + i * 30, 600, 470 + i * 20, 850, 330 + i * 40); c.lineTo(850, 380 + i * 40); c.bezierCurveTo(600, 520, 300, 300 + i * 30, 70, 430 + i * 40); c.closePath(); }, ['#3fe0a8', '#5ab8f0', '#9a7ae8'][i], 0);
  g.restore();
  seed = 211;
  for (let i = 0; i < 160; i++) fill(g, E(90 + rand() * 740, 90 + rand() * 520, 1 + rand() * 2.5), '#fff', 0);
  glow(g, 640, 330, 180, 'rgba(255,240,190,.55)');
  fill(g, E(640, 330, 95), '#fdf3c4', 0);
  g.fillStyle = 'rgba(20,24,50,.85)';
  g.save();
  g.translate(510, 300);
  g.scale(0.9, 0.9);
  for (let i = 0; i < 3; i++) {
    const x = 60 + i * 70;
    g.beginPath(); g.ellipse(x, 30, 26, 12, 0, 0, TAU); g.fill();
    g.fillRect(x + 14, 6, 6, 20);
    g.beginPath(); g.moveTo(x + 16, 6); g.lineTo(x + 6, -14); g.lineTo(x + 24, -4); g.fill();
    g.fillRect(x - 20, 36, 4, 22); g.fillRect(x + 14, 36, 4, 22);
  }
  g.beginPath(); g.moveTo(-60, 20); g.quadraticCurveTo(-60, 60, -10, 60); g.lineTo(40, 60); g.lineTo(40, 30); g.lineTo(-20, 30); g.lineTo(-30, 0); g.closePath(); g.fill();
  g.fillRect(-60, 62, 110, 5);
  g.strokeStyle = 'rgba(20,24,50,.85)'; g.lineWidth = 2; g.beginPath(); g.moveTo(40, 34); g.lineTo(200, 30); g.stroke();
  g.restore();
  fill(g, (c) => { c.moveTo(70, 760); c.quadraticCurveTo(260, 640, 470, 740); c.quadraticCurveTo(680, 650, 850, 720); c.lineTo(850, 960); c.lineTo(70, 960); c.closePath(); }, '#dce8f6', 0);
  fill(g, (c) => { c.moveTo(70, 840); c.quadraticCurveTo(330, 740, 560, 830); c.quadraticCurveTo(720, 780, 850, 810); c.lineTo(850, 960); c.lineTo(70, 960); c.closePath(); }, '#f4f8fd', 0);
  for (const [x, y, s] of [[150, 760, 0.6], [240, 720, 0.45], [720, 730, 0.55], [800, 760, 0.4]]) {
    g.fillStyle = '#28406a';
    g.fillRect(x - 40 * s, y - 70 * s, 80 * s, 70 * s);
    g.beginPath(); g.moveTo(x - 52 * s, y - 70 * s); g.lineTo(x, y - 120 * s); g.lineTo(x + 52 * s, y - 70 * s); g.fill();
    g.fillStyle = '#ffd877';
    g.fillRect(x - 12 * s, y - 50 * s, 24 * s, 22 * s);
  }
  snowfall(g, 90);
  title(g, card.cover, '#fff5d6', 200);
};

FLOORS.xmasVillage = (g) => {
  seed = 223;
  for (let i = 0; i < 40; i++) {
    const x = 200 + i * 26, y = 760 - i * 12 + Math.sin(i) * 20;
    fill(g, E(x + (i % 2) * 22, y, 9, 13, 0.6), 'rgba(160,180,210,.35)', 0);
  }
  for (let i = 0; i < 160; i++) fill(g, E(rand() * 1400, rand() * 1000, 2 + rand() * 3), 'rgba(170,200,240,.45)', 0);
};

// ================= Đêm Noel Bên Lò Sưởi =================
prop('fireplace', 900, 660, (g) => {
  fill(g, R(80, 120, 740, 540, 8), lin(g, 0, 120, 0, 660, '#d8c2a8', '#b89e80'));
  g.save();
  g.beginPath();
  g.rect(84, 124, 732, 532);
  g.clip();
  for (let y = 150; y < 650; y += 44) for (let x = 50 + ((y / 44) % 2) * 40; x < 830; x += 80) fill(g, R(x, y, 74, 38, 4), 'rgba(160,100,70,.28)', 0);
  g.restore();
  fill(g, R(40, 100, 820, 50, 8), '#7a4a2e');
  fill(g, (c) => { c.moveTo(250, 660); c.lineTo(250, 360); c.arc(450, 360, 200, Math.PI, 0); c.lineTo(650, 660); c.closePath(); }, '#2a1a16');
  glow(g, 450, 560, 230, 'rgba(255,170,60,.85)');
  fill(g, R(320, 590, 260, 34, 14), '#6a3a1e');
  fill(g, R(350, 565, 220, 30, 14), '#8a4a26');
  for (const [x, h, c] of [[390, 170, '#f04a1a'], [450, 230, '#ff7a1a'], [510, 160, '#f04a1a'], [450, 150, '#ffd24a'], [420, 110, '#ffe68a'], [485, 100, '#ffe68a']]) {
    fill(g, (k) => { k.moveTo(x - 40, 575); k.quadraticCurveTo(x - 46, 575 - h * 0.6, x, 575 - h); k.quadraticCurveTo(x + 46, 575 - h * 0.6, x + 40, 575); k.closePath(); }, c, 0);
  }
  for (let x = 70; x < 840; x += 30) fill(g, E(x, 100 + Math.sin(x / 40) * 8, 22, 14, x / 50), x % 60 ? '#2f7a45' : '#3f8f52', 0.8);
  for (const x of [150, 330, 570, 750]) { fill(g, E(x, 96, 10), '#d42a2a', 1); }
  for (const [x, c] of [[170, '#d42a2a'], [320, '#2f7a45'], [580, '#d42a2a'], [730, '#2f7a45']]) {
    fill(g, (k) => { k.moveTo(x - 30, 150); k.lineTo(x + 30, 150); k.lineTo(x + 30, 260); k.quadraticCurveTo(x + 30, 300, x + 70, 300); k.quadraticCurveTo(x + 96, 330, x + 60, 340); k.lineTo(x - 10, 340); k.quadraticCurveTo(x - 30, 330, x - 30, 290); k.closePath(); }, c);
    fill(g, R(x - 36, 140, 72, 34, 10), '#fbf7f0');
    for (let k = 0; k < 3; k++) fill(g, E(x - 10 + k * 14, 220 + k * 24, 5), '#fbf7f0', 0);
  }
  for (const x of [200, 700]) {
    fill(g, R(x - 12, 40, 24, 62, 4), '#fbf3e0');
    glow(g, x, 30, 40, 'rgba(255,210,120,.9)');
    fill(g, E(x, 28, 7, 14), '#ffb030', 0);
  }
});

prop('xmasTreeBig', 600, 860, (g) => {
  fill(g, P([[230, 860], [370, 860], [390, 760], [210, 760]]), '#c92a2a');
  fill(g, R(200, 748, 200, 26, 8), '#e04a3a');
  fill(g, R(285, 700, 30, 60, 4), '#6a4228');
  for (let k = 0; k < 5; k++) {
    const y = 720 - k * 125, w = 260 - k * 46;
    fill(g, (c) => { c.moveTo(300, y - 190); for (let s = 0; s <= 8; s++) c.lineTo(300 + w - (w * 2 * s) / 8, y + (s % 2 ? -14 : 10)); c.closePath(); }, lin(g, 300 - w, 0, 300 + w, 0, '#3f8f58', '#2a6a44', '#184a30'));
  }
  for (let k = 0; k < 4; k++) {
    const y = 640 - k * 125, w = 220 - k * 46;
    line(g, [[300 - w, y], [300, y + 40], [300 + w * 0.9, y - 20]], 6, '#f0c050');
  }
  seed = 41;
  const colors = ['#e0303a', '#f0c050', '#6aa8e4', '#fbf7f0', '#c76ad8'];
  for (let i = 0; i < 34; i++) {
    const k = Math.floor(rand() * 5), y = 700 - k * 125 - rand() * 120, half = (260 - k * 46) * ((700 - k * 125 - y + 20) / 210) * 0.85;
    const x = 300 + (rand() * 2 - 1) * half;
    glow(g, x, y, 18, 'rgba(255,230,160,.5)');
    fill(g, E(x, y, 11), colors[i % colors.length], 1.2);
  }
  glow(g, 300, 70, 90, 'rgba(255,230,140,.9)');
  star(g, 300, 72, 52, '#ffd24a');
});

prop('armchair', 480, 460, (g) => {
  for (const x of [110, 370]) fill(g, R(x - 10, 390, 20, 64, 6), '#5a3220');
  fill(g, R(100, 40, 280, 280, 60), lin(g, 0, 40, 0, 320, '#b8343c', '#8a2028'));
  for (let x = 150; x < 360; x += 50) line(g, [[x, 70], [x, 290]], 2, 'rgba(60,10,20,.3)');
  fill(g, R(80, 270, 320, 130, 40), '#a02a32');
  for (const x of [40, 360]) fill(g, R(x, 180, 80, 220, 36), '#c03a42');
  g.save();
  g.beginPath();
  g.moveTo(230, 150); g.lineTo(350, 160); g.lineTo(366, 330); g.lineTo(246, 336); g.closePath();
  g.fillStyle = '#f4e6c8'; g.fill();
  g.clip();
  for (let k = 0; k < 6; k++) { g.fillStyle = 'rgba(47,122,69,.45)'; g.fillRect(230 + k * 26, 140, 9, 210); g.fillRect(220, 160 + k * 30, 160, 9); }
  g.restore();
  g.strokeStyle = INK; g.lineWidth = 1.6; g.beginPath(); g.moveTo(230, 150); g.lineTo(350, 160); g.lineTo(366, 330); g.lineTo(246, 336); g.closePath(); g.stroke();
  for (let x = 250; x < 366; x += 12) line(g, [[x, 334], [x - 2, 352]], 3, '#e8d4b0');
});

prop('catSleep', 400, 240, (g) => {
  fill(g, E(200, 190, 180, 44), '#6a8ac0');
  fill(g, E(200, 178, 160, 30), '#86a6d6', 0);
  fill(g, E(200, 135, 110, 64), lin(g, 0, 70, 0, 200, '#f6b46a', '#e08a3a'));
  for (let i = 0; i < 4; i++) line(g, [[150 + i * 30, 85], [145 + i * 30, 105], [150 + i * 30, 125]], 4, 'rgba(160,80,20,.5)');
  line(g, [[300, 160], [330, 110], [270, 80]], 22, INK);
  line(g, [[300, 160], [330, 110], [270, 80]], 18, '#e89a4a');
  fill(g, E(110, 140, 52, 44), '#f6b46a');
  for (const s of [-1, 1]) fill(g, P([[110 + s * 20, 108], [110 + s * 44, 80], [110 + s * 44, 122]]), '#f0a050', 1.4);
  for (const s of [-1, 1]) line(g, [[110 + s * 22, 142], [110 + s * 14, 148], [110 + s * 6, 142]], 3);
  fill(g, E(110, 156, 5, 4), '#e86a6a', 0);
  g.fillStyle = 'rgba(80,100,160,.8)';
  g.font = `700 34px ${SERIF}`;
  g.fillText('z', 60, 70);
  g.font = `700 24px ${SERIF}`;
  g.fillText('z', 40, 40);
});

prop('cocoa', 340, 280, (g) => {
  for (const [x, c] of [[90, '#d42a2a'], [230, '#2f7a45']]) {
    for (let i = 0; i < 2; i++) line(g, [[x - 14 + i * 26, 110], [x - 30 + i * 26, 70], [x - 10 + i * 26, 20]], 6, 'rgba(255,255,255,.7)');
    fill(g, (k) => { k.arc(x + 64, 190, 30, -1.2, 1.2); }, 'rgba(0,0,0,0)', 10);
    line(g, [[x + 58, 165], [x + 96, 190], [x + 58, 220]], 12, c);
    fill(g, R(x - 64, 120, 128, 150, 22), c);
    fill(g, E(x, 124, 62, 14), '#6a3a1e');
    for (let i = 0; i < 4; i++) fill(g, R(x - 40 + i * 20, 108 + (i % 2) * 6, 18, 16, 4), '#fbf7f0', 1);
    for (let i = 0; i < 6; i++) fill(g, E(x - 40 + i * 16, 200, 4), '#fbf7f0', 0);
  }
});

BACKDROPS.xmasHearth = (g, card) => {
  frame(g, lin(g, 0, 70, 0, 960, '#2f5a46', '#244a3a'));
  for (let x = 90; x < 850; x += 60) fill(g, R(x, 70, 24, 890, 0), 'rgba(255,240,200,.06)', 0);
  seed = 233;
  for (let y = 120; y < 940; y += 90) for (let x = 120 + ((y / 90) % 2) * 30; x < 830; x += 120) star(g, x, y, 8, 'rgba(255,214,120,.35)', 4);
  fill(g, R(240, 330, 440, 420, 16), '#5a3a26', 0);
  fill(g, R(262, 352, 396, 376, 6), lin(g, 0, 352, 0, 728, '#0e1a3a', '#2c4a7a'));
  seed = 241;
  for (let i = 0; i < 40; i++) fill(g, E(270 + rand() * 380, 360 + rand() * 360, 2 + rand() * 3), '#fff', 0);
  fill(g, E(560, 450, 40), '#fdf3c4', 0);
  fill(g, (c) => { c.moveTo(262, 640); c.quadraticCurveTo(420, 590, 658, 650); c.lineTo(658, 728); c.lineTo(262, 728); c.closePath(); }, '#eef4fb', 0);
  fill(g, R(452, 352, 16, 376, 0), '#5a3a26', 0);
  fill(g, R(262, 532, 396, 14, 0), '#5a3a26', 0);
  fill(g, R(226, 738, 468, 26, 6), '#6a4a30', 0);
  for (let x = 90; x < 840; x += 28) fill(g, E(x, 120 + Math.sin(x / 50) * 26, 20, 13, x / 40), x % 56 ? '#2f7a45' : '#3f8f52', 0);
  for (let x = 120; x < 840; x += 90) { glow(g, x, 130 + Math.sin(x / 50) * 26, 26, 'rgba(255,220,140,.7)'); fill(g, E(x, 130 + Math.sin(x / 50) * 26, 8, 11), ['#ff6b6b', '#ffd24a', '#6bd0ff'][(x / 90) % 3 | 0], 0); }
  title(g, card.cover, '#ffe9b0', 250);
};

FLOORS.xmasHearth = (g) => {
  for (let y = 0; y < 1000; y += 90) for (let x = (y / 90) % 2 ? -100 : 0; x < 1400; x += 260) fill(g, R(x, y, 256, 86, 4), 'rgba(140,90,50,.16)', 0);
  fill(g, E(700, 620, 420, 230), 'rgba(170,40,50,.55)', 0);
  fill(g, E(700, 620, 360, 190), 'rgba(240,220,180,.35)', 0);
  fill(g, E(700, 620, 290, 150), 'rgba(170,40,50,.45)', 0);
};

// ================= Chợ Hoa Ngày Tết =================
function marigold(g, x, y, r, c1, c2) {
  for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU; fill(g, E(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.5, r * 0.36, a), c1, 0.6); }
  fill(g, E(x, y, r * 0.55), c2, 0.8);
}
function pot(g, x, y, w, h) {
  fill(g, P([[x - w / 2, y], [x + w / 2, y], [x + w * 0.38, y + h], [x - w * 0.38, y + h]]), '#c8643a');
  fill(g, R(x - w / 2 - 6, y - 8, w + 12, 22, 6), '#d8784a');
}
function blossomBranch(g, x0, y0, x1, y1, petals) {
  line(g, [[x0, y0], [(x0 + x1) / 2 + 20, (y0 + y1) / 2], [x1, y1]], 8, '#5e3a24');
  for (let i = 0; i < 16; i++) {
    const t = 0.3 + (i / 16) * 0.7, x = x0 + (x1 - x0) * t + rand() * 50 - 25, y = y0 + (y1 - y0) * t + rand() * 50 - 25;
    for (let k = 0; k < 5; k++) fill(g, E(x + Math.cos(k * 1.26) * 9, y + Math.sin(k * 1.26) * 9, 8), petals[i % petals.length], 0);
    fill(g, E(x, y, 4), '#c2185b', 0);
  }
}
prop('flowerBike', 820, 600, (g) => {
  for (const x of [190, 630]) {
    fill(g, E(x, 480, 108), 'rgba(0,0,0,0)', 0);
    g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.arc(x, 480, 104, 0, TAU); g.stroke();
    g.strokeStyle = '#3a3a3a'; g.lineWidth = 10; g.beginPath(); g.arc(x, 480, 104, 0, TAU); g.stroke();
    for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; line(g, [[x, 480], [x + Math.cos(a) * 100, 480 + Math.sin(a) * 100]], 1.5, '#888'); }
    fill(g, E(x, 480, 12), '#c8c8c8', 1.2);
  }
  for (const [a, b] of [[[190, 480], [380, 470]], [[380, 470], [330, 320]], [[330, 320], [190, 480]], [[330, 320], [560, 330]], [[560, 330], [380, 470]], [[560, 330], [630, 480]], [[560, 330], [585, 260]]]) {
    line(g, [a, b], 14, INK); line(g, [a, b], 10, '#2f6aa8');
  }
  line(g, [[560, 250], [600, 250], [620, 230]], 8, '#3a3a3a');
  fill(g, E(326, 306, 34, 12), '#3a2a22');
  fill(g, R(80, 280, 200, 20, 4), '#7a4a2e');
  blossomBranch(g, 170, 290, 40, 60, ['#f48fb1', '#f8bbd0', '#ec6f98']);
  blossomBranch(g, 200, 290, 250, 20, ['#f48fb1', '#f8bbd0', '#ec6f98']);
  blossomBranch(g, 230, 290, 360, 70, ['#ffd21f', '#ffe45c', '#f9b800']);
  fill(g, P([[600, 260], [780, 260], [760, 390], [620, 390]]), '#c89a5a');
  for (let y = 280; y < 390; y += 22) line(g, [[606, y], [774, y]], 2, 'rgba(90,60,30,.4)');
  for (const [x, y, r] of [[630, 230, 34], [690, 215, 38], [750, 230, 34], [660, 250, 30], [725, 250, 30]]) marigold(g, x, y, r, '#f9a51a', '#e8780a');
  fill(g, R(680, 140, 60, 40, 6), '#d42a2a');
  g.fillStyle = '#ffe27a'; g.font = `700 26px ${SERIF}`; g.textAlign = 'center'; g.fillText('Xuân', 710, 168);
});

prop('kumquat', 480, 660, (g) => {
  fill(g, P([[150, 540], [330, 540], [310, 650], [170, 650]]), '#f6f2ea');
  for (let i = 0; i < 3; i++) line(g, [[160 + i * 6, 560 + i * 30], [320 - i * 6, 560 + i * 30]], 4, '#2a5a9a');
  fill(g, R(140, 528, 200, 24, 8), '#2a5a9a');
  line(g, [[240, 530], [230, 440], [240, 360]], 18, '#6a4228');
  seed = 77;
  for (let i = 0; i < 130; i++) {
    const a = rand() * TAU, d = Math.sqrt(rand());
    fill(g, E(240 + Math.cos(a) * 190 * d, 250 + Math.sin(a) * 200 * d, 22, 12, rand() * 3), ['#2f7a45', '#3f8f52', '#245e38'][i % 3], 0.6);
  }
  for (let i = 0; i < 46; i++) {
    const a = rand() * TAU, d = Math.sqrt(rand()) * 0.95, x = 240 + Math.cos(a) * 180 * d, y = 250 + Math.sin(a) * 190 * d;
    fill(g, E(x, y, 13), lin(g, x - 10, y - 10, x + 10, y + 10, '#ffb84a', '#f07a10'), 1);
    fill(g, E(x - 4, y - 4, 3), 'rgba(255,255,255,.6)', 0);
  }
  for (const [x, y] of [[120, 230], [330, 180], [200, 330], [360, 320]]) {
    line(g, [[x + 16, y - 30], [x + 16, y]], 2, '#f0c050');
    fill(g, R(x, y, 32, 46, 4), '#d42a2a', 1.4);
    fill(g, E(x + 16, y + 20, 7), '#f0c050', 0);
  }
});

prop('marigolds', 560, 320, (g) => {
  for (const [x, s] of [[110, 1], [280, 1.15], [450, 1]]) {
    pot(g, x, 200, 150 * s, 110);
    for (const [dx, dy, r] of [[-42, -6, 34], [0, -30, 40], [42, -6, 34], [-20, 10, 30], [22, 12, 30]]) marigold(g, x + dx * s, 190 + dy * s, r * s, x === 280 ? '#ffcf1f' : '#f9a51a', x === 280 ? '#f0a000' : '#e8780a');
  }
});

prop('aoDai', 380, 660, (g) => {
  blossomBranch(g, 260, 260, 360, 40, ['#f48fb1', '#f8bbd0', '#ec6f98']);
  for (const s of [-1, 1]) fill(g, R(180 + s * 22 - 14, 500, 28, 150, 10), '#fbf7f0');
  fill(g, (c) => { c.moveTo(150, 250); c.lineTo(230, 250); c.quadraticCurveTo(250, 420, 280, 620); c.lineTo(200, 600); c.closePath(); }, '#e0303a');
  fill(g, (c) => { c.moveTo(150, 250); c.lineTo(230, 250); c.quadraticCurveTo(200, 430, 120, 630); c.lineTo(110, 590); c.quadraticCurveTo(140, 420, 150, 250); }, lin(g, 0, 250, 0, 630, '#d42a2a', '#a81e22'));
  fill(g, R(140, 170, 100, 120, 30), '#d42a2a');
  for (let k = 0; k < 6; k++) marigold(g, 160 + (k % 3) * 30, 200 + Math.floor(k / 3) * 40, 9, '#f0c050', '#e89a10');
  fill(g, R(240, 180, 30, 110, 14), '#d42a2a');
  fill(g, E(260, 286, 15), '#f6cdb2');
  fill(g, R(120, 180, 30, 110, 14), '#d42a2a');
  fill(g, E(140, 290, 15), '#f6cdb2');
  fill(g, R(176, 140, 28, 34, 8), '#f6cdb2');
  fill(g, E(190, 100, 48, 54), '#f6cdb2');
  fill(g, (c) => { c.moveTo(140, 100); c.quadraticCurveTo(140, 30, 190, 40); c.quadraticCurveTo(250, 30, 242, 100); c.quadraticCurveTo(250, 220, 228, 260); c.lineTo(212, 120); c.quadraticCurveTo(190, 70, 160, 110); c.lineTo(150, 180); c.closePath(); }, '#2b2224');
  for (const s of [-1, 1]) line(g, [[190 + s * 18 - 6, 104], [190 + s * 18, 100], [190 + s * 18 + 6, 104]], 3);
  line(g, [[180, 128], [190, 134], [200, 128]], 3, '#c44a4a');
  for (const s of [-1, 1]) fill(g, E(190 + s * 26, 120, 9, 5), 'rgba(240,120,110,.4)', 0);
  fill(g, E(232, 66, 10), '#ffd21f', 1);
});

BACKDROPS.tetMarket = (g, card) => {
  frame(g, lin(g, 0, 70, 0, 960, '#ffe9c4', '#fcd2a6', '#f7b98a'));
  glow(g, 460, 330, 260, 'rgba(255,240,200,.9)');
  const facades = [['#f6d36a', 90], ['#9fd0c8', 230], ['#f4a48a', 370], ['#f6d36a', 510], ['#b8c8f0', 650], ['#f4a48a', 790]];
  for (const [c, x] of facades) {
    const top = 430 + ((x / 140) % 2) * 50;
    fill(g, R(x - 66, top, 132, 960 - top, 2), c, 1.2);
    fill(g, P([[x - 76, top], [x, top - 40], [x + 76, top]]), '#a43a28', 1.2);
    for (const dy of [50, 170]) {
      fill(g, R(x - 44, top + dy, 34, 60, 3), '#4a6a5a', 1);
      fill(g, R(x + 10, top + dy, 34, 60, 3), '#4a6a5a', 1);
    }
    fill(g, R(x - 56, top + 128, 112, 10, 2), '#7a4a2e', 0);
    fill(g, P([[x + 50, top + 20], [x + 50, top + 70], [x + 92, top + 45]]), '#d42a2a', 0.8);
    star(g, x + 64, top + 45, 7, '#ffd24a');
  }
  for (let k = 0; k < 2; k++) {
    const y = 380 + k * 40;
    line(g, [[70, y], [460, y + 50], [850, y]], 2, '#6a4a2a');
    for (let i = 1; i < 12; i++) {
      const t = i / 12, x = 70 + 780 * t, yy = y + 4 * 50 * t * (1 - t) * 1;
      fill(g, E(x, yy + 18, 14, 18), k ? '#ffb020' : '#d42a2a', 1);
    }
  }
  seed = 251;
  for (let i = 0; i < 60; i++) fill(g, E(90 + rand() * 740, 260 + rand() * 600, 6, 4, rand() * 3), ['#f48fb1', '#ffd21f'][i % 2], 0);
  title(g, card.cover, '#b3201c', 220);
};

FLOORS.tetMarket = (g) => {
  for (let y = 0; y < 1000; y += 100) for (let x = (y / 100) % 2 ? -60 : 0; x < 1400; x += 120) fill(g, R(x + 3, y + 3, 114, 94, 6), 'rgba(160,90,60,.14)', 0);
  seed = 263;
  for (let i = 0; i < 120; i++) fill(g, E(rand() * 1400, rand() * 1000, 9, 6, rand() * 3), ['rgba(244,143,177,.8)', 'rgba(255,210,31,.8)'][i % 2], 0);
};

// ================= Múa Lân Đón Xuân =================
function scales(g, x0, y0, x1, y1, color) {
  for (let y = y0; y < y1; y += 22) for (let x = x0 + ((y - y0) / 22 % 2) * 14; x < x1; x += 28) {
    g.strokeStyle = color; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 12, 0, Math.PI); g.stroke();
  }
}
prop('lionDance', 900, 600, (g) => {
  for (const x of [520, 600, 760, 840]) {
    fill(g, R(x - 26, 420, 52, 150, 20), '#ffd24a');
    fill(g, E(x, 572, 40, 22), '#fbf7f0');
    for (let k = 0; k < 4; k++) fill(g, E(x - 26 + k * 17, 560, 12), '#fbf7f0', 0.8);
  }
  fill(g, (c) => { c.moveTo(330, 200); c.quadraticCurveTo(560, 150, 880, 280); c.quadraticCurveTo(900, 380, 860, 440); c.lineTo(440, 450); c.closePath(); }, lin(g, 0, 150, 0, 450, '#ffcf3a', '#f07a10'));
  scales(g, 450, 230, 860, 420, 'rgba(200,40,30,.55)');
  for (let x = 440; x < 870; x += 22) fill(g, E(x, 450, 14, 22), x % 44 ? '#fbf7f0' : '#ff8ab0', 0.8);
  for (const [x, y] of [[880, 300], [870, 340], [884, 380]]) fill(g, E(x, y, 22, 16, 0.6), '#fbf7f0', 0.8);
  fill(g, E(250, 270, 230, 210), lin(g, 0, 60, 0, 480, '#e83a2a', '#b81e1e'));
  fill(g, (c) => { c.moveTo(60, 360); c.quadraticCurveTo(250, 520, 440, 360); c.quadraticCurveTo(250, 440, 60, 360); }, '#fbf7f0');
  for (let i = 0; i < 7; i++) fill(g, P([[110 + i * 44, 380 + Math.sin(i / 6 * Math.PI) * 30], [132 + i * 44, 380 + Math.sin(i / 6 * Math.PI) * 30], [121 + i * 44, 410 + Math.sin(i / 6 * Math.PI) * 30]]), '#fbf7f0', 1);
  fill(g, E(250, 120, 160, 70), '#2f8f52');
  for (let i = 0; i < 18; i++) { const a = Math.PI + (i / 17) * Math.PI; fill(g, E(250 + Math.cos(a) * 200, 260 + Math.sin(a) * 190, 26, 18, a), i % 2 ? '#fbf7f0' : '#ff8ab0', 1); }
  fill(g, E(250, 90, 34), lin(g, 220, 60, 280, 120, '#e8f4ff', '#8ab0d8'), 2);
  glow(g, 240, 80, 20, 'rgba(255,255,255,.9)');
  fill(g, (c) => { c.moveTo(240, 58); c.quadraticCurveTo(246, 16, 272, 6); c.quadraticCurveTo(262, 34, 262, 58); c.closePath(); }, '#ffd24a');
  for (const s of [-1, 1]) {
    const x = 250 + s * 90;
    fill(g, E(x, 220, 58, 52), '#fbf7f0', 2);
    fill(g, E(x + s * 6, 226, 30, 34), '#2b2224');
    fill(g, E(x + s * 14, 212, 10), '#fff', 0);
    for (let k = 0; k < 6; k++) line(g, [[x - 50 + k * 20, 172], [x - 54 + k * 20, 150]], 5, '#2b2224');
    fill(g, (c) => { c.moveTo(x - 64, 168); c.quadraticCurveTo(x, 130, x + 64, 168); c.quadraticCurveTo(x, 150, x - 64, 168); }, '#ffd24a');
  }
  for (let i = 0; i < 9; i++) fill(g, E(130 + i * 30, 452 + Math.sin((i / 8) * Math.PI) * 26, 13, 28), '#fbf7f0', 1);
  fill(g, (c) => { c.moveTo(196, 262); c.quadraticCurveTo(250, 236, 304, 262); c.quadraticCurveTo(330, 318, 286, 334); c.lineTo(214, 334); c.quadraticCurveTo(170, 318, 196, 262); }, '#ffd24a');
  fill(g, R(236, 254, 28, 60, 12), '#f07a10', 0);
  for (const s of [-1, 1]) fill(g, E(250 + s * 26, 318, 11, 8), '#a81e1e', 1);
  for (let i = 0; i < 6; i++) fill(g, E(150 + i * 40, 340, 8), '#ffd24a', 0.8);
});

prop('ongDia', 400, 600, (g) => {
  for (const s of [-1, 1]) fill(g, R(200 + s * 40 - 22, 490, 44, 100, 12), '#2b2224');
  fill(g, E(200, 400, 150, 130), lin(g, 0, 270, 0, 530, '#f6c84a', '#d89a1a'));
  fill(g, E(200, 420, 90, 90), '#f8d8b8');
  line(g, [[200, 380], [200, 470]], 2, 'rgba(160,100,80,.4)');
  fill(g, R(60, 330, 280, 26, 10), '#d42a2a');
  fill(g, P([[330, 230], [400, 150], [400, 320]]), '#e8d29a');
  for (let i = 0; i < 6; i++) line(g, [[330, 240 + i * 4], [398, 160 + i * 30]], 2, 'rgba(140,100,40,.6)');
  fill(g, E(330, 250, 22, 18), '#f8d8b8');
  fill(g, E(200, 170, 116, 112), lin(g, 0, 60, 0, 280, '#ffc0b0', '#f49a8a'));
  for (const s of [-1, 1]) {
    line(g, [[200 + s * 56 - 24, 140], [200 + s * 56, 124], [200 + s * 56 + 24, 140]], 7);
    fill(g, E(200 + s * 66, 190, 22, 14), 'rgba(240,80,90,.4)', 0);
  }
  fill(g, (c) => { c.moveTo(130, 200); c.quadraticCurveTo(200, 300, 270, 200); c.quadraticCurveTo(200, 230, 130, 200); }, '#b8303a');
  fill(g, (c) => { c.moveTo(150, 210); c.quadraticCurveTo(200, 240, 250, 210); c.lineTo(245, 220); c.quadraticCurveTo(200, 245, 155, 220); c.closePath(); }, '#fbf7f0', 0);
  fill(g, E(200, 100, 70, 20), 'rgba(255,255,255,.3)', 0);
});

prop('lionDrum', 440, 420, (g) => {
  for (const [a, b] of [[[100, 400], [160, 230]], [[340, 400], [280, 230]], [[220, 410], [220, 260]]]) { line(g, [a, b], 18, INK); line(g, [a, b], 14, '#7a4a2e'); }
  fill(g, R(80, 130, 280, 170, 30), lin(g, 0, 130, 0, 300, '#e03a2a', '#a81e1e'));
  fill(g, E(220, 130, 140, 40), '#f4e2c0');
  fill(g, E(220, 130, 90, 24), 'rgba(200,160,100,.35)', 0);
  for (let x = 96; x < 350; x += 22) { fill(g, E(x, 150, 5), '#f0c050', 0.8); fill(g, E(x, 282, 5), '#f0c050', 0.8); }
  fill(g, E(220, 215, 36), '#f0c050', 1.4);
  g.fillStyle = '#b81e1e'; g.font = `700 40px ${SERIF}`; g.textAlign = 'center'; g.fillText('福', 220, 230);
  line(g, [[300, 40], [250, 110]], 10, '#7a4a2e');
  line(g, [[150, 30], [200, 108]], 10, '#7a4a2e');
  fill(g, E(300, 36, 12), '#d42a2a', 1);
  fill(g, E(150, 26, 12), '#d42a2a', 1);
});

BACKDROPS.tetLion = (g, card) => {
  frame(g, lin(g, 0, 70, 0, 960, '#2a0e2e', '#6a1430', '#b8302a'));
  seed = 271;
  for (const [x, y, r, c] of [[200, 330, 110, '#ffd24a'], [650, 280, 130, '#ff7aa8'], [430, 470, 90, '#7ad8ff'], [760, 520, 80, '#ffd24a'], [140, 560, 70, '#ff9a4a']]) {
    glow(g, x, y, r * 0.8, 'rgba(255,230,180,.35)');
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * TAU, d = r * (0.75 + rand() * 0.3);
      line(g, [[x + Math.cos(a) * r * 0.2, y + Math.sin(a) * r * 0.2], [x + Math.cos(a) * d, y + Math.sin(a) * d]], 3, c);
      fill(g, E(x + Math.cos(a) * (d + 8), y + Math.sin(a) * (d + 8), 4), c, 0);
    }
  }
  g.fillStyle = '#3a0e1e';
  for (const [x, w, h] of [[160, 220, 170], [460, 300, 230], [760, 220, 160]]) {
    const top = 960 - 120 - h;
    g.fillRect(x - w / 2 + 20, top + 40, w - 40, h + 120);
    g.beginPath(); g.moveTo(x - w / 2 - 20, top + 50); g.quadraticCurveTo(x - w / 4, top + 30, x, top); g.quadraticCurveTo(x + w / 4, top + 30, x + w / 2 + 20, top + 50); g.closePath(); g.fill();
    g.fillStyle = '#ffcf6a';
    for (let k = 0; k < 3; k++) g.fillRect(x - 50 + k * 40, top + 80, 22, 30);
    g.fillStyle = '#3a0e1e';
  }
  for (let i = 1; i < 9; i++) {
    const x = 70 + i * 87, y = 760 + Math.sin(i) * 10;
    glow(g, x, y, 34, 'rgba(255,120,80,.6)');
    fill(g, E(x, y, 18, 22), '#e83a2a', 1);
  }
  title(g, card.cover, '#ffe27a', 200);
};

FLOORS.tetLion = (g) => {
  seed = 281;
  for (let i = 0; i < 260; i++) fill(g, R(rand() * 1400, rand() * 1000, 14, 7, 2), ['rgba(220,40,30,.55)', 'rgba(240,190,60,.55)'][i % 2], 0);
  for (let x = 120; x < 1400; x += 240) for (let y = 120; y < 1000; y += 240) {
    g.strokeStyle = 'rgba(180,60,30,.25)'; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 60, 0, TAU); g.stroke();
  }
};

// ================= Dùng chung cho các mẫu Noel nhiều màu =================
const RAINBOW = ['#e8403a', '#f0c040', '#3a7ad8', '#4ab870', '#a858d0', '#ff8a3a'];
function archWin(g, x, y, w, h, colors) {
  const path = (c) => { c.moveTo(x, y + h); c.lineTo(x, y + w / 2); c.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w, y + h); c.closePath(); };
  fill(g, path, lin(g, 0, y, 0, y + h, ...colors), 2.4);
  line(g, [[x + w / 2, y + 4], [x + w / 2, y + h]], 2, 'rgba(60,40,40,.6)');
  for (let k = 1; k < 3; k++) line(g, [[x, y + w / 2 + ((h - w / 2) * k) / 3], [x + w, y + w / 2 + ((h - w / 2) * k) / 3]], 2, 'rgba(60,40,40,.6)');
}
function roseWindow(g, x, y, r) {
  glow(g, x, y, r * 1.8, 'rgba(255,220,150,.7)');
  fill(g, E(x, y, r + 10), '#e8dcc4', 2);
  for (let i = 0; i < 12; i++) {
    const a0 = (i / 12) * TAU, a1 = ((i + 1) / 12) * TAU;
    fill(g, (c) => { c.moveTo(x, y); c.arc(x, y, r, a0, a1); c.closePath(); }, RAINBOW[i % RAINBOW.length], 1.6);
  }
  for (let i = 0; i < 12; i++) { const a = ((i + 0.5) / 12) * TAU; fill(g, E(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.13), 'rgba(255,255,255,.55)', 0); }
  fill(g, E(x, y, r * 0.3), '#f0c040', 1.6);
  star(g, x, y, r * 0.2, '#fff6d0');
}
function bulbs(g, pts, step = 26) {
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / step));
    for (let k = 0; k < n; k++) {
      const x = x0 + ((x1 - x0) * k) / n, y = y0 + ((y1 - y0) * k) / n;
      glow(g, x, y, 14, 'rgba(255,230,150,.75)');
      fill(g, E(x, y, 5, 6), RAINBOW[(i * 7 + k) % RAINBOW.length], 0.8);
    }
  }
}
function cross(g, x, y, s, color = '#f0c040') {
  fill(g, R(x - 4 * s, y, 8 * s, 40 * s, 2), color, 1.2);
  fill(g, R(x - 14 * s, y + 10 * s, 28 * s, 8 * s, 2), color, 1.2);
}
function face(g, x, y, r, mouth = 'smile') {
  fill(g, E(x, y, r), '#f8d2b8', 1.4);
  for (const s of [-1, 1]) fill(g, E(x + s * r * 0.36, y - r * 0.05, r * 0.09, r * 0.12), '#2b2224', 0);
  for (const s of [-1, 1]) fill(g, E(x + s * r * 0.55, y + r * 0.3, r * 0.18, r * 0.11), 'rgba(240,120,110,.45)', 0);
  if (mouth === 'sing') fill(g, E(x, y + r * 0.42, r * 0.16, r * 0.2), '#a83a3a', 0);
  else line(g, [[x - r * 0.22, y + r * 0.35], [x, y + r * 0.5], [x + r * 0.22, y + r * 0.35]], 2.4, '#a83a3a');
}

// ================= Nhà Thờ Đêm Thánh =================
prop('church', 900, 900, (g) => {
  fill(g, R(290, 846, 320, 54, 4), '#cfc8bc');
  fill(g, R(320, 820, 260, 30, 4), '#ddd6ca');
  for (const x of [130, 650]) {
    fill(g, R(x, 330, 120, 530, 4), lin(g, 0, 330, 0, 860, '#f8f0e0', '#e4d6bc'));
    fill(g, P([[x - 12, 340], [x + 60, 170], [x + 132, 340]]), lin(g, x, 0, x + 120, 0, '#5a7ac0', '#2e4a8a'));
    cross(g, x + 60, 128, 1, '#f0c040');
    archWin(g, x + 34, 390, 52, 130, ['#3a7ad8', '#a858d0', '#e8403a']);
    archWin(g, x + 34, 580, 52, 130, ['#f0c040', '#4ab870', '#3a7ad8']);
    fill(g, E(x + 60, 365, 16), '#f0c040', 1.4);
  }
  fill(g, R(240, 430, 420, 430, 4), lin(g, 0, 430, 0, 860, '#fbf4e6', '#eadcc2'));
  fill(g, P([[226, 440], [450, 286], [674, 440]]), lin(g, 0, 286, 0, 440, '#d4605a', '#a8383a'));
  fill(g, R(370, 160, 160, 290, 4), lin(g, 0, 160, 0, 450, '#fbf4e6', '#eadcc2'));
  fill(g, P([[356, 172], [450, 24], [544, 172]]), lin(g, 356, 0, 544, 0, '#6a8ad0', '#2e4a8a'));
  cross(g, 450, -12, 1.1, '#ffd24a');
  glow(g, 450, 6, 50, 'rgba(255,230,140,.8)');
  fill(g, E(450, 236, 30), '#fbf4e6', 1.6);
  fill(g, E(450, 236, 24), '#f6e8c8', 0);
  line(g, [[450, 236], [450, 218]], 3, '#2b2224');
  line(g, [[450, 236], [464, 240]], 3, '#2b2224');
  fill(g, (c) => { c.moveTo(418, 440); c.lineTo(418, 330); c.arc(450, 330, 32, Math.PI, 0); c.lineTo(482, 440); c.closePath(); }, '#2b3a5a');
  fill(g, E(450, 360, 20, 24), '#f0c040', 1.4);
  line(g, [[450, 384], [450, 398]], 4, '#a8781a');
  roseWindow(g, 450, 560, 74);
  glow(g, 450, 760, 140, 'rgba(255,200,110,.8)');
  fill(g, (c) => { c.moveTo(384, 820); c.lineTo(384, 720); c.arc(450, 720, 66, Math.PI, 0); c.lineTo(516, 820); c.closePath(); }, lin(g, 0, 660, 0, 820, '#ffe6a0', '#ffb84a'), 3);
  line(g, [[450, 660], [450, 820]], 3, '#a8681a');
  for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU; fill(g, E(450 + Math.cos(a) * 26, 636 + Math.sin(a) * 26, 10, 7, a), i % 2 ? '#2f7a45' : '#3f8f52', 0.8); }
  bow(g, 450, 660, 0.7, '#d42a2a');
  for (const x of [270, 590]) archWin(g, x, 640, 50, 120, ['#e8403a', '#f0c040', '#4ab870']);
  bulbs(g, [[226, 440], [450, 286], [674, 440]]);
  bulbs(g, [[356, 172], [450, 24], [544, 172]], 24);
  bulbs(g, [[118, 340], [190, 170], [262, 340]], 24);
  bulbs(g, [[638, 340], [710, 170], [782, 340]], 24);
});

prop('starLanterns', 380, 540, (g) => {
  for (const [x, y, r, c1, c2] of [[120, 210, 92, '#e8403a', '#ffb0a0'], [270, 360, 78, '#f0c040', '#fff0a0'], [110, 440, 50, '#3a7ad8', '#a8d0ff']]) {
    line(g, [[x, 0], [x, y - r]], 2.4, '#6a4a2a');
    glow(g, x, y, r * 1.5, 'rgba(255,220,140,.6)');
    star(g, x, y, r, c1);
    star(g, x, y, r * 0.58, c2);
    fill(g, E(x, y, r * 0.16), '#fff6d0', 1);
    for (let k = -2; k <= 2; k++) line(g, [[x + k * 5, y + r * 0.5], [x + k * 7, y + r * 0.5 + 60]], 2.5, c1);
  }
});

prop('choirKids', 560, 500, (g) => {
  const kid = (x, s, robe, hair) => {
    g.save();
    g.translate(x, 500);
    g.scale(s, s);
    fill(g, P([[-70, 0], [-48, -230], [48, -230], [70, 0]]), robe);
    fill(g, P([[-58, -170], [-46, -240], [46, -240], [58, -170], [0, -140]]), '#fbf7f0');
    fill(g, R(-46, -210, 92, 62, 6), '#d42a2a');
    fill(g, R(-42, -206, 40, 54, 3), '#fbf7f0', 1);
    fill(g, R(2, -206, 40, 54, 3), '#fbf7f0', 1);
    for (const sx of [-1, 1]) fill(g, E(sx * 50, -182, 14, 12), '#f8d2b8', 1.2);
    fill(g, E(0, -296, 58, 56), hair);
    face(g, 0, -282, 48, 'sing');
    fill(g, (c) => { c.moveTo(-52, -300); c.quadraticCurveTo(0, -360, 52, -300); c.quadraticCurveTo(0, -318, -52, -300); }, hair, 0);
    g.restore();
  };
  kid(110, 1, '#c92a2a', '#3a2a22');
  kid(280, 1.12, '#2a5aa8', '#6a3a1e');
  kid(450, 0.96, '#2f7a45', '#2b2224');
  g.textAlign = 'center';
  for (const [x, y, c, t] of [[60, 70, '#e8403a', '♪'], [200, 40, '#3a7ad8', '♫'], [360, 60, '#a858d0', '♪'], [500, 90, '#f0a020', '♫']]) {
    g.fillStyle = c;
    g.font = `700 54px ${SERIF}`;
    g.fillText(t, x, y + 40);
  }
});

prop('poinsettia', 320, 340, (g) => {
  fill(g, P([[90, 240], [230, 240], [214, 336], [106, 336]]), lin(g, 0, 240, 0, 336, '#f0c040', '#c8901a'));
  fill(g, R(80, 230, 160, 24, 8), '#d8a830');
  bow(g, 160, 282, 0.8, '#d42a2a');
  for (const [r, n, c, off] of [[110, 7, '#2f7a45', 0.2], [92, 7, '#d42a2a', 0], [64, 6, '#e8403a', 0.5]]) {
    for (let i = 0; i < n; i++) { const a = off + (i / n) * TAU; fill(g, E(160 + Math.cos(a) * r * 0.5, 130 + Math.sin(a) * r * 0.42, r * 0.52, r * 0.2, a), c, 1.2); }
  }
  for (let i = 0; i < 6; i++) fill(g, E(150 + (i % 3) * 10, 124 + Math.floor(i / 3) * 10, 5), '#f0c040', 0.6);
});

BACKDROPS.xmasChurch = (g, card) => {
  frame(g, lin(g, 0, 70, 0, 960, '#120f3a', '#2a2470', '#5a3a8a'));
  seed = 301;
  for (let i = 0; i < 140; i++) fill(g, E(90 + rand() * 740, 90 + rand() * 600, 1 + rand() * 2.4), '#fff', 0);
  for (let i = 0; i < 40; i++) { const x = 90 + rand() * 740, y = 500 + rand() * 300; glow(g, x, y, 20 + rand() * 30, ['rgba(255,120,120,.45)', 'rgba(255,220,120,.45)', 'rgba(120,180,255,.45)', 'rgba(140,255,170,.4)'][i % 4]); }
  glow(g, 640, 330, 170, 'rgba(255,240,190,.6)');
  for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; line(g, [[640, 330], [640 + Math.cos(a) * (i % 2 ? 70 : 140), 330 + Math.sin(a) * (i % 2 ? 70 : 140)]], 3, 'rgba(255,240,190,.8)'); }
  line(g, [[640, 330], [430, 470], [180, 520]], 6, 'rgba(255,240,200,.5)');
  star(g, 640, 330, 34, '#fff6d0', 4);
  g.fillStyle = '#1a1840';
  for (let i = 0; i < 14; i++) {
    const x = 70 + i * 58, h = 60 + ((i * 37) % 90);
    g.fillRect(x, 900 - h, 50, h + 60);
    g.fillStyle = '#ffd877';
    for (let k = 0; k < 3; k++) if ((i + k) % 2) g.fillRect(x + 10 + k * 12, 900 - h + 16, 8, 10);
    g.fillStyle = '#1a1840';
  }
  fill(g, R(70, 890, 780, 70, 0), '#2a2458', 0);
  bulbs(g, [[70, 120], [250, 170], [460, 130], [670, 175], [850, 125]], 30);
  title(g, card.cover, '#ffe9a8', 250);
};

FLOORS.xmasChurch = (g) => {
  for (let y = 0; y < 1000; y += 60) for (let x = (y / 60) % 2 ? -40 : 0; x < 1400; x += 80) fill(g, R(x + 4, y + 4, 72, 52, 14), 'rgba(110,100,140,.16)', 0);
  fill(g, P([[600, 0], [800, 0], [900, 1000], [500, 1000]]), 'rgba(180,40,50,.5)', 0);
  fill(g, P([[620, 0], [780, 0], [870, 1000], [530, 1000]]), 'rgba(200,60,60,.35)', 0);
  seed = 311;
  for (let i = 0; i < 50; i++) glow(g, rand() * 1400, rand() * 1000, 30, ['rgba(255,200,120,.35)', 'rgba(150,180,255,.3)'][i % 2]);
};

// ================= Hang Đá Bê-lem =================
prop('nativity', 900, 640, (g) => {
  glow(g, 450, 30, 70, 'rgba(255,240,180,.95)');
  star(g, 450, 34, 28, '#ffe27a');
  fill(g, R(150, 220, 600, 420, 4), lin(g, 0, 220, 0, 640, '#8a5a36', '#5e3a22'));
  for (let x = 170; x < 740; x += 40) line(g, [[x, 230], [x, 630]], 3, 'rgba(50,30,20,.35)');
  glow(g, 450, 500, 300, 'rgba(255,214,120,.85)');
  for (const x of [120, 750]) fill(g, R(x, 190, 32, 450, 6), '#6a4228');
  fill(g, P([[50, 230], [450, 70], [850, 230], [820, 262], [450, 118], [80, 262]]), lin(g, 0, 70, 0, 262, '#e8c46a', '#b8893a'));
  for (let i = 0; i < 30; i++) { const x = 70 + i * 26; line(g, [[x, 240 - Math.abs(450 - x) * 0.38 + 12], [x + 6, 262 - Math.abs(450 - x) * 0.38 + 30]], 3, '#a87a2a'); }
  fill(g, E(450, 620, 360, 40), '#e8c46a', 1.2);
  for (let i = 0; i < 40; i++) line(g, [[120 + i * 17, 610], [126 + i * 17, 586 + (i % 3) * 6]], 3, '#c89a3a');
  // Mẹ Maria
  fill(g, (c) => { c.moveTo(230, 610); c.quadraticCurveTo(200, 430, 280, 330); c.quadraticCurveTo(350, 420, 340, 610); c.closePath(); }, lin(g, 0, 330, 0, 610, '#4a7ad8', '#2a4a9a'));
  fill(g, R(262, 440, 40, 60, 16), '#fbf7f0', 1.2);
  face(g, 282, 368, 32);
  fill(g, (c) => { c.moveTo(246, 380); c.quadraticCurveTo(250, 320, 282, 322); c.quadraticCurveTo(318, 320, 320, 384); c.quadraticCurveTo(300, 340, 282, 344); c.quadraticCurveTo(262, 340, 246, 380); }, '#4a7ad8');
  glow(g, 282, 340, 50, 'rgba(255,240,160,.6)');
  // Thánh Giuse
  line(g, [[690, 300], [690, 612]], 8, '#6a4228');
  fill(g, (c) => { c.moveTo(560, 612); c.quadraticCurveTo(560, 400, 610, 330); c.lineTo(670, 330); c.quadraticCurveTo(700, 420, 680, 612); c.closePath(); }, lin(g, 0, 330, 0, 612, '#b8783a', '#8a5226'));
  fill(g, R(590, 420, 90, 20, 6), '#5e8a4a', 1);
  face(g, 640, 290, 36);
  fill(g, (c) => { c.moveTo(612, 300); c.quadraticCurveTo(640, 360, 668, 300); c.quadraticCurveTo(640, 320, 612, 300); }, '#7a5236');
  fill(g, (c) => { c.moveTo(598, 298); c.quadraticCurveTo(604, 240, 640, 242); c.quadraticCurveTo(676, 240, 682, 298); c.quadraticCurveTo(660, 262, 640, 264); c.quadraticCurveTo(620, 262, 598, 298); }, '#e8d8b0');
  fill(g, E(682, 400, 14), '#f8d2b8', 1);
  // máng cỏ và Hài Nhi
  fill(g, P([[370, 520], [530, 520], [510, 590], [390, 590]]), '#8a5a36');
  for (const x of [390, 500]) line(g, [[x, 580], [x - 14, 618]], 8, '#6a4228');
  for (let i = 0; i < 18; i++) line(g, [[376 + i * 9, 524], [372 + i * 9, 500 + (i % 3) * 6]], 3, '#e8c46a');
  glow(g, 450, 500, 70, 'rgba(255,250,210,.9)');
  fill(g, E(456, 508, 50, 22), '#fbf7f0', 1.4);
  face(g, 418, 502, 18);
  fill(g, E(418, 492, 30, 8), 'rgba(255,220,100,.6)', 0);
});

prop('sheep', 420, 280, (g) => {
  const one = (x, y, s, flip) => {
    g.save();
    g.translate(x, y);
    g.scale(s * flip, s);
    for (const lx of [-50, -20, 30, 56]) fill(g, R(lx - 8, 40, 16, 60, 6), '#3a3434');
    for (const [dx, dy, r] of [[-60, 0, 40], [-20, -24, 44], [26, -20, 42], [60, 4, 38], [0, 22, 46], [-40, 28, 36], [44, 28, 36]]) fill(g, E(dx, dy, r), '#fbfbf8', 1.2);
    fill(g, E(-96, -10, 30, 36, 0.3), '#4a4444');
    fill(g, E(-112, -36, 16, 8, -0.6), '#4a4444', 1);
    fill(g, E(-90, -40, 22, 14), '#fbfbf8', 1);
    fill(g, E(-104, -14, 4), '#fff', 0);
    g.restore();
  };
  one(150, 160, 1, 1);
  one(310, 200, 0.72, -1);
});

prop('angel', 400, 480, (g) => {
  for (const s of [-1, 1]) {
    fill(g, E(200 + s * 100, 190, 120, 60, s * -0.6), lin(g, 200, 100, 200 + s * 200, 260, '#ffffff', '#ffe6a8'), 1.6);
    for (let k = 0; k < 4; k++) line(g, [[200 + s * 40, 210 - k * 10], [200 + s * (140 + k * 10), 150 - k * 22]], 2, 'rgba(200,160,80,.5)');
  }
  fill(g, P([[120, 470], [170, 220], [230, 220], [280, 470]]), lin(g, 0, 220, 0, 470, '#fbf7f0', '#e8dcf8'));
  fill(g, R(160, 300, 80, 16, 6), '#f0c040', 1);
  line(g, [[230, 250], [300, 200], [330, 150]], 10, '#e8b030');
  fill(g, P([[320, 160], [370, 110], [352, 176]]), '#f0c040');
  fill(g, E(250, 260, 14), '#f8d2b8', 1);
  fill(g, E(200, 170, 50, 46), '#f6c84a');
  face(g, 200, 176, 38);
  fill(g, (c) => { c.ellipse(200, 106, 46, 12, 0, 0, TAU); }, 'rgba(0,0,0,0)', 0);
  g.strokeStyle = '#f0c040'; g.lineWidth = 9; g.beginPath(); g.ellipse(200, 104, 44, 11, 0, 0, TAU); g.stroke();
  glow(g, 200, 104, 60, 'rgba(255,230,140,.6)');
  for (const [x, y] of [[60, 80], [340, 300], [90, 380], [350, 60]]) star(g, x, y, 12, '#ffe27a', 4);
});

BACKDROPS.xmasNativity = (g, card) => {
  frame(g, lin(g, 0, 70, 0, 960, '#1a1650', '#5a3a8a', '#e8789a', '#ffc08a'));
  seed = 321;
  for (let i = 0; i < 120; i++) fill(g, E(90 + rand() * 740, 90 + rand() * 420, 1 + rand() * 2.2), '#fff', 0);
  glow(g, 460, 330, 230, 'rgba(255,245,200,.75)');
  for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; line(g, [[460, 330], [460 + Math.cos(a) * (i % 2 ? 90 : 220), 330 + Math.sin(a) * (i % 2 ? 90 : 220)]], i % 2 ? 2 : 4, 'rgba(255,245,210,.75)'); }
  star(g, 460, 330, 40, '#fffbe6', 4);
  fill(g, (c) => { c.moveTo(70, 760); c.quadraticCurveTo(300, 640, 520, 730); c.quadraticCurveTo(700, 680, 850, 720); c.lineTo(850, 960); c.lineTo(70, 960); c.closePath(); }, '#7a4a7a', 0);
  fill(g, (c) => { c.moveTo(70, 850); c.quadraticCurveTo(360, 760, 600, 840); c.quadraticCurveTo(760, 810, 850, 830); c.lineTo(850, 960); c.lineTo(70, 960); c.closePath(); }, '#4a2a5a', 0);
  // nhà thờ nhỏ trên đồi
  g.fillStyle = '#3a2048';
  g.fillRect(640, 600, 90, 100);
  g.beginPath(); g.moveTo(630, 604); g.lineTo(685, 560); g.lineTo(740, 604); g.fill();
  g.fillRect(670, 520, 30, 60);
  g.beginPath(); g.moveTo(664, 524); g.lineTo(685, 476); g.lineTo(706, 524); g.fill();
  g.fillRect(682, 452, 6, 26); g.fillRect(674, 460, 22, 6);
  g.fillStyle = '#ffd877';
  g.beginPath(); g.arc(685, 630, 12, 0, TAU); g.fill();
  g.fillRect(676, 660, 18, 40);
  for (const [x, h] of [[150, 160], [210, 120], [800, 140]]) {
    g.fillStyle = '#2a1a3a';
    g.fillRect(x - 5, 900 - h, 10, h);
    for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse(x + Math.cos(k * 1.05) * 30, 900 - h + Math.sin(k * 1.05) * 12, 40, 10, k * 1.05, 0, TAU); g.fill(); }
  }
  title(g, card.cover, '#fff3d6', 200);
};

FLOORS.xmasNativity = (g) => {
  seed = 331;
  for (let i = 0; i < 420; i++) { const x = rand() * 1400, y = rand() * 1000, a = rand() * 3; line(g, [[x, y], [x + Math.cos(a) * 30, y + Math.sin(a) * 30]], 3, ['rgba(200,150,60,.45)', 'rgba(170,120,50,.4)'][i % 2]); }
};

// ================= Phố Kẹo Ngọt Noel =================
function peppermint(g, x, y, r) {
  fill(g, E(x, y, r), '#fbfbf8', 1.4);
  for (let i = 0; i < 8; i += 2) fill(g, (c) => { c.moveTo(x, y); c.arc(x, y, r, (i / 8) * TAU, ((i + 1) / 8) * TAU); c.closePath(); }, '#e8403a', 0);
}
prop('gingerHouse', 640, 660, (g) => {
  fill(g, R(440, 90, 60, 140, 4), '#a85a28');
  fill(g, R(430, 80, 80, 20, 8), '#fbfbf8', 1.2);
  fill(g, R(100, 320, 440, 330, 8), lin(g, 0, 320, 0, 650, '#c87a3a', '#a85a28'));
  fill(g, P([[50, 340], [320, 110], [590, 340]]), lin(g, 0, 110, 0, 340, '#9a4e22', '#7a3a18'));
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    fill(g, E(50 + 270 * t, 340 - 230 * t, 16), '#fbfbf8', 1);
    fill(g, E(320 + 270 * t, 110 + 230 * t, 16), '#fbfbf8', 1);
  }
  seed = 351;
  for (let i = 0; i < 12; i++) { const t = 0.15 + rand() * 0.7, side = i % 2 ? 1 : -1, x = 320 + side * 270 * t * 0.85, y = 110 + 230 * t * 0.85 + 30; fill(g, E(x, y, 15, 12), RAINBOW[i % RAINBOW.length], 1.2); }
  for (let x = 110; x < 530; x += 30) line(g, [[x, 336], [x + 15, 356], [x + 30, 336]], 5, '#fbfbf8');
  fill(g, (c) => { c.moveTo(260, 650); c.lineTo(260, 520); c.arc(320, 520, 60, Math.PI, 0); c.lineTo(380, 650); c.closePath(); }, '#f48fb1', 2);
  line(g, [[268, 520], [320, 468], [372, 520]], 8, '#fbfbf8');
  fill(g, E(358, 590, 8), '#f0c040', 1);
  for (const x of [130, 420]) {
    fill(g, R(x, 420, 90, 80, 10), '#ffe08a', 2);
    line(g, [[x + 45, 420], [x + 45, 500]], 6, '#fbfbf8');
    line(g, [[x, 460], [x + 90, 460]], 6, '#fbfbf8');
    for (let k = 0; k < 5; k++) fill(g, E(x + 9 + k * 18, 506, 9, 7), '#fbfbf8', 0);
  }
  for (const [x, y] of [[200, 600], [440, 600], [120, 560], [520, 560]]) peppermint(g, x, y, 24);
  for (let x = 130; x < 520; x += 46) fill(g, E(x, 400, 8), RAINBOW[(x / 46 | 0) % RAINBOW.length], 0.8);
});

prop('lollipops', 320, 560, (g) => {
  for (const [x, y, r, k] of [[100, 150, 90, 0], [230, 270, 70, 2], [110, 360, 54, 4]]) {
    line(g, [[x, y], [x, 560]], 12, INK);
    line(g, [[x, y], [x, 560]], 9, '#fbfbf8');
    fill(g, E(x, y, r), '#fbfbf8', 1.6);
    for (let i = 0; i < 10; i++) fill(g, (c) => { c.moveTo(x, y); c.arc(x, y, r, (i / 10) * TAU + i * 0.05, ((i + 0.5) / 10) * TAU + i * 0.05 + 0.3); c.closePath(); }, RAINBOW[(i + k) % RAINBOW.length], 0);
    fill(g, E(x, y, r * 0.25), '#fbfbf8', 1);
    fill(g, E(x - r * 0.35, y - r * 0.4, r * 0.18, r * 0.1, -0.6), 'rgba(255,255,255,.7)', 0);
    bow(g, x, y + r + 16, 0.7, RAINBOW[(k + 3) % RAINBOW.length]);
  }
});

prop('toySoldier', 280, 640, (g) => {
  fill(g, E(140, 620, 110, 18), '#4ab870', 1.6);
  for (const s of [-1, 1]) {
    fill(g, R(140 + s * 26 - 18, 420, 36, 180, 8), '#2a4a9a');
    line(g, [[140 + s * 26, 424], [140 + s * 26, 596]], 5, '#fbfbf8');
    fill(g, R(140 + s * 26 - 22, 586, 44, 30, 8), '#2b2224');
  }
  fill(g, R(84, 250, 112, 190, 20), lin(g, 0, 250, 0, 440, '#e03a36', '#b21f22'));
  line(g, [[92, 260], [188, 430]], 10, '#fbfbf8');
  line(g, [[188, 260], [92, 430]], 10, '#fbfbf8');
  for (let k = 0; k < 4; k++) fill(g, E(140, 280 + k * 40, 6), '#f0c040', 1);
  for (const s of [-1, 1]) { fill(g, R(140 + s * 66 - 16, 260, 32, 150, 14), '#d42a2a'); fill(g, E(140 + s * 66, 414, 16), '#fbfbf8', 1.2); fill(g, R(140 + s * 66 - 20, 250, 40, 24, 10), '#f0c040', 1.2); }
  face(g, 140, 210, 46);
  fill(g, (c) => { c.moveTo(110, 226); c.quadraticCurveTo(140, 216, 170, 226); c.quadraticCurveTo(140, 240, 110, 226); }, '#fbfbf8');
  fill(g, R(92, 40, 96, 136, 30), '#2b2224');
  fill(g, R(88, 160, 104, 22, 6), '#f0c040', 1.2);
  fill(g, E(176, 70, 14, 30, 0.3), '#e8403a', 1.2);
  line(g, [[96, 180], [140, 252], [184, 180]], 4, '#f0c040');
});

BACKDROPS.xmasCandy = (g, card) => {
  frame(g, lin(g, 0, 70, 0, 960, '#ffd6e8', '#e8f4ff', '#d8f6ea'));
  seed = 361;
  for (let i = 0; i < 9; i++) {
    const x = 80 + i * 92;
    g.save();
    g.globalAlpha = 0.28;
    fill(g, R(x, 70, 30, 890, 0), RAINBOW[i % RAINBOW.length], 0);
    g.restore();
  }
  for (const [x, y, s] of [[150, 360, 1], [620, 300, 1.3], [400, 470, 0.8]]) for (const [dx, dy, r] of [[0, 0, 40], [42, -18, 46], [88, 0, 36], [44, 12, 48]]) fill(g, E(x + dx * s, y + dy * s, r * s, r * 0.72 * s), 'rgba(255,255,255,.95)', 0);
  for (let i = 0; i < 7; i++) {
    const x = 130 + i * 110, y = 560 + (i % 2) * 60;
    line(g, [[x, y + 50], [x + 10, y + 140]], 2, '#6a4a6a');
    fill(g, E(x, y, 34, 42), RAINBOW[i % RAINBOW.length], 1.4);
    fill(g, E(x - 10, y - 14, 8, 12, -0.4), 'rgba(255,255,255,.6)', 0);
  }
  for (let i = 0; i < 160; i++) fill(g, R(90 + rand() * 740, 90 + rand() * 860, 14, 5, 2), RAINBOW[i % RAINBOW.length], 0);
  for (let i = 0; i < 40; i++) star(g, 90 + rand() * 740, 90 + rand() * 860, 5 + rand() * 6, '#ffffff', 6);
  fill(g, (c) => { c.moveTo(70, 860); for (let x = 70; x <= 850; x += 60) c.quadraticCurveTo(x + 30, 820, x + 60, 860); c.lineTo(850, 960); c.lineTo(70, 960); c.closePath(); }, '#fbfbf8', 0);
  title(g, card.cover, '#c2386a', 220);
};

FLOORS.xmasCandy = (g) => {
  for (let y = 0; y < 1000; y += 100) for (let x = 0; x < 1400; x += 100) if ((x + y) / 100 % 2) fill(g, R(x, y, 100, 100, 0), 'rgba(244,143,177,.28)', 0);
  seed = 371;
  for (let i = 0; i < 220; i++) { g.save(); g.translate(rand() * 1400, rand() * 1000); g.rotate(rand() * 3); fill(g, R(-9, -3, 18, 6, 3), RAINBOW[i % RAINBOW.length], 0); g.restore(); }
};

// ================= Nâng cấp phông mẫu "Giáng Sinh" gốc: cực quang, dây đèn màu, rừng thông tuyết =================
BACKDROPS.christmas = (g, card) => {
  frame(g, lin(g, 0, 70, 0, 960, '#0b1e3a', '#16365e', '#2d5d7c'));
  g.save();
  g.globalAlpha = 0.45;
  for (let i = 0; i < 2; i++) fill(g, (c) => { c.moveTo(70, 330 + i * 50); c.bezierCurveTo(330, 200 + i * 40, 560, 440, 850, 300 + i * 50); c.lineTo(850, 350 + i * 50); c.bezierCurveTo(560, 500, 330, 260 + i * 40, 70, 380 + i * 50); c.closePath(); }, ['#3fe0a8', '#7a9af0'][i], 0);
  g.restore();
  seed = 381;
  for (let i = 0; i < 200; i++) fill(g, E(90 + rand() * 740, 90 + rand() * 640, 1 + rand() * 2.6), '#fff', 0);
  glow(g, 700, 250, 120, 'rgba(255,240,190,.5)');
  fill(g, E(700, 250, 62), '#fdf3c4', 0);
  for (let i = 0; i < 13; i++) {
    const x = 90 + i * 62, h = 120 + rand() * 140;
    fill(g, P([[x - 48, 900], [x, 900 - h], [x + 48, 900]]), i % 2 ? '#12402e' : '#1a5238', 0);
    fill(g, P([[x - 14, 900 - h * 0.72], [x, 900 - h], [x + 14, 900 - h * 0.72]]), '#eef6ff', 0);
  }
  fill(g, R(70, 860, 780, 100, 20), '#e8f3fa', 0);
  bulbs(g, [[70, 120], [270, 175], [460, 130], [660, 180], [850, 120]], 28);
  snowfall(g, 70);
  title(g, card.cover, '#fff5d6', 330);
};

// ================= Tấm lót màu sau tờ giấy kirigami (nhìn thấy qua các ô khoét) =================
function backing(g, stops, glows, dots) {
  const l = g.createLinearGradient(0, 0, 0, 1000);
  stops.forEach((c, i) => l.addColorStop(i / (stops.length - 1), c));
  g.fillStyle = l;
  g.fillRect(0, 0, 1400, 1000);
  for (const [x, y, r, c] of glows) glow(g, x, y, r, c);
  seed = 401;
  for (let i = 0; i < dots[0]; i++) fill(g, E(rand() * 1400, rand() * 1000, 1 + rand() * dots[2]), dots[1], 0);
}
BACKDROPS.kiriChurch = (g) => backing(g, ['#ffe9a8', '#ffc870', '#ff9a5a'], [[700, 600, 420, 'rgba(255,220,150,.55)'], [300, 300, 160, 'rgba(160,200,255,.35)']], [160, 'rgba(255,255,255,.8)', 2.2]);
BACKDROPS.kiriVillage = (g) => backing(g, ['#fff4c8', '#ffd98a', '#ffb870'], [[1000, 300, 260, 'rgba(255,245,200,.6)'], [500, 800, 300, 'rgba(255,200,120,.35)']], [180, 'rgba(255,255,255,.85)', 2.4]);
BACKDROPS.kiriTet = (g) => backing(g, ['#fff2a8', '#ffd24a', '#ffa82a'], [[700, 650, 480, 'rgba(255,230,140,.6)'], [250, 250, 160, 'rgba(255,200,90,.4)']], [120, 'rgba(255,226,122,.8)', 2.6]);
BACKDROPS.kiriLove = (g) => backing(g, ['#fff0e0', '#ffd0d8', '#ffb0c0'], [[700, 620, 420, 'rgba(255,235,220,.55)']], [140, 'rgba(255,255,255,.8)', 2.2]);
for (const id of ['kiriChurch', 'kiriVillage', 'kiriTet', 'kiriLove']) {
  FLOORS[id] = (g) => { const l = g.createLinearGradient(0, 0, 0, 1000); l.addColorStop(0, 'rgba(255,255,255,.18)'); l.addColorStop(1, 'rgba(0,0,0,.18)'); g.fillStyle = l; g.fillRect(0, 0, 1400, 1000); };
}
BACKDROPS.kiriMarket = (g) => backing(g, ['#fff2c8', '#ffd08a', '#ff9a7a'], [[700, 600, 420, 'rgba(255,235,170,.6)']], [140, 'rgba(255,255,255,.8)', 2.2]);
BACKDROPS.kiriHoian = (g) => backing(g, ['#ffe9a8', '#ffb860', '#ff7a4a'], [[700, 620, 460, 'rgba(255,220,140,.6)']], [120, 'rgba(255,240,200,.8)', 2.4]);
for (const id of ['kiriMarket', 'kiriHoian']) FLOORS[id] = FLOORS.kiriChurch;
