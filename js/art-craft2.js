// Tranh cho loạt mẫu chuyển động và phố cổ Hội An.
import { BACKDROPS, FLOORS, SERIF, fitText } from './art.js';
import { mix } from './paint.js';
import { prop, ink, grad, dot, blossom, leaves, hydrangea, cloudOutline } from './art-craft.js';

let seed = 7;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const LINE = '#6a4a44';

// ---------- Ngựa đu quay ----------
function horse(g, body, mane, saddle) {
  const shadeTone = mix(body, 'dark', 0.15);
  for (const d of ['M128 262 C120 300 96 320 92 352 l26 6 c10 -28 34 -48 42 -84Z', 'M270 262 C290 296 286 322 300 350 l26 -6 c-8 -30 -2 -58 -22 -96Z']) ink(g, d, shadeTone, 4, LINE);
  ink(g, 'M96 168 C70 176 46 210 52 262 C60 250 72 248 80 254 C76 226 84 206 104 200Z', mane, 4, LINE);
  ink(g, 'M100 180 C150 150 230 160 276 168 C296 130 306 96 336 74 L346 46 L364 70 C392 84 408 108 414 132 C410 150 392 152 376 144 C366 140 356 142 350 152 C340 190 340 232 312 262 C260 290 160 290 118 264 C94 246 88 206 100 180Z', grad(g, 60, 290, '#ffffff', body, shadeTone), 4.5, LINE);
  for (const d of ['M140 262 C150 300 176 306 190 340 l24 -12 c-10 -30 -20 -44 -22 -70Z', 'M248 264 C236 296 214 304 206 336 l24 10 c14 -24 40 -40 54 -78Z']) ink(g, d, body, 4, LINE);
  ink(g, 'M336 74 C316 80 300 110 290 140 C276 160 268 172 262 190 C284 186 300 172 308 156 C314 168 322 160 326 140 C334 146 338 128 340 112 C352 112 352 92 336 74Z', mane, 4, LINE);
  ink(g, 'M168 168 C178 206 228 210 244 170 C232 156 184 152 168 168Z', saddle, 4, LINE);
  ink(g, 'M186 196 C190 240 218 244 226 198', null, 7, saddle);
  for (let k = 0; k < 7; k++) dot(g, 172 + k * 12, 196 + Math.sin(k) * 4, 5, 5, '#ffd45e');
  ink(g, 'M352 104 C366 128 378 138 398 140 M350 106 L340 152', null, 5, saddle);
  dot(g, 372, 100, 6.5, 8, '#3a2420');
  dot(g, 374, 97, 2.4, 3, '#fff');
  dot(g, 386, 124, 10, 6, 'rgba(240,120,130,.5)');
  for (let k = 0; k < 5; k++) dot(g, 300 + Math.cos(k * 1.256) * 12, 226 + Math.sin(k * 1.256) * 12, 8, 8, saddle);
  dot(g, 300, 226, 7, 7, '#ffd45e');
}
prop('horsePink', 460, 380, (g) => horse(g, '#fff4f0', '#f3a3b8', '#e0607e'));
prop('horseBlue', 460, 380, (g) => horse(g, '#f6fbff', '#9fc9e8', '#4f8fc8'));

// ---------- Cô dâu chú rể ----------
prop('weddingPair', 460, 500, (g) => {
  const face = (x, hair) => {
    dot(g, x, 106, 49, 44, '#2b1a17');
    ink(g, `M${x - 42} 124 C${x - 42} 70 ${x + 42} 70 ${x + 42} 124 C${x + 42} 170 ${x - 42} 170 ${x - 42} 124Z`, grad(g, 80, 170, '#ffe6d4', '#f6cbb0'), 3, LINE);
    for (const s of [-1, 1]) { dot(g, x + s * 17, 126, 5.5, 7, '#3a2420'); dot(g, x + s * 17 + 2, 123, 2, 2.4, '#fff'); dot(g, x + s * 27, 142, 10, 6, 'rgba(240,120,120,.45)'); }
    ink(g, `M${x - 10} 146 q10 9 20 0`, null, 3, '#b8484e');
    ink(g, hair, '#2b1a17', 2, '#1a0f0d');
  };
  // chú rể
  for (const x of [128, 176]) ink(g, `M${x - 20} 360 h40 v128 h-40Z`, '#2c3a56', 3, LINE);
  ink(g, 'M96 190 C110 172 190 172 206 190 L216 372 H86Z', grad(g, 180, 372, '#3d4f74', '#26334f'), 3.5, LINE);
  ink(g, 'M130 182 L152 262 L174 182Z', '#fff', 2.5, LINE);
  ink(g, 'M138 194 l14 8 14 -8 v22 l-14 -8 -14 8Z', '#d8405c', 2.5, LINE);
  ink(g, 'M100 200 C76 230 72 290 84 320 L108 316 C104 280 108 250 116 226Z', '#33435f', 3, LINE);
  face(152, 'M104 122 C96 66 150 54 180 70 C206 80 206 110 198 124 C192 100 168 96 148 100 C128 98 112 104 104 122Z');
  // cô dâu
  ink(g, 'M300 74 C230 90 218 250 206 470 C250 484 290 486 300 486 C340 486 420 480 440 462 C420 260 390 90 300 74Z', 'rgba(255,255,255,.72)', 2.5, '#d8c8d0');
  ink(g, 'M268 196 C280 184 324 184 336 196 L344 262 C378 330 408 420 416 478 C360 498 250 498 196 478 C206 420 232 330 262 262Z', grad(g, 190, 490, '#ffffff', '#fdf2f4', '#ead8e2'), 3.5, LINE);
  for (const d of ['M280 290 Q262 390 236 474', 'M304 300 V486', 'M326 290 Q346 390 374 474']) ink(g, d, null, 3, 'rgba(190,150,170,.45)');
  for (let x = 206; x < 412; x += 22) dot(g, x, 472 + Math.sin(x) * 4, 8, 6, '#f7c6d2');
  face(302, 'M252 126 C244 60 300 52 330 66 C356 76 360 110 350 128 C346 104 322 92 304 92 C284 92 262 104 252 126Z');
  blossom(g, 302, 66, 46, 10, ['#f7a8bc', '#fff'], 14, 13);
  blossom(g, 232, 300, 40, 30, ['#f48fa8', '#fff', '#f7c6d2', '#e8607c'], 34, 15);
  leaves(g, 232, 320, 36, 20, 16, 12);
});

// ---------- Thỏ ngọc ----------
prop('moonRabbit', 420, 480, (g) => {
  for (const s of [-1, 1]) { g.save(); g.translate(200 + s * 34, 120); g.rotate(s * 0.2); ink(g, 'M-24 34 C-34 -40 -20 -104 0 -104 C20 -104 34 -40 24 34Z', '#fffdf8', 4.5, LINE); ink(g, 'M-10 24 C-14 -20 -8 -72 0 -72 C8 -72 14 -20 10 24Z', '#f9b4c0', 0); g.restore(); }
  ink(g, 'M200 262 C120 270 92 340 100 420 C110 462 160 470 200 470 C240 470 290 462 300 420 C308 340 280 270 200 262Z', grad(g, 262, 470, '#ffffff', '#f2e8ec'), 4.5, LINE);
  ink(g, 'M130 320 C160 296 240 296 270 320 L262 372 C230 388 170 388 138 372Z', grad(g, 300, 388, '#f27a8c', '#c83a54'), 3.5, LINE);
  for (let k = 0; k < 6; k++) dot(g, 150 + k * 20, 344 + Math.sin(k * 2) * 8, 5, 5, '#ffd45e');
  ink(g, 'M200 110 C124 110 88 160 92 208 C96 262 148 282 200 282 C252 282 304 262 308 208 C312 160 276 110 200 110Z', grad(g, 110, 282, '#ffffff', '#f6ecee'), 4.5, LINE);
  for (const s of [-1, 1]) { dot(g, 200 + s * 46, 202, 11, 14, '#4a2430'); dot(g, 203 + s * 46, 196, 4, 5, '#fff'); dot(g, 200 + s * 74, 230, 20, 12, '#f9b4c0'); }
  ink(g, 'M191 222 q9 -8 18 0 q-2 10 -9 10 q-7 0 -9 -10Z M200 232 q-2 14 -16 12 M200 232 q2 14 16 12', '#e87a8a', 3, LINE);
  ink(g, 'M120 400 a82 34 0 0 0 160 0Z', grad(g, 400, 440, '#d8a050', '#a06a28'), 4, LINE);
  for (const x of [156, 200, 244]) { dot(g, x, 394, 26, 17, '#e8a850'); dot(g, x, 390, 20, 11, '#f6c878'); }
});

// ---------- Vật nhỏ ----------
prop('cloudPaper', 520, 240, (g) => { for (const [x, y, r] of [[110, 160, 72], [200, 110, 86], [310, 104, 90], [410, 158, 74], [260, 170, 92]]) dot(g, x, y, r, r * 0.8, grad(g, 20, 240, '#ffffff', '#e4eefa')); });
prop('popcorn', 320, 420, (g) => {
  ink(g, 'M50 160 H270 L240 400 H80Z', '#fff8ec', 4, LINE);
  for (let k = 0; k < 4; k++) ink(g, `M${66 + k * 56} 162 h28 l${-6 + k * 2} 236 h-18Z`, '#e8505e', 0);
  ink(g, 'M50 160 H270 L240 400 H80Z', null, 4, LINE);
  for (const [x, y] of [[80, 140], [130, 120], [180, 116], [236, 138], [104, 92], [160, 72], [214, 92], [156, 130]]) for (let k = 0; k < 4; k++) dot(g, x + Math.cos(k * 1.57) * 15, y + Math.sin(k * 1.57) * 15, 19, 18, k % 2 ? '#fff6d8' : '#ffe9a8');
});
prop('tulips', 400, 480, (g) => {
  for (const [x, y, c] of [[110, 150, '#f48fa8'], [200, 100, '#e0506c'], [292, 148, '#ffb86a'], [155, 200, '#c98ae0'], [248, 204, '#f8c0d0']]) {
    ink(g, `M200 440 Q${(x + 200) / 2} ${y + 160} ${x} ${y + 40}`, null, 8, '#5c9450');
    ink(g, `M${x - 36} ${y - 34} C${x - 50} ${y + 30} ${x - 20} ${y + 56} ${x} ${y + 56} C${x + 20} ${y + 56} ${x + 50} ${y + 30} ${x + 36} ${y - 34} L${x + 16} ${y - 4} L${x} ${y - 44} L${x - 16} ${y - 4}Z`, grad(g, y - 44, y + 56, mix(c, 'light', 0.35), c), 3, LINE);
  }
  for (const [a, b] of [[110, 300], [300, 310], [150, 340], [262, 350]]) ink(g, `M200 446 C${a} 420 ${a - 10} ${b} ${a} ${b - 40} C${a + 30} ${b + 20} 200 400 200 446Z`, '#6aa85a', 2.5, LINE);
  ink(g, 'M130 400 H270 L252 474 H148Z', grad(g, 400, 474, '#fff6ea', '#e8c8b0'), 3.5, LINE);
});
prop('loveLetter', 420, 300, (g) => {
  ink(g, 'M30 60 H390 V280 H30Z', grad(g, 60, 280, '#fffaf2', '#f6e2d6'), 4, LINE);
  ink(g, 'M30 60 L210 190 L390 60', null, 4, LINE);
  ink(g, 'M210 216 C150 170 150 120 188 126 C204 128 210 146 210 146 C210 146 216 128 232 126 C270 120 270 170 210 216Z', '#d8405c', 3, LINE);
});
prop('mooncakes', 460, 260, (g) => {
  ink(g, 'M30 190 C30 230 430 230 430 190 L410 214 C360 250 100 250 50 214Z', grad(g, 180, 250, '#f4e4d0', '#c8a890'), 3.5, LINE);
  for (const [x, y] of [[130, 170], [330, 170], [230, 110]]) {
    for (let k = 0; k < 12; k++) dot(g, x + Math.cos(k * 0.5236) * 66, y + Math.sin(k * 0.5236) * 40, 18, 14, grad(g, y - 50, y + 50, '#e8b060', '#a8662c'));
    dot(g, x, y, 66, 40, grad(g, y - 40, y + 40, '#f4c878', '#c8843c'));
    for (let k = 0; k < 6; k++) ink(g, `M${x} ${y} L${x + Math.cos(k * 1.047) * 46} ${y + Math.sin(k * 1.047) * 27}`, null, 4, '#9a5a24');
    dot(g, x, y, 16, 10, '#e8a850');
  }
});
prop('lotusLamp', 360, 260, (g) => {
  for (const a of [-1.3, 1.3, -0.85, 0.85, -0.4, 0.4, 0]) { g.save(); g.translate(180, 220); g.rotate(a); ink(g, 'M0 0 C-44 -50 -34 -120 0 -150 C34 -120 44 -50 0 0Z', grad(g, -150, 0, '#f27a9c', '#ffe0e8'), 2.5, '#b8486a'); g.restore(); }
  const l = g.createRadialGradient(180, 150, 4, 180, 150, 60);
  l.addColorStop(0, 'rgba(255,250,200,1)');
  l.addColorStop(1, 'rgba(255,200,90,0)');
  dot(g, 180, 150, 60, 60, l);
  dot(g, 180, 150, 10, 20, '#ffb428');
  ink(g, 'M40 220 C80 250 280 250 320 220 C280 206 80 206 40 220Z', '#4f9a5c', 2.5, LINE);
});

// ---------- Hội An ----------
prop('hoSky', 1400, 680, (g, w, h) => {
  g.save();
  g.clip(cloudOutline(w, h, (t) => 250 - Math.sin(t * Math.PI) * 175, 15, 46));
  g.fillStyle = grad(g, 0, h, '#27346e', '#6a4a8c', '#d8708a', '#f8b878', '#fde0a8');
  g.fillRect(0, 0, w, h);
  seed = 31;
  for (let i = 0; i < 110; i++) dot(g, rand() * w, rand() * 300, 1 + rand() * 2.2, 1 + rand() * 2.2, '#fff6d0');
  const l = g.createRadialGradient(980, 200, 30, 980, 200, 190);
  l.addColorStop(0, 'rgba(255,240,190,.9)');
  l.addColorStop(1, 'rgba(255,220,150,0)');
  dot(g, 980, 200, 190, 190, l);
  dot(g, 980, 200, 76, 76, '#fff3c4');
  for (const [x, y, s] of [[220, 260, 1.1], [560, 180, 0.9], [1200, 320, 1]]) for (const [dx, dy, r] of [[0, 0, 40], [50, -18, 48], [102, 0, 40], [52, 14, 44]]) dot(g, x + dx * s, y + dy * s, r * s, r * 0.5 * s, 'rgba(255,200,180,.55)');
  ink(g, 'M0 470 C160 400 300 430 460 400 C640 360 820 420 980 400 C1140 380 1280 420 1400 400 V680 H0Z', grad(g, 360, 600, '#5a4a86', '#8a5a86'), 0);
  g.restore();
});

function oldHouse(g, x, y, w, h, wall, door) {
  ink(g, `M${x} ${y + h} V${y} H${x + w} V${y + h}Z`, grad(g, y, y + h, mix(wall, 'light', 0.3), wall, mix(wall, 'dark', 0.16)), 2.4);
  const roof = grad(g, y - 60, y + 8, '#a85a44', '#7a3a30', '#5c2a26');
  ink(g, `M${x - 22} ${y + 8} C${x + w * 0.1} ${y - 4} ${x + w * 0.2} ${y - 62} ${x + w * 0.24} ${y - 62} H${x + w * 0.76} C${x + w * 0.8} ${y - 62} ${x + w * 0.9} ${y - 4} ${x + w + 22} ${y + 8}Z`, roof, 2.4);
  for (let k = x - 14; k < x + w + 14; k += 13) dot(g, k, y + 6, 6.5, 5, '#8a4438');
  for (let k = 0; k < 2; k++) {
    const wx = x + w * (0.14 + k * 0.48), ww = w * 0.24;
    ink(g, `M${wx} ${y + 34} h${ww} v${h * 0.26} h${-ww}Z`, '#fff0b8', 2);
    for (const sx of [wx - ww * 0.34, wx + ww]) ink(g, `M${sx} ${y + 30} h${ww * 0.34} v${h * 0.3} h${-ww * 0.34}Z`, door, 2);
  }
  ink(g, `M${x - 8} ${y + h * 0.5} h${w + 16} l10 22 h${-w - 36}Z`, roof, 2);
  ink(g, `M${x + w * 0.3} ${y + h} V${y + h * 0.62} H${x + w * 0.7} V${y + h}Z`, grad(g, y + h * 0.6, y + h, '#ffe09a', '#f2a84a'), 2);
  for (const dx of [0.3, 0.6]) ink(g, `M${x + w * dx} ${y + h} V${y + h * 0.62} h${w * 0.1} V${y + h}Z`, door, 2);
}
function lantern(g, x, y, r, c) {
  ink(g, `M${x} ${y - r * 1.7} V${y - r}`, null, 2, '#5a3a24');
  const l = g.createRadialGradient(x, y, r * 0.1, x, y, r * 1.9);
  l.addColorStop(0, 'rgba(255,230,140,.75)');
  l.addColorStop(1, 'rgba(255,200,90,0)');
  dot(g, x, y, r * 1.9, r * 1.9, l);
  ink(g, `M${x} ${y - r} C${x + r * 1.3} ${y - r * 0.8} ${x + r * 1.1} ${y + r * 0.7} ${x} ${y + r} C${x - r * 1.1} ${y + r * 0.7} ${x - r * 1.3} ${y - r * 0.8} ${x} ${y - r}Z`, grad(g, y - r, y + r, mix(c, 'light', 0.45), c), 1.8);
  ink(g, `M${x} ${y - r} V${y + r} M${x} ${y - r} C${x + r * 0.6} ${y} ${x + r * 0.5} ${y} ${x} ${y + r} M${x} ${y - r} C${x - r * 0.6} ${y} ${x - r * 0.5} ${y} ${x} ${y + r}`, null, 1, 'rgba(90,30,20,.5)');
  g.fillStyle = '#f2c14a';
  g.fillRect(x - r * 0.35, y - r - 4, r * 0.7, 6);
  g.fillRect(x - r * 0.35, y + r - 2, r * 0.7, 6);
  ink(g, `M${x} ${y + r + 4} v${r * 0.8}`, null, 3, '#f2c14a');
}
const LAMPS = ['#e8404a', '#f2a42c', '#4aa86a', '#4a7ad0', '#d8589a', '#f2c84a'];

prop('hoHouses', 1400, 520, (g) => {
  ink(g, 'M6 520 V330 C200 300 1200 300 1394 330 V520Z', '#7a5a5c', 0);
  [[20, 190, 200, 330, '#f4c45a', '#3f6a58'], [215, 140, 190, 380, '#f2b04a', '#7a4a30'], [400, 200, 210, 320, '#f8d47a', '#2f5a6a'], [605, 120, 200, 400, '#f0b452', '#3f6a58'], [800, 190, 200, 330, '#f6cc68', '#8a3a34'], [995, 150, 190, 370, '#f2b450', '#2f5a6a'], [1180, 200, 200, 320, '#f8d27a', '#7a4a30']].forEach((a) => oldHouse(g, ...a));
  for (let i = 0; i < 26; i++) lantern(g, 40 + i * 53, 330 + Math.sin(i * 1.3) * 30, 17, LAMPS[i % 6]);
  for (const x of [60, 420, 1000, 1330]) blossom(g, x, 190, 60, 46, ['#e83a8a', '#f2589c', '#f78ab8'], 60, 12);
});

prop('hoBridge', 1400, 460, (g) => {
  ink(g, 'M6 460 V300 C120 250 220 280 320 320 H1080 C1180 280 1280 250 1394 300 V460Z', grad(g, 260, 460, '#8a9a58', '#5a6a44'), 0);
  // chùa Cầu
  ink(g, 'M330 400 C330 330 420 300 480 300 H920 C980 300 1070 330 1070 400 V440 H930 C930 384 830 372 810 440 H590 C570 372 470 384 470 440 H330Z', grad(g, 300, 440, '#e8a08c', '#b0604e'), 2.4);
  for (let y = 320; y < 430; y += 18) ink(g, `M350 ${y} H1050`, null, 1, 'rgba(110,50,40,.35)');
  ink(g, 'M440 300 V196 H960 V300Z', grad(g, 196, 300, '#b8503e', '#7a2e28'), 2.4);
  for (let x = 462; x < 950; x += 58) { ink(g, `M${x} 290 V214 h40 V290Z`, '#ffe09a', 2); ink(g, `M${x + 20} 290 V214 M${x} 252 h40`, null, 2, '#6a2a24'); }
  const roof = grad(g, 90, 206, '#8a7a6a', '#5c4a44', '#3f3230');
  ink(g, 'M396 206 C450 190 480 150 520 132 H880 C920 150 950 190 1004 206 C960 200 440 200 396 206Z', roof, 2.4);
  ink(g, 'M560 136 C610 126 640 96 660 78 H740 C760 96 790 126 840 136Z', roof, 2.4);
  ink(g, 'M396 206 C380 196 372 180 360 176 M1004 206 C1020 196 1028 180 1040 176 M640 80 C630 66 640 58 650 60 M760 80 C770 66 760 58 750 60', null, 7, '#5c4a44');
  for (let x = 420; x < 990; x += 14) dot(g, x, 203, 7, 5, '#7a6a5c');
  for (const x of [470, 590, 700, 810, 930]) lantern(g, x, 248, 20, LAMPS[(x / 10) % 6 | 0]);
  for (const [x, y] of [[120, 300], [1280, 300]]) { leaves(g, x, y, 110, 70, 120, 18); blossom(g, x, y - 20, 100, 60, ['#e83a8a', '#f2589c', '#f78ab8'], 110, 14); }
});

prop('hoRiver', 1300, 260, (g, w, h) => {
  g.save();
  g.clip(new Path2D('M6 260 V130 C90 70 170 50 260 70 C420 96 860 98 1040 68 C1140 48 1220 80 1294 130 V260Z'));
  g.fillStyle = grad(g, 50, h, '#f2b878', '#8a6a9a', '#34487e');
  g.fillRect(0, 0, w, h);
  seed = 41;
  for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(255,${200 + rand() * 50},140,${0.2 + rand() * 0.5})`; g.fillRect(rand() * w, 84 + rand() * 170, 16 + rand() * 50, 2.4); }
  g.restore();
  for (const [x, y, s] of [[470, 150, 1], [860, 176, 1.1]]) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    ink(g, 'M-110 0 C-70 40 70 40 112 -4 C70 10 -70 14 -110 0Z', grad(g, 0, 36, '#a86a38', '#6a3c20'), 2.4);
    ink(g, 'M-46 6 V-34 H46 V6', null, 4, '#7a4a28');
    ink(g, 'M-60 -30 C-40 -56 40 -56 60 -30Z', '#c8904c', 2.4);
    lantern(g, 92, -26, 13, '#e8404a');
    dot(g, -82, -16, 11, 12, '#f2c8a8');
    ink(g, 'M-104 -20 L-82 -42 L-60 -20Z', '#e8cf90', 2);
    ink(g, 'M-92 -4 h22 v14 h-22Z', '#7a4a68', 2);
    g.restore();
  }
  for (let i = 0; i < 22; i++) {
    const x = 190 + rand() * 900, y = 120 + rand() * 110, c = LAMPS[i % 6];
    const l = g.createRadialGradient(x, y, 1, x, y, 26);
    l.addColorStop(0, 'rgba(255,240,170,.9)');
    l.addColorStop(1, 'rgba(255,200,90,0)');
    dot(g, x, y, 26, 18, l);
    ink(g, `M${x - 13} ${y} l5 -13 h16 l5 13Z`, c, 1.2);
    dot(g, x, y - 8, 3, 5, '#fff3b8');
  }
});

prop('hoFront', 1400, 400, (g) => {
  ink(g, 'M6 400 V160 C70 100 150 140 220 236 C330 316 430 332 560 340 H840 C980 332 1080 316 1180 236 C1250 140 1330 100 1394 160 V400Z', grad(g, 120, 400, '#6a5a44', '#3c4a34'), 0);
  for (let i = 0; i < 16; i++) leaves(g, 60 + i * 86, 340 + Math.sin(i) * 12 - (Math.abs(i - 7.5) > 5 ? 90 : 0), 80, 50, 56, 17);
  for (const cx of [120, 1280]) blossom(g, cx, 190, 130, 110, ['#e83a8a', '#f2589c', '#f78ab8', '#d82a7a'], 210, 15);
  for (let i = 0; i < 12; i++) { const left = i % 2; lantern(g, left ? 60 + rand() * 260 : 1080 + rand() * 260, 190 + rand() * 120, 24 + rand() * 9, LAMPS[i % 6]); }
  for (let i = 0; i < 26; i++) { const x = 240 + i * 37; hydrangea(g, x, 372 + Math.sin(i * 2) * 6, 17, ['#f2a42c', '#e8404a', '#f2c84a', '#d8589a'][i % 4]); }
  g.font = `900 112px ${SERIF}`;
  g.textAlign = 'center';
  g.lineWidth = 24;
  g.strokeStyle = '#fff6dc';
  g.strokeText('HỘI AN', 700, 352);
  g.lineWidth = 9;
  g.strokeStyle = '#6a1a1c';
  g.strokeText('HỘI AN', 700, 352);
  g.fillStyle = grad(g, 256, 356, '#ffd45e', '#f28a2c', '#d8402c');
  g.fillText('HỘI AN', 700, 352);
});

// ---------- Phông và nền ----------
function panel(g, card, { sky, text, motif, halo }) {
  g.fillStyle = grad(g, 0, 1000, ...sky);
  g.fillRect(44, 44, 1312, 912);
  motif?.();
  g.textAlign = 'center';
  g.lineJoin = 'round';
  if (halo) { g.strokeStyle = halo; g.lineWidth = 12; }
  let size = 74;
  do { g.font = `italic 700 ${size}px ${SERIF}`; size -= 2; } while (g.measureText(card.cover).width > 680 && size > 30);
  if (halo) g.strokeText(card.cover, 450, 180);
  g.fillStyle = text;
  g.fillText(card.cover, 450, 180);
}
const sparkle = (n, color, max = 900) => (g) => { seed = 301; for (let i = 0; i < n; i++) { const r = 1.5 + rand() * 4; dot(g, 60 + rand() * 1280, 60 + rand() * max, r, r, color); } };

BACKDROPS.carousel = (g, card) => panel(g, card, { sky: ['#fde2ea', '#fff4e4', '#dff2ee'], text: '#a8325a', motif: () => {
  for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? 'rgba(243,163,184,.2)' : 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(450, 980); const a = -Math.PI + (i / 16) * Math.PI; g.lineTo(450 + Math.cos(a) * 1100, 980 + Math.sin(a) * 1100); g.lineTo(450 + Math.cos(a + 0.2) * 1100, 980 + Math.sin(a + 0.2) * 1100); g.fill(); }
  for (let i = 0; i < 13; i++) { const x = 90 + i * 62, y = 250 + Math.sin(i * 0.9) * 22; g.fillStyle = ['#f3a3b8', '#9fd8cc', '#ffd28a'][i % 3]; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 50, y); g.lineTo(x + 25, y + 52); g.fill(); }
} });
FLOORS.carousel = (g) => { for (let i = 0; i < 24; i++) { g.fillStyle = i % 2 ? '#fdeef0' : '#f6d8dc'; g.beginPath(); g.moveTo(540, 500); g.arc(540, 500, 1200, (i / 24) * 6.2832, ((i + 1) / 24) * 6.2832); g.fill(); } g.strokeStyle = '#d4b26a'; g.lineWidth = 8; g.strokeRect(40, 40, 1320, 920); };

BACKDROPS.airBalloon = (g, card) => panel(g, card, { sky: ['#7cc0ee', '#bfe4f8', '#fdf3dc'], text: '#1f4a78', halo: 'rgba(255,255,255,.7)', motif: () => { for (const [x, y, s] of [[120, 330, 1.2], [560, 420, 1.5], [300, 640, 1.2], [700, 700, 1]]) for (const [dx, dy, r] of [[0, 0, 46], [54, -22, 56], [112, 0, 46], [56, 14, 50]]) dot(g, x + dx * s, y + dy * s, r * s, r * 0.62 * s, 'rgba(255,255,255,.9)'); } });
FLOORS.airBalloon = (g) => { g.fillStyle = grad(g, 0, 1000, '#cdeafa', '#e8f6e0', '#bfe0a0'); g.fillRect(0, 0, 1400, 1000); leaves(g, 200, 880, 170, 70, 150, 20); leaves(g, 1180, 860, 190, 80, 160, 20); blossom(g, 200, 870, 150, 60, ['#f48fa8', '#fff', '#ffd23c'], 60, 15); blossom(g, 1180, 850, 160, 70, ['#f48fa8', '#fff', '#b07ae0'], 70, 15); };

BACKDROPS.bouquet = (g, card) => panel(g, card, { sky: ['#fff3f0', '#fbdfe2', '#f6c8d0'], text: '#9a2040', motif: () => { seed = 311; for (let i = 0; i < 26; i++) blossom(g, 80 + rand() * 1240, 260 + rand() * 660, 16, 16, ['rgba(240,150,170,.5)'].map(() => ['#f7c6d2', '#fbe0e4', '#f3b0c0'][i % 3]), 3, 20); g.strokeStyle = '#d4b26a'; g.lineWidth = 3; g.beginPath(); g.ellipse(450, 560, 330, 350, 0, 0, 7); g.stroke(); } });
FLOORS.bouquet = (g) => { g.fillStyle = grad(g, 0, 1000, '#fce8e6', '#fff4ee'); g.fillRect(0, 0, 1400, 1000); seed = 313; for (let i = 0; i < 60; i++) dot(g, 60 + rand() * 1280, 80 + rand() * 860, 18, 11, ['#f3a0b4', '#e87a94', '#f9c6d0'][i % 3], rand() * 6); };

BACKDROPS.castle = (g, card) => panel(g, card, { sky: ['#c9b4ec', '#f3cfe2', '#ffeadb'], text: '#5a2a78', halo: 'rgba(255,255,255,.6)', motif: () => { sparkle(90, 'rgba(255,255,255,.85)', 560)(g); for (const [r, c] of [[440, 'rgba(242,130,130,.4)'], [410, 'rgba(255,200,120,.4)'], [380, 'rgba(160,220,160,.4)'], [350, 'rgba(130,180,240,.4)'], [320, 'rgba(190,150,230,.4)']]) { g.strokeStyle = c; g.lineWidth = 30; g.beginPath(); g.arc(440, 900, r, Math.PI, 0); g.stroke(); } } });
FLOORS.castle = (g) => { g.fillStyle = grad(g, 0, 1000, '#e8dcf4', '#f6ecec', '#e4f0dc'); g.fillRect(0, 0, 1400, 1000); for (const [x, y] of [[140, 800], [1230, 780], [1200, 250], [160, 300]]) { leaves(g, x, y, 110, 60, 90, 18); blossom(g, x, y, 100, 52, ['#f7a8bc', '#fff', '#c9a0dc'], 50, 15); } };

BACKDROPS.trainTree = (g, card) => panel(g, card, { sky: ['#16294e', '#2f5280', '#8fb4cc'], text: '#fff3cc', motif: () => { sparkle(240, 'rgba(255,255,255,.9)')(g); for (let i = 0; i < 14; i++) { const x = 70 + i * 100, h = 120 + (i * 53) % 130; ink(g, `M${x - 60} 960 L${x} ${960 - h} L${x + 60} 960Z`, '#1c4a44', 0); ink(g, `M${x - 22} ${960 - h * 0.62} L${x} ${960 - h} L${x + 22} ${960 - h * 0.62}Z`, '#e8f2fa', 0); } } });
FLOORS.trainTree = (g) => { g.fillStyle = grad(g, 0, 1000, '#dceaf6', '#f8fcff', '#e4eef8'); g.fillRect(0, 0, 1400, 1000); seed = 321; for (let i = 0; i < 200; i++) dot(g, rand() * 1400, rand() * 1000, 2 + rand() * 5, 2 + rand() * 4, i % 2 ? '#fff' : 'rgba(150,185,220,.35)'); };

BACKDROPS.midAutumn = (g, card) => panel(g, card, { sky: ['#14204e', '#2c3f86', '#5a5aa0'], text: '#ffe6a0', motif: () => sparkle(220, 'rgba(255,240,190,.9)')(g) });
FLOORS.midAutumn = (g) => { g.fillStyle = grad(g, 0, 1000, '#2c4a8a', '#3f6aa8', '#34548f'); g.fillRect(0, 0, 1400, 1000); seed = 331; for (let i = 0; i < 70; i++) { g.strokeStyle = `rgba(200,220,255,${0.12 + rand() * 0.25})`; g.lineWidth = 3; g.beginPath(); const x = rand() * 1400, y = rand() * 1000; g.arc(x, y, 14 + rand() * 40, Math.PI, 0); g.stroke(); } for (const [x, y] of [[200, 760], [1150, 820], [1220, 300], [640, 900]]) dot(g, x, y, 110, 62, '#3f8a6a'); };

BACKDROPS.hoian = (g, card) => panel(g, card, { sky: ['#fbe6c0', '#f6d2a0', '#f2bf90'], text: '#8a2a20', motif: () => { seed = 341; for (let i = 0; i < 60; i++) { const r = 16 + rand() * 56; dot(g, 60 + rand() * 1280, 60 + rand() * 880, r, r, `rgba(${i % 2 ? '255,255,240' : '232,120,60'},.16)`); } lantern(g, 120, 130, 34, '#e8404a'); lantern(g, 790, 130, 34, '#f2a42c'); } });
FLOORS.hoian = (g) => { g.fillStyle = grad(g, 0, 1000, '#f4dcb4', '#f8e8cc'); g.fillRect(0, 0, 1400, 1000); seed = 343; for (let i = 0; i < 80; i++) { const r = 14 + rand() * 50; dot(g, rand() * 1400, rand() * 1000, r, r, `rgba(${i % 2 ? '255,255,255' : '230,140,70'},.2)`); } for (const [x, y] of [[130, 890], [1270, 880]]) { leaves(g, x, y, 120, 60, 80, 18); blossom(g, x, y, 100, 50, ['#e83a8a', '#f78ab8'], 50, 14); } };
