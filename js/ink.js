// Chữ ký vẽ tay: lưu dạng nét (không phải ảnh) nên rất nhỏ, đi được cả trong liên kết.
// Mỗi điểm 4 ký tự hex: x 0..255, y 0..99; các nét cách nhau bằng dấu chấm.
export const INK_W = 256;
export const INK_H = 100;
export const INK_MAX = 1200;

export const validInk = (s) => typeof s === 'string' && s.length <= INK_MAX && /^(?:[0-9a-f]{4})+(?:\.(?:[0-9a-f]{4})+)*$/.test(s);

export function parseInk(s) {
  if (!validInk(s)) return [];
  return s.split('.').map((line) => line.match(/.{4}/g).map((p) => [parseInt(p.slice(0, 2), 16), Math.min(INK_H - 1, parseInt(p.slice(2), 16))]));
}

// Bỏ điểm thừa trên đoạn gần thẳng (Ramer–Douglas–Peucker).
function simplify(points, tolerance) {
  if (points.length < 3) return points;
  const [a, b] = [points[0], points.at(-1)];
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  let far = 0, at = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const p = points[i];
    const d = len ? Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / len : Math.hypot(p[0] - a[0], p[1] - a[1]);
    if (d > far) { far = d; at = i; }
  }
  if (far <= tolerance) return [a, b];
  return [...simplify(points.slice(0, at + 1), tolerance).slice(0, -1), ...simplify(points.slice(at), tolerance)];
}

// Nét theo toạ độ 256×100; tự giản lược dần tới khi đủ gọn.
export function encodeInk(strokes, max = INK_MAX) {
  const hex = (v, max) => Math.max(0, Math.min(max, Math.round(v))).toString(16).padStart(2, '0');
  for (let tolerance = 0.5; tolerance < 12; tolerance *= 1.4) {
    const s = strokes.filter((l) => l.length).map((l) => simplify(l, tolerance).map(([x, y]) => hex(x, INK_W - 1) + hex(y, INK_H - 1)).join('')).join('.');
    if (s.length <= max) return s;
  }
  return '';
}

// Đường cong mềm qua các điểm.
function trace(line, move, curve) {
  move(...line[0]);
  if (line.length === 1) { curve(line[0][0] + 0.1, line[0][1], line[0][0] + 0.6, line[0][1]); return; }
  for (let i = 1; i < line.length - 1; i++) curve(...line[i], (line[i][0] + line[i + 1][0]) / 2, (line[i][1] + line[i + 1][1]) / 2);
  curve(...line.at(-1), ...line.at(-1));
}

function bounds(lines) {
  const xs = lines.flat().map((p) => p[0]), ys = lines.flat().map((p) => p[1]);
  const x = Math.min(...xs) - 4, y = Math.min(...ys) - 4;
  return { x, y, w: Math.max(...xs) + 4 - x, h: Math.max(...ys) + 4 - y };
}

// Vẽ gọn vào khung (giữa khung); part 0..1 để hiện dần như đang ký.
export function drawInk(g, s, x, y, w, h, colour, part = 1) {
  const lines = parseInk(s);
  if (!lines.length) return;
  const b = bounds(lines);
  const k = Math.min(w / b.w, h / b.h);
  const total = lines.reduce((n, l) => n + l.length, 0);
  let left = Math.ceil(total * part);
  g.save();
  g.translate(x + (w - b.w * k) / 2 - b.x * k, y + (h - b.h * k) / 2 - b.y * k);
  g.scale(k, k);
  g.strokeStyle = colour;
  g.lineWidth = 2.4;
  g.lineCap = g.lineJoin = 'round';
  for (const line of lines) {
    if (left <= 0) break;
    const some = line.slice(0, left);
    left -= line.length;
    g.beginPath();
    trace(some, (a, c) => g.moveTo(a, c), (...v) => g.quadraticCurveTo(...v));
    g.stroke();
  }
  g.restore();
}

export function inkPaths(s) {
  return parseInk(s).map((line) => {
    let d = '';
    trace(line, (x, y) => { d += `M${x} ${y}`; }, (...v) => { d += `Q${v.map((n) => Math.round(n * 10) / 10).join(' ')}`; });
    return d;
  });
}

export function inkBox(s) {
  const b = bounds(parseInk(s));
  return `${b.x} ${b.y} ${b.w} ${b.h}`;
}

// Phần tử SVG tự viết ra từng nét khi hiện.
export function inkElement(s, label) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', inkBox(s));
  svg.setAttribute('class', 'hand');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', label);
  let wait = 1.5;
  for (const d of inkPaths(s)) {
    const p = document.createElementNS(NS, 'path');
    const time = Math.min(1.1, 0.25 + d.length / 500);
    p.setAttribute('d', d);
    p.setAttribute('pathLength', '1');
    p.style.animationDelay = `${wait}s`;
    p.style.animationDuration = `${time}s`;
    wait += time * 0.9;
    svg.append(p);
  }
  return svg;
}

// Bảng ký: trả { clear, undo, value }.
export function inkPad(canvas, onChange = () => {}) {
  const g = canvas.getContext('2d');
  let strokes = [];
  let now = null;
  const paint = () => {
    g.clearRect(0, 0, canvas.width, canvas.height);
    g.save();
    g.scale(canvas.width / INK_W, canvas.height / INK_H);
    g.strokeStyle = '#5a1f2c';
    g.lineWidth = 2.4;
    g.lineCap = g.lineJoin = 'round';
    for (const l of strokes) { g.beginPath(); trace(l, (a, c) => g.moveTo(a, c), (...v) => g.quadraticCurveTo(...v)); g.stroke(); }
    g.restore();
  };
  const at = (e) => { const r = canvas.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * INK_W, ((e.clientY - r.top) / r.height) * INK_H]; };
  canvas.addEventListener('pointerdown', (e) => {
    if (e.button || now) return;
    try { canvas.setPointerCapture(e.pointerId); } catch { /* chuột giả lập */ }
    now = [at(e)];
    strokes.push(now);
    paint();
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!now) return;
    const p = at(e), last = now.at(-1);
    if (Math.hypot(p[0] - last[0], p[1] - last[1]) < 1) return;
    now.push(p);
    paint();
  });
  const end = () => { if (now) { now = null; onChange(); } };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);
  return {
    set(s) { strokes = parseInk(s); paint(); onChange(); },
    clear() { strokes = []; paint(); onChange(); },
    undo() { strokes.pop(); paint(); onChange(); },
    get empty() { return !strokes.length; },
    value: (max) => encodeInk(strokes, max),
  };
}
