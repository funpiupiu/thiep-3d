// Hình vẽ cho các cảnh nhiều lớp: sân trường, Tết, biển.
import { BACKDROPS, PROPS, PROP_SIZES, FLOORS, SERIF, ellipse, poly, rrect, fitText } from './art.js';

let seed = 99;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

function sky(g, stops) {
  const grad = g.createLinearGradient(0, 70, 0, 960);
  stops.forEach((color, i) => grad.addColorStop(i / (stops.length - 1), color));
  rrect(g, 70, 70, 780, 890, 24, grad);
}

function title(g, text, color, y = 230) {
  g.textAlign = 'center';
  g.fillStyle = color;
  g.save();
  g.shadowColor = 'rgba(0,0,0,.25)';
  g.shadowBlur = 10;
  fitText(g, text, 460, y, 700, 70, SERIF, 'italic 700');
  g.restore();
}

function cloud(g, x, y, s, color = 'rgba(255,255,255,.9)') {
  for (const [dx, dy, r] of [[0, 0, 40], [42, -18, 46], [88, 0, 36], [44, 12, 48]]) ellipse(g, x + dx * s, y + dy * s, r * s, r * 0.72 * s, color);
}

// Tán lá/hoa gồm nhiều chấm tròn.
function foliage(g, cx, cy, rx, ry, colors, count, size) {
  for (let i = 0; i < count; i++) {
    const a = rand() * Math.PI * 2, d = Math.sqrt(rand());
    ellipse(g, cx + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d, size * (0.6 + rand()), size * (0.5 + rand() * 0.6), colors[i % colors.length], rand() * 3);
  }
}

function branch(g, points, width, color = '#5e3a24') {
  g.strokeStyle = color;
  g.lineCap = 'round';
  g.lineWidth = width;
  g.beginPath();
  g.moveTo(...points[0]);
  g.quadraticCurveTo(...points[1], ...points[2]);
  g.stroke();
}

function pupil(g, x, ground, s, shirt, lower, scarf) {
  g.save();
  g.translate(x, ground);
  g.scale(s, s);
  for (const side of [-1, 1]) {
    rrect(g, side * 13 - 9, -86, 18, 76, 7, lower);
    ellipse(g, side * 14, -6, 14, 8, '#4a342c');
    branch(g, [[side * 30, -180], [side * 46, -150], [side * 40, -112]], 15, shirt === '#fbfbf8' ? '#eeeae2' : shirt);
    ellipse(g, side * 40, -108, 8, 9, '#f6cdb2');
  }
  rrect(g, -34, -198, 68, 122, 24, shirt);
  branch(g, [[0, -176], [1, -130], [0, -84]], 1.5, 'rgba(120,90,80,.35)');
  if (scarf) {
    poly(g, [[-20, -198], [20, -198], [0, -170]], scarf);
    poly(g, [[-4, -174], [4, -174], [12, -140], [2, -148]], scarf);
    poly(g, [[-4, -174], [4, -174], [-12, -142], [-2, -150]], scarf);
  }
  rrect(g, -9, -208, 18, 16, 6, '#eebf9f');
  ellipse(g, 0, -240, 41, 40, '#2b1a17');
  ellipse(g, 0, -232, 35, 36, '#f8d3b9');
  for (const side of [-1, 1]) {
    ellipse(g, side * 35, -230, 7, 9, '#f2c4a6');
    ellipse(g, side * 20, -219, 8, 5, 'rgba(240,120,110,.4)');
    ellipse(g, side * 13, -233, 5, 6.5, '#33211d');
    ellipse(g, side * 13 + 2, -236, 1.8, 2, '#fff');
    branch(g, [[side * 7, -246], [side * 13, -249], [side * 20, -246]], 2, '#4a2e26');
  }
  branch(g, [[-8, -216], [0, -208], [8, -216]], 2.6, '#b84a50');
  g.fillStyle = '#2b1a17';
  g.beginPath();
  g.moveTo(-39, -236);
  g.bezierCurveTo(-40, -296, 40, -296, 39, -236);
  g.bezierCurveTo(30, -262, 14, -266, 4, -264);
  g.bezierCurveTo(-8, -256, -28, -258, -39, -236);
  g.fill();
  branch(g, [[-22, -270], [-4, -282], [18, -274]], 4, 'rgba(255,210,180,.28)');
  g.restore();
}

// ---------- Phông ----------
BACKDROPS.schoolyard = (g, card) => {
  sky(g, ['#8fcdf0', '#d8eff8', '#fdf0d0']);
  seed = 101;
  for (const [x, y, s] of [[130, 360, 1], [560, 310, 1.2], [330, 460, 0.8]]) cloud(g, x, y, s);
  for (let i = 0; i < 9; i++) foliage(g, 110 + i * 92, 800, 80, 90, ['#79a96a', '#5f9460', '#8fb878'], 60, 18);
  rrect(g, 70, 840, 780, 120, 10, '#c9d9a8');
  title(g, card.cover, '#b3261e');
};

BACKDROPS.tet = (g, card) => {
  sky(g, ['#9c1219', '#c92a24', '#e8663a']);
  ellipse(g, 460, 520, 250, 250, '#f7c65a');
  ellipse(g, 460, 520, 205, 205, '#fbdc8a');
  seed = 111;
  for (const [x, y, c] of [[190, 340, '#ffe27a'], [720, 380, '#ffb0a0'], [660, 180, '#ffe27a'], [200, 150, '#fff1c0']]) {
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2, r = 50 + rand() * 40;
      branch(g, [[x + Math.cos(a) * 14, y + Math.sin(a) * 14], [x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6], [x + Math.cos(a) * r, y + Math.sin(a) * r]], 3, c);
      ellipse(g, x + Math.cos(a) * (r + 9), y + Math.sin(a) * (r + 9), 4, 4, c);
    }
  }
  for (let i = 0; i < 6; i++) ellipse(g, 120 + i * 140, 900, 140, 90, i % 2 ? '#8a1a1a' : '#a52620');
  title(g, card.cover, '#fff0bc', 262);
};

BACKDROPS.beach = (g, card) => {
  sky(g, ['#4b4f94', '#c8688c', '#f59a62', '#fbd27a']);
  g.save();
  g.shadowColor = '#ffd98a';
  g.shadowBlur = 90;
  ellipse(g, 470, 590, 140, 140, '#ffe3a0');
  g.restore();
  seed = 121;
  for (const [x, y, s] of [[110, 330, 1.1], [600, 400, 1], [380, 300, 0.6]]) cloud(g, x, y, s, 'rgba(255,196,184,.75)');
  rrect(g, 70, 640, 780, 320, 8, '#3e6f9c');
  for (let i = 0; i < 90; i++) {
    const y = 655 + rand() * 280;
    const x = i < 40 ? 400 + rand() * 120 : 90 + rand() * 710;
    rrect(g, x, y, 30 + rand() * 40, 4, 2, i < 40 ? 'rgba(255,220,140,.8)' : 'rgba(190,225,245,.45)');
  }
  title(g, card.cover, '#fff3d6');
};

// ---------- Nền tấm đáy ----------
FLOORS.schoolyard = (g) => {
  for (let x = 60; x < 1340; x += 128) {
    for (let y = 60; y < 940; y += 110) {
      rrect(g, x + 3, y + 3, Math.min(122, 1337 - x), Math.min(104, 937 - y), 6, (x + y) % 256 < 128 ? '#d9a184' : '#cf9276');
    }
  }
};
FLOORS.tet = (g) => {
  rrect(g, 70, 70, 1260, 860, 20, '#a6201f');
  rrect(g, 480, 70, 440, 860, 0, '#bc2c24');
  g.strokeStyle = '#f0c050';
  g.lineWidth = 8;
  g.strokeRect(100, 100, 1200, 800);
  for (let y = 160; y < 880; y += 130) for (const x of [180, 1220]) ellipse(g, x, y, 26, 26, '#f0c050');
};
FLOORS.beach = (g) => {
  const grad = g.createLinearGradient(0, 40, 0, 960);
  grad.addColorStop(0, '#3e6f9c');
  grad.addColorStop(0.42, '#7fb8c8');
  grad.addColorStop(0.5, '#f4ead0');
  grad.addColorStop(0.58, '#ecd09a');
  grad.addColorStop(1, '#dcb878');
  rrect(g, 50, 50, 1300, 900, 16, grad);
  seed = 131;
  for (let i = 0; i < 900; i++) ellipse(g, 60 + rand() * 1280, 560 + rand() * 380, 2, 2, 'rgba(140,100,50,.35)');
};

// ---------- Vật dựng đứng ----------
const prop = (name, width, height, draw) => {
  PROP_SIZES[name] = [width, height];
  PROPS[name] = (g) => { seed = 7 + name.length * 31; draw(g); };
};

prop('school', 1200, 620, (g) => {
  for (const x of [40, 820]) {
    rrect(g, x, 220, 340, 400, 4, '#f4cf6e');
    poly(g, [[x - 20, 224], [x + 40, 150], [x + 300, 150], [x + 360, 224]], '#b5452f');
  }
  rrect(g, 360, 150, 480, 470, 4, '#f8da82');
  poly(g, [[330, 156], [600, 20], [870, 156]], '#c04e34');
  ellipse(g, 600, 100, 34, 34, '#fdf6e0');
  branch(g, [[600, 100], [600, 90], [600, 76]], 5, '#333');
  branch(g, [[600, 100], [610, 100], [622, 104]], 5, '#333');
  for (const x of [70, 175, 280, 850, 955, 1060]) {
    for (const y of [270, 440]) {
      rrect(g, x, y, 74, 108, 30, '#7a4a30');
      rrect(g, x + 8, y + 10, 58, 90, 24, '#9fd0e4');
    }
  }
  for (const x of [400, 520, 640, 760]) {
    rrect(g, x, 250, 50, 100, 24, '#9fd0e4');
  }
  rrect(g, 390, 180, 420, 52, 8, '#b3261e');
  g.fillStyle = '#ffe9a0';
  g.textAlign = 'center';
  g.font = `700 32px ${SERIF}`;
  g.fillText('TRƯỜNG MẾN YÊU', 600, 218);
  rrect(g, 525, 420, 150, 200, 60, '#6b3f28');
  rrect(g, 596, 430, 8, 190, 2, '#4a2a1a');
});

prop('phoenix', 600, 700, (g) => {
  branch(g, [[300, 700], [280, 520], [300, 340]], 46);
  branch(g, [[290, 480], [200, 400], [140, 300]], 22);
  branch(g, [[300, 430], [400, 360], [470, 260]], 22);
  for (const [x, y, rx, ry] of [[300, 180, 200, 150], [130, 280, 120, 100], [470, 260, 125, 105], [300, 320, 150, 90]]) {
    foliage(g, x, y, rx, ry, ['#4e8a3c', '#5f9c46'], 130, 15);
    foliage(g, x, y - 20, rx * 0.9, ry * 0.8, ['#e63a26', '#f4592c', '#cf2a1e'], 150, 12);
  }
});

prop('flagpole', 400, 700, (g) => {
  rrect(g, 110, 660, 100, 40, 6, '#a8a29a');
  rrect(g, 152, 40, 16, 640, 6, '#d8d4cc');
  ellipse(g, 160, 36, 18, 18, '#e8c45a');
  g.fillStyle = '#da251d';
  g.beginPath();
  g.moveTo(168, 60);
  g.bezierCurveTo(240, 30, 300, 96, 390, 62);
  g.lineTo(390, 212);
  g.bezierCurveTo(300, 246, 240, 180, 168, 210);
  g.fill();
  const star = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 20 : 50;
    star.push([278 + Math.cos(a) * r, 137 + Math.sin(a) * r]);
  }
  poly(g, star, '#ffde00');
});

prop('flowerbed', 700, 220, (g) => {
  rrect(g, 20, 150, 660, 70, 12, '#a8603c');
  foliage(g, 350, 130, 320, 40, ['#4e8a3c', '#6aa84e'], 260, 14);
  for (let x = 60; x < 660; x += 54) {
    const y = 80 + rand() * 55, color = ['#f2527a', '#ffd23c', '#fff', '#ff8a3c'][((x / 54) | 0) % 4];
    for (let i = 0; i < 5; i++) ellipse(g, x + Math.cos(i * 1.26) * 14, y + Math.sin(i * 1.26) * 14, 12, 12, color);
    ellipse(g, x, y, 9, 9, '#e8a020');
  }
});

prop('bench', 500, 260, (g) => {
  for (const x of [70, 410]) rrect(g, x, 120, 22, 140, 4, '#333a40');
  for (const y of [30, 80, 150]) rrect(g, 30, y, 440, 34, 8, '#a86a38');
});

prop('bike', 600, 420, (g) => {
  g.lineWidth = 14;
  for (const x of [130, 470]) {
    g.strokeStyle = '#2c3038';
    g.beginPath(); g.arc(x, 300, 108, 0, Math.PI * 2); g.stroke();
    ellipse(g, x, 300, 14, 14, '#888');
  }
  for (const pts of [[[130, 300], [230, 170], [300, 300]], [[130, 300], [215, 300], [300, 300]], [[300, 300], [370, 190], [420, 170]], [[230, 170], [300, 180], [400, 180]], [[470, 300], [440, 230], [405, 120]]]) branch(g, pts, 12, '#2f8f8a');
  rrect(g, 195, 150, 80, 22, 10, '#4a2a1a');
  rrect(g, 415, 130, 130, 80, 8, '#c8924c');
  foliage(g, 480, 115, 70, 40, ['#f2527a', '#fff', '#ffd23c', '#6aa84e'], 60, 13);
});

prop('pupils', 600, 500, (g) => {
  pupil(g, 130, 495, 1.5, '#fbfbf8', '#243a66', '#da251d');
  pupil(g, 310, 495, 1.65, '#fbfbf8', '#243a66', '#da251d');
  pupil(g, 480, 495, 1.4, '#fbfbf8', '#243a66', '#da251d');
});

prop('house', 900, 700, (g) => {
  rrect(g, 110, 300, 680, 400, 4, '#f6d9a0');
  poly(g, [[20, 320], [190, 130], [710, 130], [880, 320]], '#a43a28');
  for (let x = 90; x < 850; x += 46) ellipse(g, x, 312, 25, 22, '#7e2a1e');
  rrect(g, 230, 100, 440, 40, 18, '#7e2a1e');
  poly(g, [[20, 320], [0, 270], [70, 285]], '#7e2a1e');
  poly(g, [[880, 320], [900, 270], [830, 285]], '#7e2a1e');
  for (const x of [140, 270, 600, 730]) rrect(g, x, 330, 34, 370, 6, '#8a2418');
  rrect(g, 345, 420, 210, 280, 6, '#6b2014');
  rrect(g, 446, 430, 8, 270, 2, '#f0c050');
  for (const x of [425, 475]) ellipse(g, x, 575, 11, 11, '#f0c050');
  rrect(g, 300, 345, 300, 62, 6, '#c8201c');
  g.fillStyle = '#ffe27a';
  g.textAlign = 'center';
  g.font = `700 38px ${SERIF}`;
  g.fillText('Phúc · Lộc · Thọ', 450, 389);
  for (const x of [180, 640]) {
    rrect(g, x, 440, 80, 130, 4, '#8a2418');
    for (let i = 1; i < 4; i++) rrect(g, x + i * 20 - 3, 448, 6, 114, 2, '#f6d9a0');
  }
});

function blossomTree(g, petals, heart) {
  branch(g, [[260, 590], [230, 430], [300, 320]], 34);
  const branches = [[[300, 320], [250, 200], [120, 150]], [[295, 340], [380, 250], [440, 110]], [[270, 410], [160, 330], [60, 330]], [[285, 370], [400, 380], [480, 300]], [[290, 320], [290, 180], [250, 60]]];
  for (const pts of branches) branch(g, pts, 14);
  for (const [from, mid, to] of branches) {
    for (let i = 0; i < 22; i++) {
      const t = 0.25 + (i / 22) * 0.75;
      const x = (1 - t) ** 2 * from[0] + 2 * (1 - t) * t * mid[0] + t * t * to[0] + rand() * 56 - 28;
      const y = (1 - t) ** 2 * from[1] + 2 * (1 - t) * t * mid[1] + t * t * to[1] + rand() * 56 - 28;
      for (let k = 0; k < 5; k++) ellipse(g, x + Math.cos(k * 1.26) * 10, y + Math.sin(k * 1.26) * 10, 9, 9, petals[i % petals.length]);
      ellipse(g, x, y, 5, 5, heart);
    }
  }
  poly(g, [[170, 590], [350, 590], [325, 698], [195, 698]], '#2a5a8a');
  rrect(g, 160, 580, 200, 28, 8, '#3a74a8');
}
prop('peach', 520, 700, (g) => blossomTree(g, ['#f48fb1', '#f8bbd0', '#ec6f98'], '#c2185b'));
prop('apricot', 520, 700, (g) => blossomTree(g, ['#ffd21f', '#ffe45c', '#f9b800'], '#c96a00'));

prop('lanterns', 300, 460, (g) => {
  for (const [x, y, s] of [[90, 170, 1], [215, 280, 0.85]]) {
    rrect(g, x - 2, 0, 4, y - 60 * s, 2, '#6a4a2a');
    ellipse(g, x, y, 72 * s, 62 * s, '#d81f1f');
    for (const w of [50, 26]) {
      g.strokeStyle = '#f0a030';
      g.lineWidth = 3;
      g.beginPath(); g.ellipse(x, y, w * s, 62 * s, 0, 0, Math.PI * 2); g.stroke();
    }
    for (const dy of [-70, 56]) rrect(g, x - 30 * s, y + dy * s, 60 * s, 16 * s, 4, '#f0c050');
    for (let i = -3; i <= 3; i++) rrect(g, x + i * 7 * s, y + 72 * s, 3, 60 * s, 1, '#f0c050');
  }
});

prop('banhchung', 460, 340, (g) => {
  for (const [x, y] of [[40, 220], [230, 220], [135, 105]]) {
    rrect(g, x, y, 185, 115, 10, '#3f7a34');
    rrect(g, x + 12, y + 10, 161, 18, 6, '#58994a');
    for (const k of [55, 120]) rrect(g, x + k, y, 10, 115, 2, '#e8d8a0');
    rrect(g, x, y + 55, 185, 10, 2, '#e8d8a0');
  }
  rrect(g, 190, 60, 75, 55, 8, '#c8201c');
});

prop('melon', 420, 300, (g) => {
  rrect(g, 60, 240, 300, 56, 12, '#8a2418');
  ellipse(g, 210, 150, 150, 110, '#1f6b34');
  for (const w of [110, 62, 18]) {
    g.strokeStyle = '#3f9a50';
    g.lineWidth = 12;
    g.beginPath(); g.ellipse(210, 150, w, 104, 0, 0, Math.PI * 2); g.stroke();
  }
  poly(g, [[210, 100], [262, 150], [210, 200], [158, 150]], '#c8201c');
  g.fillStyle = '#ffe27a';
  g.textAlign = 'center';
  g.font = `700 44px ${SERIF}`;
  g.fillText('Lộc', 210, 166);
});

prop('firecrackers', 220, 640, (g) => {
  rrect(g, 106, 0, 8, 520, 3, '#6a4a2a');
  for (let y = 70; y < 510; y += 36) {
    for (const side of [-1, 1]) {
      g.save();
      g.translate(110, y);
      g.rotate(side * 0.7);
      rrect(g, side > 0 ? 6 : -76, -13, 70, 26, 8, '#d81f1f');
      rrect(g, side > 0 ? 62 : -76, -13, 14, 26, 4, '#f0c050');
      g.restore();
    }
  }
  ellipse(g, 110, 565, 66, 66, '#d81f1f');
  g.fillStyle = '#ffe27a';
  g.textAlign = 'center';
  g.font = `700 70px ${SERIF}`;
  g.fillText('Tết', 110, 590);
});

function couplet(g, text) {
  rrect(g, 20, 10, 140, 580, 10, '#c8201c');
  g.strokeStyle = '#f0c050';
  g.lineWidth = 6;
  g.strokeRect(32, 22, 116, 556);
  g.fillStyle = '#ffe27a';
  g.textAlign = 'center';
  g.font = `700 54px ${SERIF}`;
  text.split(' ').forEach((w, i) => g.fillText(w, 90, 100 + i * 92));
}
prop('coupletLeft', 180, 600, (g) => couplet(g, 'Tết đến gia đình sum họp'));
prop('coupletRight', 180, 600, (g) => couplet(g, 'Xuân về con cháu bình an'));

prop('tetKids', 460, 500, (g) => {
  pupil(g, 140, 495, 1.6, '#d81f1f', '#fbe3b0', '#f0c050');
  pupil(g, 320, 495, 1.45, '#f0b020', '#b3261e', '#d81f1f');
});

prop('wave', 1400, 240, (g) => {
  g.fillStyle = '#4f93b8';
  g.beginPath();
  g.moveTo(0, 240);
  g.lineTo(0, 130);
  for (let x = 0; x < 1400; x += 175) g.bezierCurveTo(x + 50, 40, x + 125, 40, x + 175, 130);
  g.lineTo(1400, 240);
  g.fill();
  for (let x = 0; x < 1400; x += 175) {
    branch(g, [[x + 40, 85], [x + 88, 40], [x + 136, 85]], 14, '#e8f8ff');
    branch(g, [[x + 60, 175], [x + 100, 145], [x + 150, 178]], 8, '#8cc4dc');
  }
});

prop('lighthouse', 360, 700, (g) => {
  ellipse(g, 180, 690, 175, 70, '#6a5a58');
  poly(g, [[110, 650], [140, 190], [220, 190], [250, 650]], '#faf4e8');
  for (const y of [260, 400, 540]) poly(g, [[135 - (y - 190) * 0.065, y], [225 + (y - 190) * 0.065, y], [229 + (y - 190) * 0.065, y + 62], [131 - (y - 190) * 0.065, y + 62]], '#d23a2e');
  rrect(g, 120, 172, 120, 24, 6, '#333a48');
  rrect(g, 140, 100, 80, 74, 6, '#ffe27a');
  rrect(g, 177, 100, 6, 74, 1, '#333a48');
  poly(g, [[125, 104], [180, 40], [235, 104]], '#d23a2e');
});

prop('boat', 520, 480, (g) => {
  rrect(g, 252, 40, 12, 340, 4, '#6b3f28');
  poly(g, [[270, 50], [270, 350], [480, 350]], '#fbf3e2');
  poly(g, [[246, 90], [246, 350], [80, 350]], '#f2825a');
  poly(g, [[262, 34], [330, 54], [262, 76]], '#d23a2e');
  poly(g, [[40, 372], [490, 372], [420, 460], [120, 460]], '#8a4a2c');
  rrect(g, 40, 372, 450, 20, 6, '#c8844c');
});

prop('palm', 560, 700, (g) => {
  branch(g, [[230, 700], [330, 460], [280, 230]], 42, '#8a5a34');
  for (let y = 660; y > 270; y -= 42) branch(g, [[245 + (660 - y) * 0.12, y], [270 + (660 - y) * 0.08, y + 10], [300 + (660 - y) * 0.05, y]], 5, '#6a4224');
  for (const [mx, my, x, y] of [[150, 80, 40, 260], [160, 190, 70, 400], [240, 40, 150, 70], [360, 40, 470, 90], [440, 140, 540, 290], [390, 230, 450, 420]]) {
    g.fillStyle = '#2f7a4a';
    g.beginPath();
    g.moveTo(280, 225);
    g.quadraticCurveTo(mx, my, x, y);
    g.quadraticCurveTo(mx + 20, my + 90, 280, 245);
    g.fill();
    branch(g, [[280, 232], [mx + 10, my + 38], [x, y]], 5, '#56a066');
  }
  for (const [x, y] of [[255, 258], [305, 262], [282, 285]]) ellipse(g, x, y, 28, 30, '#7a4a28');
});

prop('umbrella', 480, 460, (g) => {
  rrect(g, 232, 120, 14, 340, 4, '#8a5a34');
  const colors = ['#ef5a5a', '#fff4dc'];
  for (let i = 0; i < 6; i++) {
    g.fillStyle = colors[i % 2];
    g.beginPath();
    g.moveTo(240, 40);
    g.lineTo(20 + i * 73.3, 200);
    g.quadraticCurveTo(57 + i * 73.3, 160, 93.3 + i * 73.3, 200);
    g.fill();
  }
  rrect(g, 90, 420, 300, 34, 8, '#3fa8a0');
});

prop('shells', 560, 200, (g) => {
  const star = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 34 : 85;
    star.push([110 + Math.cos(a) * r, 120 + Math.sin(a) * r]);
  }
  poly(g, star, '#f08a4a');
  for (const [x, s, color] of [[300, 1, '#f8c8c0'], [440, 0.75, '#fbe8c8']]) {
    g.fillStyle = color;
    g.beginPath(); g.arc(x, 195, 90 * s, Math.PI, 0); g.fill();
    for (let i = 1; i < 6; i++) branch(g, [[x, 195], [x, 190], [x - Math.cos((i * Math.PI) / 6) * 82 * s, 195 - Math.sin((i * Math.PI) / 6) * 82 * s]], 4, '#d8988c');
  }
});

prop('couple', 420, 500, (g) => {
  pupil(g, 140, 495, 1.65, '#fbfbf8', '#3a5a8a');
  pupil(g, 280, 495, 1.5, '#ef6f8f', '#ef6f8f');
});

prop('gulls', 500, 200, (g) => {
  for (const [x, y, s] of [[100, 120, 1], [270, 60, 1.25], [420, 130, 0.8]]) {
    branch(g, [[x - 60 * s, y], [x - 28 * s, y - 40 * s], [x, y]], 10 * s, '#fdfdfd');
    branch(g, [[x, y], [x + 28 * s, y - 40 * s], [x + 60 * s, y]], 10 * s, '#fdfdfd');
  }
});
