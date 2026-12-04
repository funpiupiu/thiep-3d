// Toàn bộ hình vẽ của thiệp được tạo bằng canvas 2D.
import { drawInk, validInk } from './ink.js';
import { volume, paintFinish, paperEdge } from './paint.js';

export function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}

export const SERIF = '"Playfair Display", Georgia, serif';
export const SANS = '"Be Vietnam Pro", system-ui, sans-serif';

let seed = 7;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

export function ellipse(g, x, y, rx, ry, fill, rot = 0) {
  g.fillStyle = volume(g, fill, x - rx, y - ry, rx * 2, ry * 2);
  g.beginPath();
  g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  g.fill();
}

export function poly(g, points, fill) {
  const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
  g.fillStyle = volume(g, fill, Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  g.beginPath();
  points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
  g.fill();
}

export function rrect(g, x, y, w, h, r, fill) {
  g.fillStyle = volume(g, fill, x, y, w, h);
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fill();
}

export function wrap(g, str, maxWidth) {
  const lines = [];
  for (const para of str.split('\n')) {
    let line = '';
    for (const word of para.split(/\s+/)) {
      const next = line ? `${line} ${word}` : word;
      if (line && g.measureText(next).width > maxWidth) {
        lines.push(line);
        line = word;
      } else line = next;
    }
    lines.push(line);
  }
  return lines;
}

// Thu nhỏ cỡ chữ cho tới khi vừa bề ngang.
export function fitText(g, str, x, y, maxWidth, size, font, style = '700') {
  do { g.font = `${style} ${size}px ${font}`; size -= 2; } while (g.measureText(str).width > maxWidth && size > 12);
  g.fillText(str, x, y);
}

export function woodTexture() {
  const [c, g] = canvas(1024, 1024);
  seed = 11;
  g.fillStyle = '#dcc2a2';
  g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 520; i++) {
    const y = rand() * 1024;
    g.strokeStyle = `rgba(${120 + rand() * 60},${70 + rand() * 40},30,${0.03 + rand() * 0.06})`;
    g.lineWidth = 0.5 + rand() * 3;
    g.beginPath();
    g.moveTo(0, y);
    g.bezierCurveTo(340, y + rand() * 30 - 15, 680, y + rand() * 30 - 15, 1024, y);
    g.stroke();
  }
  return c;
}

// Vải lanh mịn, gần trắng để nhuộm màu theo mẫu.
export function linenTexture() {
  const [c, g] = canvas(512, 512);
  seed = 19;
  g.fillStyle = '#fbf9f5';
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 512; i += 2) {
    g.fillStyle = `rgba(110,96,80,${0.02 + rand() * 0.06})`;
    g.fillRect(0, i, 512, 1);
    g.fillStyle = `rgba(110,96,80,${0.02 + rand() * 0.05})`;
    g.fillRect(i, 0, 1, 512);
  }
  for (let i = 0; i < 260; i++) {
    g.fillStyle = `rgba(255,255,255,${rand() * 0.4})`;
    g.fillRect(rand() * 512, rand() * 512, 10 + rand() * 40, 1);
  }
  return c;
}

function paper(g, w, h, tone) {
  g.fillStyle = tone;
  g.fillRect(0, 0, w, h);
  seed = 5;
  for (let i = 0; i < 2500; i++) {
    g.fillStyle = `rgba(120,90,50,${rand() * 0.05})`;
    g.fillRect(rand() * w, rand() * h, 2, 2);
  }
  g.strokeStyle = '#d4b26a';
  g.lineWidth = 5;
  g.strokeRect(26, 26, w - 52, h - 52);
  g.lineWidth = 1.5;
  g.strokeRect(40, 40, w - 80, h - 80);
}

function notePanel(g, card, theme) {
  const x = 890, y = 80, w = 460, h = 520;
  g.save();
  g.shadowColor = 'rgba(80,50,20,.25)';
  g.shadowBlur = 24;
  g.shadowOffsetY = 10;
  rrect(g, x, y, w, h, 10, '#fffaf0');
  g.restore();
  g.strokeStyle = '#d4b26a';
  g.lineWidth = 2;
  g.strokeRect(x + 14, y + 14, w - 28, h - 28);
  g.textAlign = 'center';
  g.fillStyle = theme.accent;
  fitText(g, card.title, x + w / 2, y + 92, w - 64, 48, SERIF, 'italic 700');
  g.fillStyle = '#d4b26a';
  g.fillRect(x + w / 2 - 70, y + 118, 140, 2);
  g.fillStyle = '#4a3a2c';
  const signed = validInk(card.ink);
  let size = 46, lines;
  do {
    g.font = `400 ${size}px ${SANS}`;
    lines = wrap(g, card.message, w - 76);
    size -= 1;
  } while (lines.length * (size * 1.6) > (signed ? 238 : 300) && size > 15);
  lines.forEach((l, i) => g.fillText(l, x + w / 2, y + 176 + i * size * 1.65));
  g.fillStyle = theme.accent;
  if (signed) drawInk(g, card.ink, x + 70, y + h - 118, w - 140, 92, theme.accent);
  else fitText(g, card.signature, x + w / 2, y + h - 40, w - 70, 28, SERIF, 'italic 400');
  // dấu sáp
  ellipse(g, x + w - 6, y + h - 90, 34, 34, '#a8202c');
  ellipse(g, x + w - 6, y + h - 90, 22, 22, '#c63844');
}

function windowArt(g, x, y, w, h, sky) {
  rrect(g, x - 14, y - 14, w + 28, h + 28, 6, '#a8703e');
  const grad = g.createLinearGradient(0, y, 0, y + h);
  grad.addColorStop(0, sky[0]);
  grad.addColorStop(1, sky[1]);
  g.fillStyle = grad;
  g.fillRect(x, y, w, h);
  seed = 23;
  for (let i = 0; i < 150; i++) {
    const px = x + rand() * w, py = y + h * 0.45 + rand() * h * 0.5;
    ellipse(g, px, py, 8 + rand() * 12, 6 + rand() * 9, rand() > 0.45 ? '#6c9a52' : '#d8463c', rand() * 3);
  }
  g.fillStyle = '#a8703e';
  g.fillRect(x + w / 2 - 5, y, 10, h);
  g.fillRect(x, y + h / 2 - 5, w, 10);
}

export const FLOORS = {};
export const PROP_SIZES = {};

export const BACKDROPS = {
  teacher(g, card, theme) {
    windowArt(g, 80, 250, 230, 380, ['#bfe3f2', '#fbe9c8']);
    rrect(g, 300, 250, 600, 360, 10, '#9a6a3c');
    rrect(g, 318, 268, 564, 324, 4, '#1f4a39');
    g.textAlign = 'center';
    g.fillStyle = '#f6f1dc';
    fitText(g, card.cover, 600, 350, 520, 54, SERIF, 'italic 700');
    g.font = `400 25px ${SANS}`;
    g.fillText('“Một chữ cũng là thầy, nửa chữ cũng là thầy”', 600, 415);
    g.fillText('Chào mừng ngày Nhà giáo Việt Nam 20-11', 600, 470);
    g.fillStyle = '#efe3cc';
    g.fillRect(44, 900, 1312, 8);
  },
  lotus(g, card, theme) {
    const grad = g.createLinearGradient(0, 200, 0, 960);
    grad.addColorStop(0, '#153a4a');
    grad.addColorStop(1, '#4c8b84');
    rrect(g, 70, 70, 780, 890, 390, grad);
    seed = 31;
    for (let i = 0; i < 90; i++) ellipse(g, 120 + rand() * 680, 140 + rand() * 420, 1 + rand() * 2.5, 1 + rand() * 2.5, '#fff4c8');
    g.save();
    g.shadowColor = '#ffe9a0';
    g.shadowBlur = 80;
    ellipse(g, 460, 230, 105, 105, '#fdf0bd');
    g.restore();
    for (const [x, y, s] of [[240, 780, 1], [650, 830, 1.3], [440, 900, 0.9]]) ellipse(g, x, y, 130 * s, 34 * s, 'rgba(40,120,90,.85)');
    g.textAlign = 'center';
    g.fillStyle = '#fdf0bd';
    fitText(g, card.cover, 460, 405, 640, 62, SERIF, 'italic 700');
  },
  rose(g, card, theme) {
    const grad = g.createLinearGradient(0, 100, 0, 960);
    grad.addColorStop(0, '#fbd9dd');
    grad.addColorStop(1, '#f3b7c0');
    rrect(g, 70, 70, 780, 890, 24, grad);
    seed = 43;
    for (let i = 0; i < 260; i++) {
      const x = 80 + rand() * 760, y = rand() > 0.5 ? 80 + rand() * 170 : 700 + rand() * 250;
      ellipse(g, x, y, 22, 16, ['#7ba35f', '#5f8a4c'][i % 2], rand() * 3);
      if (i % 3 === 0) rose(g, x, y, 14 + rand() * 20);
    }
    g.textAlign = 'center';
    g.fillStyle = '#a4223c';
    fitText(g, card.cover, 460, 340, 660, 72, SERIF, 'italic 700');
  },
  birthday(g, card, theme) {
    const grad = g.createLinearGradient(0, 70, 0, 960);
    grad.addColorStop(0, '#3a2470');
    grad.addColorStop(1, '#7c4fae');
    rrect(g, 70, 70, 780, 890, 24, grad);
    const colors = ['#ffd166', '#ef6f8f', '#6fd0c0', '#9ec5ff'];
    for (let i = 0; i < 13; i++) {
      const x = 100 + i * 60, y = 140 + Math.sin(i / 12 * Math.PI) * 60;
      poly(g, [[x, y], [x + 46, y + 6], [x + 22, y + 66]], colors[i % 4]);
    }
    seed = 51;
    for (let i = 0; i < 160; i++) ellipse(g, 90 + rand() * 740, 250 + rand() * 690, 4, 7, colors[i % 4], rand() * 3);
    g.textAlign = 'center';
    g.fillStyle = '#ffe9a8';
    fitText(g, card.cover, 460, 340, 680, 76, SERIF, 'italic 700');
  },
  christmas(g, card, theme) {
    const grad = g.createLinearGradient(0, 70, 0, 960);
    grad.addColorStop(0, '#0b1e3a');
    grad.addColorStop(1, '#2d5d7c');
    rrect(g, 70, 70, 780, 890, 24, grad);
    seed = 61;
    for (let i = 0; i < 220; i++) ellipse(g, 90 + rand() * 740, 90 + rand() * 760, 1 + rand() * 4, 1 + rand() * 4, '#fff');
    ellipse(g, 700, 230, 66, 66, '#fdf3c4');
    for (let i = 0; i < 12; i++) {
      const x = 100 + i * 65, h = 110 + rand() * 130;
      poly(g, [[x - 45, 880], [x, 880 - h], [x + 45, 880]], '#12402e');
    }
    rrect(g, 70, 860, 780, 100, 20, '#e8f3fa');
    g.textAlign = 'center';
    g.fillStyle = '#fff5d6';
    fitText(g, card.cover, 460, 360, 680, 72, SERIF, 'italic 700');
  },
};

// Ảnh người dùng làm phông, cắt vừa khung và đặt tiêu đề ở trên.
function photoBackdrop(g, card, photo) {
  const x = 70, y = 70, w = 780, h = 890;
  const s = Math.max(w / photo.width, h / photo.height);
  g.save();
  g.beginPath();
  g.roundRect(x, y, w, h, 24);
  g.clip();
  g.drawImage(photo, x + (w - photo.width * s) / 2, y + (h - photo.height * s) / 2, photo.width * s, photo.height * s);
  const shade = g.createLinearGradient(0, y, 0, y + 260);
  shade.addColorStop(0, 'rgba(0,0,0,.6)');
  shade.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = shade;
  g.fillRect(x, y, w, 260);
  g.restore();
  g.textAlign = 'center';
  g.fillStyle = '#fff6da';
  fitText(g, card.cover, x + w / 2, y + 110, w - 80, 66, SERIF, 'italic 700');
}

export function backTexture(card, theme, photo) {
  const [c, g] = canvas(1400, 1000);
  paper(g, 1400, 1000, theme.paper);
  if (photo) photoBackdrop(g, card, photo);
  else BACKDROPS[theme.id](g, card, theme);
  notePanel(g, card, theme);
  return c;
}

export function floorTexture(theme) {
  const [c, g] = canvas(1400, 1000);
  paper(g, 1400, 1000, theme.floor);
  FLOORS[theme.id]?.(g);
  return c;
}

export function coverTexture(card, theme) {
  const [c, g] = canvas(1400, 1000);
  g.fillStyle = theme.coverBg;
  g.fillRect(0, 0, 1400, 1000);
  g.strokeStyle = '#d4b26a';
  g.lineWidth = 8;
  g.strokeRect(50, 50, 1300, 900);
  g.lineWidth = 2;
  g.strokeRect(72, 72, 1256, 856);
  for (const r of [170, 135]) {
    g.beginPath();
    g.arc(700, 360, r, 0, Math.PI * 2);
    g.stroke();
  }
  g.textAlign = 'center';
  g.font = `150px ${SERIF}`;
  g.fillStyle = '#e9ca82';
  g.fillText(theme.emblem, 700, 412);
  fitText(g, card.cover, 700, 700, 1100, 100, SERIF, 'italic 700');
  g.font = `400 34px ${SANS}`;
  g.fillText('Bấm hoặc kéo mép bìa để mở', 700, 840);
  return c;
}

// ---------- Hình dựng đứng ----------
function rose(g, x, y, r) {
  ellipse(g, x, y, r, r, '#b8203c');
  for (let i = 0; i < 5; i++) {
    const a = i * 1.26;
    ellipse(g, x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.5, r * 0.55, r * 0.55, i % 2 ? '#d93a56' : '#c42a47');
  }
  ellipse(g, x, y, r * 0.42, r * 0.42, '#ee6a7e');
}

function stem(g, x1, y1, x2, y2) {
  g.strokeStyle = '#4f7a3a';
  g.lineWidth = 7;
  g.beginPath();
  g.moveTo(x1, y1);
  g.quadraticCurveTo(x1, (y1 + y2) / 2, x2, y2);
  g.stroke();
}

function lotusBloom(g, x, y, s) {
  for (const [a, col] of [[-1.15, '#e98bab'], [1.15, '#e98bab'], [-0.68, '#f2a6c0'], [0.68, '#f2a6c0'], [-0.28, '#f8c4d5'], [0.28, '#f8c4d5'], [0, '#fcdbe5']]) {
    ellipse(g, x + Math.sin(a) * 42 * s, y - Math.cos(a) * 42 * s, 22 * s, 54 * s, col, a);
  }
  ellipse(g, x, y - 4 * s, 30 * s, 12 * s, '#f4cf4a');
}

export const PROPS = {
  vase(g) {
    for (const [x, y] of [[90, 130], [200, 80], [300, 150], [150, 200], [250, 205]]) {
      stem(g, 200, 380, x, y);
      lotusBloom(g, x, y, 0.8);
    }
    g.fillStyle = '#f7f3ea';
    g.beginPath();
    g.moveTo(165, 350);
    g.bezierCurveTo(90, 400, 110, 490, 160, 500);
    g.lineTo(240, 500);
    g.bezierCurveTo(290, 490, 310, 400, 235, 350);
    g.fill();
    rrect(g, 158, 335, 84, 24, 8, '#d9c590');
  },
  roses(g) {
    const spots = [[110, 150], [200, 90], [290, 140], [155, 230], [250, 225], [90, 260], [315, 250], [205, 175]];
    for (const [x, y] of spots) { stem(g, 200, 440, x, y); ellipse(g, x + 18, y + 40, 26, 13, '#5f8a4c', 0.6); }
    for (const [x, y] of spots) rose(g, x, y, 38);
    poly(g, [[120, 340], [280, 340], [240, 500], [160, 500]], '#f4e0c4');
    rrect(g, 150, 395, 100, 24, 8, '#c63844');
  },
  lotus(g) {
    ellipse(g, 200, 460, 190, 40, '#2f7a58');
    ellipse(g, 100, 440, 90, 24, '#3d9268');
    stem(g, 200, 460, 200, 270);
    stem(g, 200, 460, 90, 340);
    stem(g, 200, 460, 320, 330);
    lotusBloom(g, 200, 270, 1.7);
    lotusBloom(g, 90, 340, 0.8);
    lotusBloom(g, 320, 330, 0.9);
  },
  figure(g) {
    // cô giáo mặc áo dài (hình minh hoạ mặc định)
    g.fillStyle = '#2a1c18';
    g.beginPath(); g.roundRect(142, 50, 116, 175, 56); g.fill();
    ellipse(g, 200, 108, 42, 50, '#f3cdb0');
    g.fillStyle = '#2a1c18';
    g.beginPath(); g.ellipse(200, 80, 46, 28, 0, Math.PI, 0); g.fill();
    ellipse(g, 183, 108, 5, 6, '#33231d');
    ellipse(g, 217, 108, 5, 6, '#33231d');
    g.strokeStyle = '#b5485a';
    g.lineWidth = 4;
    g.beginPath(); g.arc(200, 124, 14, 0.3, Math.PI - 0.3); g.stroke();
    poly(g, [[168, 170], [232, 170], [252, 280], [275, 450], [200, 462], [125, 450], [148, 280]], '#fdfaf4');
    poly(g, [[168, 175], [120, 270], [170, 305], [185, 285], [150, 262], [178, 225]], '#f1ebdf');
    poly(g, [[232, 175], [280, 260], [235, 310], [218, 288], [252, 258], [222, 222]], '#f1ebdf');
    rrect(g, 168, 268, 70, 52, 6, '#8a3a3a');
    poly(g, [[170, 455], [195, 455], [192, 495], [166, 495]], '#fdfaf4');
    poly(g, [[205, 455], [230, 455], [234, 495], [208, 495]], '#fdfaf4');
  },
  books(g) {
    [['#8a2f3b', 440], ['#2f5d7c', 405], ['#3f7a4a', 370], ['#c08a2c', 335]].forEach(([col, y], i) => {
      rrect(g, 40 + i * 10, y, 220 - i * 14, 34, 5, col);
      rrect(g, 52 + i * 10, y + 8, 196 - i * 14, 6, 3, '#f2e6c4');
    });
    rrect(g, 292, 462, 90, 16, 6, '#8a5a2c');
    rrect(g, 330, 420, 14, 46, 4, '#8a5a2c');
    ellipse(g, 337, 350, 62, 62, '#4aa0c8');
    ellipse(g, 315, 335, 26, 18, '#7bb86a', 0.5);
    ellipse(g, 358, 372, 22, 28, '#7bb86a', -0.3);
  },
  cake(g) {
    [[55, 380, 290, 110], [90, 285, 220, 100], [125, 205, 150, 85]].forEach(([x, y, w, h], i) => {
      rrect(g, x, y, w, h, 14, ['#f6c9a8', '#f9dcc0', '#fcead6'][i]);
      rrect(g, x, y, w, 24, 12, '#ef6f8f');
      for (let k = x + 14; k < x + w - 8; k += 30) ellipse(g, k, y + 25, 12, 18, '#ef6f8f');
      for (let k = x + 28; k < x + w - 14; k += 44) ellipse(g, k, y + h * 0.65, 8, 8, ['#6fd0c0', '#9ec5ff', '#ffd166'][i]);
    });
    for (const x of [160, 200, 240]) {
      rrect(g, x - 6, 135, 12, 72, 4, '#6fa8ff');
      ellipse(g, x, 112, 11, 24, '#ffb020');
      ellipse(g, x, 118, 6, 13, '#fff0a0');
    }
  },
  balloons(g) {
    [[120, 130, '#ef6f8f'], [250, 90, '#ffd166'], [300, 210, '#6fd0c0']].forEach(([x, y, col]) => {
      g.strokeStyle = '#a89c92';
      g.lineWidth = 3;
      g.beginPath(); g.moveTo(x, y + 70); g.quadraticCurveTo(x + 30, 330, 200, 500); g.stroke();
      ellipse(g, x, y, 62, 78, col);
      ellipse(g, x - 20, y - 28, 14, 22, 'rgba(255,255,255,.55)', 0.5);
    });
  },
  gift(g) {
    rrect(g, 90, 330, 220, 165, 8, '#c63844');
    rrect(g, 75, 290, 250, 56, 8, '#dc4c58');
    g.fillStyle = '#f4cf6a';
    g.fillRect(185, 290, 30, 205);
    ellipse(g, 158, 268, 48, 24, '#f4cf6a', 0.4);
    ellipse(g, 242, 268, 48, 24, '#f4cf6a', -0.4);
    ellipse(g, 200, 282, 18, 16, '#dcae3c');
  },
  tree(g) {
    rrect(g, 178, 430, 44, 70, 4, '#6b3f28');
    for (const [y, w] of [[450, 340], [350, 280], [255, 215], [170, 150]]) {
      poly(g, [[200 - w / 2, y], [200, y - 150], [200 + w / 2, y]], '#1f6b42');
      poly(g, [[200 - w / 4, y - 70], [200, y - 150], [200 + w / 4, y - 70]], '#2b8454');
    }
    for (const [x, y, col] of [[140, 420, '#e8404c'], [255, 400, '#ffd166'], [190, 330, '#6fa8ff'], [160, 270, '#ffd166'], [235, 255, '#e8404c'], [200, 175, '#6fd0c0']]) ellipse(g, x, y, 13, 13, col);
    g.font = '80px serif';
    g.textAlign = 'center';
    g.fillStyle = '#ffd94a';
    g.fillText('★', 200, 55);
  },
  snowman(g) {
    ellipse(g, 200, 400, 100, 96, '#f4f9ff');
    ellipse(g, 200, 270, 74, 72, '#fbfdff');
    ellipse(g, 200, 168, 54, 52, '#fff');
    rrect(g, 148, 112, 104, 18, 6, '#27303f');
    rrect(g, 165, 50, 70, 66, 6, '#27303f');
    ellipse(g, 182, 160, 6, 7, '#27303f');
    ellipse(g, 218, 160, 6, 7, '#27303f');
    poly(g, [[200, 174], [260, 188], [200, 192]], '#f08a30');
    rrect(g, 150, 205, 100, 26, 12, '#c63844');
    rrect(g, 222, 218, 26, 80, 10, '#c63844');
    for (const y of [262, 300, 370]) ellipse(g, 200, y, 9, 9, '#27303f');
  },
};

export function propTexture(name) {
  const [w, h] = PROP_SIZES[name] || [400, 500];
  const k = w > 1000 ? 1.5 : 2;
  const [c, g] = canvas(w * k, h * k);
  g.scale(k, k);
  PROPS[name](g);
  return paperEdge(paintFinish(c), 5);
}
