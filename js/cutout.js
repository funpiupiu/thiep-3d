// Xử lý ảnh: tách chủ thể (AI trên server, AI trong trình duyệt hoặc theo màu), chia phần, dựng lại nền.
import { canvas } from './art.js';

const SIDE = 1024;

// Mặt nạ từ mảng độ đục w*h.
function maskFromAlpha(alpha, w, h) {
  const [c, g] = canvas(w, h);
  const img = g.createImageData(w, h);
  for (let i = 0; i < alpha.length; i++) {
    img.data.fill(255, i * 4, i * 4 + 3);
    img.data[i * 4 + 3] = alpha[i];
  }
  g.putImageData(img, 0, 0);
  return c;
}

// Mô hình chạy trên server local: gửi ảnh thu về 1024×1024, nhận mặt nạ.
async function serverMask(source) {
  const [c, g] = canvas(SIDE, SIDE);
  g.fillStyle = '#fff';
  g.fillRect(0, 0, SIDE, SIDE);
  g.imageSmoothingQuality = 'high';
  g.drawImage(source, 0, 0, SIDE, SIDE);
  const px = g.getImageData(0, 0, SIDE, SIDE).data;
  const rgb = new Uint8Array(SIDE * SIDE * 3);
  for (let i = 0; i < SIDE * SIDE; i++) for (let k = 0; k < 3; k++) rgb[i * 3 + k] = px[i * 4 + k];
  const res = await fetch('/api/matte', { method: 'POST', headers: { 'Content-Type': 'application/octet-stream' }, body: rgb });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || `Lỗi ${res.status}`);
  const small = maskFromAlpha(new Uint8Array(await res.arrayBuffer()), SIDE, SIDE);
  const [mask, mg] = canvas(source.width, source.height);
  mg.imageSmoothingQuality = 'high';
  mg.drawImage(small, 0, 0, mask.width, mask.height);
  return mask;
}

// Không AI: tách theo màu trong khung [x0, y0, x1, y1].
export async function colourMask(source, rect, seeds = null) {
  const { width: w, height: h } = source;
  const rgba = source.getContext('2d').getImageData(0, 0, w, h).data;
  const { mask } = await work(new Worker(new URL('./grabcut.js', import.meta.url), { type: 'module' }), { rgba, w, h, rect, seeds }, [rgba.buffer]);
  return maskFromAlpha(mask, w, h);
}

function work(worker, job, transfer) {
  return new Promise((resolve, reject) => {
    worker.onmessage = ({ data }) => {
      worker.terminate();
      if (data.error) reject(new Error(data.error));
      else resolve(data);
    };
    worker.onerror = (e) => { worker.terminate(); reject(new Error(e.message || 'Không chạy được công cụ xử lý ảnh')); };
    worker.postMessage(job, transfer);
  });
}

// Vẽ nét cọ dày lên một tấm phủ.
function strokeOn(g, points, width) {
  g.lineCap = g.lineJoin = 'round';
  g.strokeStyle = '#fff';
  g.lineWidth = width;
  g.beginPath();
  points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  if (points.length === 1) g.lineTo(points[0][0] + 0.01, points[0][1]);
  g.stroke();
}

function around(points, pad, w, h) {
  const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
  const x0 = Math.max(0, Math.floor(Math.min(...xs) - pad)), y0 = Math.max(0, Math.floor(Math.min(...ys) - pad));
  return [x0, y0, Math.min(w, Math.ceil(Math.max(...xs) + pad)) - x0, Math.min(h, Math.ceil(Math.max(...ys) + pad)) - y0];
}

function cut(src, [x, y, w, h], scale = 1) {
  const [c, g] = canvas(Math.max(1, Math.round(w * scale)), Math.max(1, Math.round(h * scale)));
  g.imageSmoothingQuality = 'high';
  g.drawImage(src, x, y, w, h, 0, 0, c.width, c.height);
  return c;
}

// Tô đại khái, máy tự bám mép: lõi nét chắc chắn lấy, quanh nét để máy quyết, xa hơn là nền.
// Cộng vật tìm được vào mask, hoặc bớt khỏi mask khi remove.
export async function smartAdd(source, mask, points, width, remove = false) {
  const box = around(points, width * 1.5 + 8, source.width, source.height);
  if (box[2] < 8 || box[3] < 8) return;
  const [x, y, w, h] = box;
  const layer = (k) => {
    const [c, g] = canvas(w, h);
    g.translate(-x, -y);
    strokeOn(g, points, Math.max(2, width * k));
    return pixels(c);
  };
  const core = layer(0.45), band = layer(1.35);
  const seeds = new Uint8Array(w * h);
  for (let i = 0; i < seeds.length; i++) seeds[i] = core[i * 4 + 3] > 128 ? 1 : band[i * 4 + 3] > 128 ? 0 : 2;
  const found = await colourMask(cut(source, box), null, seeds);
  const g = mask.getContext('2d');
  g.globalCompositeOperation = remove ? 'destination-out' : 'source-over';
  g.drawImage(found, x, y);
  g.globalCompositeOperation = 'source-over';
}

const FILL_SIDE = 420;

// Vẽ bù vùng vừa tô bằng chính vải/da của chủ thể ở gần. Sửa source và mask tại chỗ.
export async function fillMissing(source, mask, points, width) {
  const size = around(points, width / 2, source.width, source.height);
  const pad = Math.max(width, size[2] * 0.6, size[3] * 0.6, 60);
  const box = around(points, pad, source.width, source.height);
  const [x, y, bw, bh] = box;
  const scale = Math.min(1, FILL_SIDE / Math.max(bw, bh));
  const [brush, bg] = canvas(source.width, source.height);
  strokeOn(bg, points, width);
  const px = pixels(cut(source, box, scale)), mk = pixels(cut(mask, box, scale)), hole = pixels(cut(brush, box, scale));
  const w = Math.max(1, Math.round(bw * scale)), h = Math.max(1, Math.round(bh * scale));
  const rgb = new Uint8Array(w * h * 3), kind = new Uint8Array(w * h);
  let known = 0;
  for (let i = 0; i < w * h; i++) {
    for (let k = 0; k < 3; k++) rgb[i * 3 + k] = px[i * 4 + k];
    // viền nửa trong suốt còn lẫn màu nền: không lấy làm mẫu, vẽ lại luôn
    kind[i] = mk[i * 4 + 3] > 235 ? 1 : hole[i * 4 + 3] > 20 ? 2 : 0;
    if (kind[i] === 1) known++;
  }
  if (known < 40) throw new Error('Hãy tô nét chạm vào chủ thể để máy biết lấy chất liệu ở đâu');
  const { out } = await work(new Worker(new URL('./inpaint.js', import.meta.url), { type: 'module' }), { rgb, kind, w, h }, [rgb.buffer, kind.buffer]);
  const [patch, pg] = canvas(w, h);
  const img = pg.createImageData(w, h);
  for (let i = 0; i < w * h; i++) {
    for (let k = 0; k < 3; k++) img.data[i * 4 + k] = out[i * 3 + k];
    img.data[i * 4 + 3] = 255;
  }
  pg.putImageData(img, 0, 0);
  // chỉ thay chỗ vừa tô, chỗ chủ thể vốn có giữ nguyên
  const [add, ag] = canvas(source.width, source.height);
  ag.imageSmoothingQuality = 'high';
  ag.drawImage(patch, x, y, bw, bh);
  ag.globalCompositeOperation = 'destination-in';
  ag.drawImage(brush, 0, 0);
  ag.globalCompositeOperation = 'destination-out';
  ag.drawImage(mask, 0, 0);
  source.getContext('2d').drawImage(add, 0, 0);
  mask.getContext('2d').drawImage(brush, 0, 0);
}

const MAX_SIDE = 1400;

async function toCanvas(blob) {
  const bmp = await createImageBitmap(blob);
  const s = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
  const [c, g] = canvas(Math.round(bmp.width * s), Math.round(bmp.height * s));
  g.drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close();
  return c;
}

export function clone(src) {
  const [c, g] = canvas(src.width, src.height);
  g.drawImage(src, 0, 0);
  return c;
}

const pixels = (c) => c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, c.width, c.height).data;

// Ảnh PNG đã tách sẵn thì không cần chạy AI.
function hasTransparency(c) {
  const data = pixels(c);
  let clear = 0;
  for (let i = 3; i < data.length; i += 4) if (data[i] < 20) clear++;
  return clear > (data.length / 4) * 0.05;
}

// Mặt nạ: điểm trắng, độ đục = mức độ thuộc về chủ thể.
function maskFrom(src) {
  const c = clone(src);
  const g = c.getContext('2d');
  g.globalCompositeOperation = 'source-in';
  g.fillStyle = '#fff';
  g.fillRect(0, 0, c.width, c.height);
  return c;
}

export async function segment(file, { engine, onProgress }) {
  const source = await toCanvas(file);
  if (hasTransparency(source)) return { source, mask: maskFrom(source) };
  if (engine === 'fast') {
    const { matte } = await import('./matting.js');
    onProgress(5, 'Đang tải thư viện AI...');
    return { source, mask: await matte(source, onProgress) };
  }
  if (engine === 'server') {
    onProgress(30, 'AI trên máy đang tách, khoảng 10–20 giây...');
    return { source, mask: await serverMask(source) };
  }
  if (engine === 'colour') {
    onProgress(40, 'Đang tách theo màu...');
    const mx = source.width * 0.04, my = source.height * 0.04;
    return { source, mask: await colourMask(source, [mx, my, source.width - mx, source.height]) };
  }
  return { source, mask: canvas(source.width, source.height)[0] };
}

function tracePolygon(g, points) {
  g.beginPath();
  points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
}

// Gán nhãn các vùng liền nhau trên mặt nạ alpha.
function components(c) {
  const { width: w, height: h } = c;
  const data = pixels(c);
  const labels = new Int32Array(w * h);
  const found = [];
  const stack = [];
  for (let start = 0; start < w * h; start++) {
    if (labels[start] || data[start * 4 + 3] < 128) continue;
    const comp = { label: found.length + 1, area: 0, x0: w, y0: h, x1: 0, y1: 0 };
    labels[start] = comp.label;
    stack.push(start);
    while (stack.length) {
      const p = stack.pop();
      const x = p % w, y = (p / w) | 0;
      comp.area++;
      comp.x0 = Math.min(comp.x0, x); comp.x1 = Math.max(comp.x1, x);
      comp.y0 = Math.min(comp.y0, y); comp.y1 = Math.max(comp.y1, y);
      for (const q of [x + 1 < w ? p + 1 : -1, x > 0 ? p - 1 : -1, y + 1 < h ? p + w : -1, y > 0 ? p - w : -1]) {
        if (q >= 0 && !labels[q] && data[q * 4 + 3] >= 128) {
          labels[q] = comp.label;
          stack.push(q);
        }
      }
    }
    found.push(comp);
  }
  return { labels, found };
}

function extract(c, labels, comp) {
  const pad = 3;
  const x = Math.max(0, comp.x0 - pad), y = Math.max(0, comp.y0 - pad);
  const w = Math.min(c.width, comp.x1 + pad + 1) - x;
  const h = Math.min(c.height, comp.y1 + pad + 1) - y;
  const img = c.getContext('2d').getImageData(x, y, w, h);
  for (let row = 0; row < h; row++) {
    for (let col = 0; col < w; col++) {
      const label = labels[(y + row) * c.width + x + col];
      if (label && label !== comp.label) img.data[(row * w + col) * 4 + 3] = 0;
    }
  }
  const [out, g] = canvas(w, h);
  g.putImageData(img, 0, 0);
  return out;
}

// Bàn, ghế che ngang làm cẳng chân, giày rời khỏi thân: ghép mảnh nhỏ vào người ở ngay phía trên.
function attachPieces(found, big, labels, total) {
  const owner = new Map();
  for (const c of found) {
    if (big.includes(c) || c.area < Math.max(30, total * 0.0002)) continue;
    let best = null, score = Infinity;
    for (const b of big) {
      const H = b.y1 - b.y0, W = b.x1 - b.x0;
      const side = Math.max(0, b.x0 - c.x1, c.x0 - b.x1), gap = Math.max(0, c.y0 - b.y1);
      const under = (c.y0 + c.y1) / 2 > b.y0 + H * 0.5;
      if (!under || gap > H * 0.35 || side > W * 0.08) continue;
      const s = gap + side + c.area / total;
      if (s < score) { score = s; best = b; }
    }
    if (best) owner.set(c.label, [best, c]);
  }
  if (!owner.size) return;
  for (let i = 0; i < labels.length; i++) { const o = labels[i] && owner.get(labels[i]); if (o) labels[i] = o[0].label; }
  for (const [b, c] of owner.values()) {
    b.area += c.area;
    b.x0 = Math.min(b.x0, c.x0); b.x1 = Math.max(b.x1, c.x1);
    b.y0 = Math.min(b.y0, c.y0); b.y1 = Math.max(b.y1, c.y1);
  }
}

// Các đoạn cột [từ, đến] mà đáy hình lơ lửng: thường là chân bị cắt cụt.
function cutRuns(src, lift, minWidth) {
  const { width: w, height: h } = src;
  const data = pixels(src);
  const bottom = new Int32Array(w).fill(-1);
  for (let x = 0; x < w; x++) for (let y = h - 1; y >= 0; y--) if (data[(y * w + x) * 4 + 3] > 128) { bottom[x] = y; break; }
  const runs = [];
  let from = -1;
  for (let x = 0; x <= w; x++) {
    // cao quá nửa người là tay, vai chìa ra, không phải chân cụt
    const cutOff = x < w && bottom[x] >= 0 && h - 1 - bottom[x] > h * lift && h - 1 - bottom[x] < h * 0.46;
    if (cutOff && from < 0) from = x;
    if (!cutOff && from >= 0) { if (x - from > w * minWidth) runs.push([from, x]); from = -1; }
  }
  return { runs, bottom };
}

export const looksCut = (src) => cutRuns(src, 0.16, 0.12).runs.length > 0;

// Bụi hoa mọc che những đoạn chân bị cắt cụt ở đáy phần ảnh; không có thì viền hoa thấp dọc đáy. Trả về ảnh mới.
export function flowerBase(src) {
  const { width: w, height: h } = src;
  const { runs, bottom } = cutRuns(src, 0.07, 0.05);
  const out = clone(src);
  const g = out.getContext('2d');
  let s = 11;
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const leaf = Math.max(7, h * 0.028);
  const spots = [];
  if (!runs.length) for (let x = 0; x < w; x += leaf * 0.45) spots.push([x, h - rnd() * h * 0.1]);
  for (const [a, b] of runs) {
    const mid = (a + b) / 2, half = (b - a) / 2 + leaf;
    let top = 0;
    for (let x = a; x < b; x++) top = Math.max(top, h - bottom[x]);
    const need = Math.min(top + h * 0.04, h * 0.42);
    const n = Math.round((half * 2 * need) / (leaf * leaf) * 3.2);
    for (let i = 0; i < n; i++) {
      const u = rnd() * 2 - 1, dome = 0.35 + 0.65 * Math.cos((u * Math.PI) / 2);
      spots.push([mid + u * half, h - leaf * 0.3 - rnd() * need * dome]);
    }
  }
  spots.sort((p, q) => p[1] - q[1]);
  const greens = ['#3f7d3a', '#55963f', '#6cab4b', '#2f6a35', '#83bb58'];
  for (const [x, y] of spots) {
    g.save();
    g.translate(x, y);
    g.rotate((rnd() - 0.5) * 2.4);
    g.fillStyle = greens[(rnd() * greens.length) | 0];
    g.beginPath();
    g.ellipse(0, 0, leaf * 0.5, leaf, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }
  const petals = ['#ff8fab', '#ffd166', '#ffffff', '#f4737f', '#ffb37a'];
  for (let i = 0; i < spots.length; i += 9) {
    const [x, y] = spots[i], r = leaf * (0.42 + rnd() * 0.2);
    g.fillStyle = petals[(rnd() * petals.length) | 0];
    for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2; g.beginPath(); g.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.72, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = '#f2a93b';
    g.beginPath(); g.arc(x, y, r * 0.5, 0, Math.PI * 2); g.fill();
  }
  return out;
}

// Các phần tách được: khối chủ thể liền nhau + vùng người dùng tự khoanh.
export function findParts(source, mask, lassos) {
  const subject = clone(source);
  const g = subject.getContext('2d', { willReadFrequently: true });
  g.globalCompositeOperation = 'destination-in';
  g.drawImage(mask, 0, 0);
  g.globalCompositeOperation = 'destination-out';
  for (const points of lassos) { tracePolygon(g, points); g.fill(); }

  const { labels, found } = components(subject);
  const total = found.reduce((sum, c) => sum + c.area, 0);
  const minArea = Math.max(total * 0.025, source.width * source.height * 0.003);
  const big = found.filter((c) => c.area >= minArea).sort((a, b) => b.area - a.area).slice(0, 10);
  attachPieces(found, big, labels, source.width * source.height);
  const people = big
    .sort((a, b) => a.x0 - b.x0)
    .map((c) => ({ kind: 'person', image: extract(subject, labels, c), x0: c.x0, y0: c.y0, x1: c.x1, y1: c.y1 }));

  const objects = lassos.map((points) => {
    const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
    const x0 = Math.max(0, Math.floor(Math.min(...xs))), y0 = Math.max(0, Math.floor(Math.min(...ys)));
    const x1 = Math.min(source.width, Math.ceil(Math.max(...xs))), y1 = Math.min(source.height, Math.ceil(Math.max(...ys)));
    const [image, og] = canvas(Math.max(1, x1 - x0), Math.max(1, y1 - y0));
    og.translate(-x0, -y0);
    tracePolygon(og, points);
    og.clip();
    og.drawImage(source, 0, 0);
    return { kind: 'object', image, x0, y0, x1, y1 };
  });
  return [...people, ...objects];
}

// Xoá chủ thể rồi lấp chỗ trống bằng màu xung quanh (tô lan qua nhiều độ phân giải).
export function cleanBackground(source, mask, lassos) {
  const { width: w, height: h } = source;
  const [hole, hg] = canvas(w, h);
  const grow = Math.max(4, Math.round(Math.max(w, h) * 0.012));
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    hg.drawImage(mask, Math.cos(a) * grow, Math.sin(a) * grow);
  }
  hg.drawImage(mask, 0, 0);
  hg.fillStyle = '#fff';
  for (const points of lassos) { tracePolygon(hg, points); hg.fill(); }

  const known = clone(source);
  const kg = known.getContext('2d');
  kg.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 4; i++) kg.drawImage(hole, 0, 0);

  const levels = [known];
  while (levels.at(-1).width > 1 || levels.at(-1).height > 1) {
    const prev = levels.at(-1);
    const [c, g] = canvas(Math.ceil(prev.width / 2), Math.ceil(prev.height / 2));
    g.drawImage(prev, 0, 0, c.width, c.height);
    for (let i = 0; i < 3; i++) g.drawImage(c, 0, 0);
    levels.push(c);
  }
  let filled = levels.pop();
  while (levels.length) {
    const level = levels.pop();
    const [c, g] = canvas(level.width, level.height);
    g.drawImage(filled, 0, 0, c.width, c.height);
    g.drawImage(level, 0, 0);
    filled = c;
  }
  return filled;
}

// Viền trắng kiểu sticker để nhân vật nổi khỏi phông.
export function outline(src) {
  const r = Math.max(3, Math.round(src.height * 0.012));
  const white = maskFrom(src);
  const [out, g] = canvas(src.width + r * 2, src.height + r * 2);
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    g.drawImage(white, r + Math.cos(a) * r, r + Math.sin(a) * r);
  }
  g.drawImage(src, r, r);
  return out;
}

const round = (v) => Math.round(v * 10) / 10;

// Xếp trái → phải như trong ảnh; phần có chân thấp hơn (gần máy ảnh) đứng phía trước.
export function layersFromParts(parts, sticker) {
  if (!parts.length) return [];
  const ordered = [...parts].sort((a, b) => a.x0 - b.x0);
  const maxHeight = Math.max(...ordered.map((p) => p.y1 - p.y0));
  const low = Math.min(...ordered.map((p) => p.y1));
  const span = Math.max(...ordered.map((p) => p.y1)) - low || 1;
  return ordered.map((p, i) => {
    const spread = ordered.length > 1 ? (i / (ordered.length - 1) - 0.5) * Math.min(7, ordered.length * 1.8) : 1.7;
    return {
      kind: p.kind,
      src: (sticker ? outline(p.image) : p.image).toDataURL('image/png'),
      x: round(Math.max(-4.5, Math.min(4.5, spread + 0.5))),
      z: round(5.3 + ((p.y1 - low) / span) * 0.7 + (i % 2) * 0.3),
      h: round(Math.max(1, ((p.y1 - p.y0) / maxHeight) * 3.8)),
    };
  });
}

export function frameLayer(source) {
  const s = Math.min(1, 800 / Math.max(source.width, source.height));
  const [c, g] = canvas(Math.round(source.width * s), Math.round(source.height * s));
  g.drawImage(source, 0, 0, c.width, c.height);
  return { kind: 'frame', src: c.toDataURL('image/jpeg', 0.9), x: 3.6, z: 4.4, h: 2.2 };
}
