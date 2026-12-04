// Vẽ bù phần bị che, tự viết, không dùng AI: tìm mảng vải/da giống nhất trên chính chủ thể rồi ghép vào chỗ trống.
// Theo ý tưởng PatchMatch (Barnes và cộng sự, 2009), làm từ thô tới mịn.

// Bộ ngẫu nhiên có hạt giống để cùng một nét luôn cho cùng kết quả.
function random(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Thu nhỏ một nửa; mỗi loại điểm chỉ lấy trung bình trong loại đó.
function halve({ rgb, kind, w, h }) {
  const W = Math.max(1, w >> 1), H = Math.max(1, h >> 1);
  const out = { rgb: new Float32Array(W * H * 3), kind: new Uint8Array(W * H), w: W, h: H };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const count = [0, 0, 0], sum = [0, 0, 0];
    for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++) {
      const i = Math.min(h - 1, y * 2 + dy) * w + Math.min(w - 1, x * 2 + dx);
      count[kind[i]]++;
      if (kind[i] === 1) for (let k = 0; k < 3; k++) sum[k] += rgb[i * 3 + k];
    }
    const i = y * W + x;
    out.kind[i] = count[2] >= 2 ? 2 : count[1] >= 2 ? 1 : count[2] ? 2 : count[1] ? 1 : 0;
    if (count[1]) for (let k = 0; k < 3; k++) out.rgb[i * 3 + k] = sum[k] / count[1];
  }
  return out;
}

// Lan màu từ chủ thể vào chỗ trống, từng lớp một.
function spread({ rgb, kind, w, h }) {
  const known = kind.map((v) => (v === 1 ? 1 : 0));
  let left = [];
  kind.forEach((v, i) => { if (v === 2) left.push(i); });
  while (left.length) {
    const done = [], rest = [];
    for (const i of left) {
      const x = i % w, y = (i / w) | 0, sum = [0, 0, 0];
      let n = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if (x + dx < 0 || x + dx >= w || y + dy < 0 || y + dy >= h) continue;
        const j = (y + dy) * w + x + dx;
        if (!known[j]) continue;
        n++;
        for (let k = 0; k < 3; k++) sum[k] += rgb[j * 3 + k];
      }
      if (n) done.push([i, sum.map((v) => v / n)]); else rest.push(i);
    }
    if (!done.length) return rest; // mảng không chạm chủ thể
    for (const [i, c] of done) { known[i] = 1; for (let k = 0; k < 3; k++) rgb[i * 3 + k] = c[k]; }
    left = rest;
  }
  return left;
}

function match(level, offsets, R, rand, passes) {
  const { rgb, kind, w, h } = level;
  const usable = new Uint8Array(w * h);
  const sources = [];
  for (let y = R; y < h - R; y++) for (let x = R; x < w - R; x++) {
    let ok = true;
    for (let dy = -R; dy <= R && ok; dy++) for (let dx = -R; dx <= R; dx++) if (kind[(y + dy) * w + x + dx] !== 1) { ok = false; break; }
    if (ok) { usable[y * w + x] = 1; sources.push(y * w + x); }
  }
  if (sources.length < 12) return null;
  const holes = [];
  kind.forEach((v, i) => { if (v === 2) holes.push(i); });
  const near = new Int32Array(w * h).fill(-1);
  const cost = new Float64Array(w * h).fill(Infinity);

  // Chỗ trống càng sâu càng ít tin; điểm ngoài chủ thể bỏ qua.
  const distance = (p, q, limit) => {
    const px = p % w, py = (p / w) | 0;
    let sum = 0, weight = 0;
    for (let dy = -R; dy <= R; dy++) {
      for (let dx = -R; dx <= R; dx++) {
        if (px + dx < 0 || px + dx >= w || py + dy < 0 || py + dy >= h) continue;
        const a = p + dy * w + dx;
        if (!kind[a]) continue;
        const b = q + dy * w + dx, m = kind[a] === 1 ? 3 : 1;
        weight += m;
        sum += m * ((rgb[a * 3] - rgb[b * 3]) ** 2 + (rgb[a * 3 + 1] - rgb[b * 3 + 1]) ** 2 + (rgb[a * 3 + 2] - rgb[b * 3 + 2]) ** 2);
      }
    }
    // ưu tiên nguồn cùng cột ở gần: vải quần, tay áo chạy dọc
    const far = Math.abs(px - (q % w)) / w;
    const d = sum / Math.max(1, weight) + far * 260;
    return d < limit ? d : limit;
  };
  const attempt = (p, q) => {
    if (q < 0 || q >= w * h || !usable[q]) return;
    const d = distance(p, q, cost[p]);
    if (d < cost[p]) { cost[p] = d; near[p] = q; }
  };

  for (let pass = 0; pass < passes; pass++) {
    for (const p of holes) {
      cost[p] = Infinity;
      const old = near[p] >= 0 ? near[p] : offsets?.(p) ?? -1;
      near[p] = sources[(rand() * sources.length) | 0];
      cost[p] = distance(p, near[p], Infinity);
      attempt(p, old);
    }
    for (let sweep = 0; sweep < 4; sweep++) {
      const list = sweep % 2 ? [...holes].reverse() : holes;
      const step = sweep % 2 ? 1 : -1;
      for (const p of list) {
        for (const d of [step, step * w]) {
          const n = p + d;
          if (n >= 0 && n < w * h && near[n] >= 0) attempt(p, near[n] - d);
        }
        for (let r = Math.max(w, h); r >= 1; r = r >> 1) {
          const bx = near[p] % w, by = (near[p] / w) | 0;
          const x = bx + Math.round((rand() * 2 - 1) * r), y = by + Math.round((rand() * 2 - 1) * r);
          if (x >= R && x < w - R && y >= R && y < h - R) attempt(p, y * w + x);
        }
      }
    }
    // bỏ phiếu: mỗi điểm lấy trung bình các mảng phủ lên nó
    const next = new Float32Array(holes.length * 3);
    holes.forEach((p, at) => {
      const px = p % w, py = (p / w) | 0;
      let total = 0;
      for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) {
        if (px + dx < 0 || px + dx >= w || py + dy < 0 || py + dy >= h) continue;
        const n = p + dy * w + dx;
        if (near[n] < 0) continue;
        const s = near[n] - dy * w - dx;
        const m = Math.exp(-cost[n] / 400) * (dx || dy ? 1 : 3) + 1e-6;
        total += m;
        for (let k = 0; k < 3; k++) next[at * 3 + k] += m * rgb[s * 3 + k];
      }
      for (let k = 0; k < 3; k++) next[at * 3 + k] /= total || 1;
    });
    holes.forEach((p, at) => { for (let k = 0; k < 3; k++) rgb[p * 3 + k] = next[at * 3 + k]; });
  }
  return near;
}

// Chỉ giữ làm mẫu những điểm cùng màu với mép chỗ trống, để vải quần không lẫn áo len hay giày.
export function sameStuff(rgb, kind, w, h) {
  const r = Math.max(3, Math.round(Math.max(w, h) * 0.025));
  const bins = new Map();
  let total = 0;
  for (let i = 0; i < kind.length; i++) {
    if (kind[i] !== 1) continue;
    const x = i % w, y = (i / w) | 0;
    let touch = false;
    for (let dy = -r; dy <= r && !touch; dy += 2) for (let dx = -r; dx <= r; dx += 2) {
      if (x + dx >= 0 && x + dx < w && y + dy >= 0 && y + dy < h && kind[(y + dy) * w + x + dx] === 2) { touch = true; break; }
    }
    if (!touch) continue;
    total++;
    const key = [0, 1, 2].map((k) => rgb[i * 3 + k] >> 4).join();
    const b = bins.get(key) || [0, 0, 0, 0];
    b[3]++;
    for (let k = 0; k < 3; k++) b[k] += rgb[i * 3 + k];
    bins.set(key, b);
  }
  const main = [...bins.values()].filter((b) => b[3] > total * 0.05).map((b) => [b[0] / b[3], b[1] / b[3], b[2] / b[3]]);
  if (!main.length) return kind;
  const out = Uint8Array.from(kind);
  let left = 0;
  // so sắc độ chặt hơn độ sáng: nếp gấp tối vẫn là cùng một tấm vải
  for (let i = 0; i < kind.length; i++) {
    if (kind[i] !== 1) continue;
    const p = [rgb[i * 3], rgb[i * 3 + 1], rgb[i * 3 + 2]];
    const ok = main.some((m) => {
      const lp = (p[0] + p[1] + p[2]) / 3, lm = (m[0] + m[1] + m[2]) / 3;
      const tint = Math.hypot(...[0, 1, 2].map((k) => p[k] / (lp + 20) - m[k] / (lm + 20)));
      return Math.abs(lp - lm) < 34 && tint < 0.11;
    });
    if (ok) left++; else out[i] = 0;
  }
  return left > 60 ? out : kind;
}

// Sáng tối trong chỗ vá chuyển mềm từ mép này sang mép kia, chỉ giữ lại thớ vải.
function relight({ rgb, kind, w, h }) {
  const smooth = { rgb: Float32Array.from(rgb), kind, w, h };
  spread(smooth);
  const s = smooth.rgb, holes = [];
  kind.forEach((v, i) => { if (v === 2) holes.push(i); });
  for (let it = 0; it < 500; it++) for (const i of holes) {
    const x = i % w, near = [];
    if (x > 0 && kind[i - 1]) near.push(i - 1);
    if (x < w - 1 && kind[i + 1]) near.push(i + 1);
    if (i >= w && kind[i - w]) near.push(i - w);
    if (i < w * (h - 1) && kind[i + w]) near.push(i + w);
    if (!near.length) continue;
    for (let k = 0; k < 3; k++) {
      let t = 0;
      for (const j of near) t += s[j * 3 + k];
      s[i * 3 + k] += 1.85 * (t / near.length - s[i * 3 + k]);
    }
  }
  const r = Math.max(4, Math.round(Math.max(w, h) * 0.02));
  const base = new Float32Array(holes.length * 3);
  holes.forEach((i, at) => {
    const x = i % w, y = (i / w) | 0;
    let n = 0;
    for (let dy = -r; dy <= r; dy += 2) for (let dx = -r; dx <= r; dx += 2) {
      if (x + dx < 0 || x + dx >= w || y + dy < 0 || y + dy >= h) continue;
      const j = (y + dy) * w + x + dx;
      if (kind[j] !== 2) continue;
      n++;
      for (let k = 0; k < 3; k++) base[at * 3 + k] += rgb[j * 3 + k];
    }
    for (let k = 0; k < 3; k++) base[at * 3 + k] /= n;
  });
  const before = Float32Array.from(rgb);
  holes.forEach((i, at) => { for (let k = 0; k < 3; k++) rgb[i * 3 + k] = s[i * 3 + k] * 0.8 + base[at * 3 + k] * 0.2 + (before[i * 3 + k] - base[at * 3 + k]); });
}

// rgb: w*h*3; kind: 0 ngoài, 1 chủ thể, 2 cần vẽ bù. Sửa và trả về rgb; điểm không chạm chủ thể giữ nguyên.
export function inpaint(rgb, kind, w, h) {
  const levels = [{ rgb: Float32Array.from(rgb), kind: Uint8Array.from(sameStuff(rgb, kind, w, h)), w, h }];
  while (Math.min(levels.at(-1).w, levels.at(-1).h) > 48 && levels.length < 5) levels.push(halve(levels.at(-1)));
  const rand = random(7);
  let coarse = null, near = null;
  for (let l = levels.length - 1; l >= 0; l--) {
    const level = levels[l];
    if (!coarse) spread(level);
    else {
      spread(level);
      const { w: W, h: H } = coarse;
      level.kind.forEach((v, i) => {
        if (v !== 2) return;
        const x = Math.min(W - 1, (i % level.w) >> 1), y = Math.min(H - 1, ((i / level.w) | 0) >> 1), j = y * W + x;
        if (coarse.kind[j]) for (let k = 0; k < 3; k++) level.rgb[i * 3 + k] = coarse.rgb[j * 3 + k];
      });
    }
    const prev = near, W = coarse?.w, H = coarse?.h;
    const guess = prev && ((p) => {
      const x = p % level.w, y = (p / level.w) | 0;
      const q = prev[Math.min(H - 1, y >> 1) * W + Math.min(W - 1, x >> 1)];
      return q < 0 ? -1 : ((q / W) | 0) * 2 * level.w + (y & 1) * level.w + (q % W) * 2 + (x & 1);
    });
    near = match(level, guess, Math.min(level.w, level.h) < 60 ? 2 : 3, rand, l ? 5 : 2);
    coarse = level;
  }
  relight(levels[0]);
  const out = Uint8ClampedArray.from(rgb);
  kind.forEach((v, i) => { if (v === 2) for (let k = 0; k < 3; k++) out[i * 3 + k] = levels[0].rgb[i * 3 + k]; });
  return out;
}

if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) {
  self.onmessage = ({ data: { rgb, kind, w, h } }) => {
    try {
      const out = inpaint(rgb, kind, w, h);
      self.postMessage({ out }, [out.buffer]);
    } catch (e) { self.postMessage({ error: e.message }); }
  };
}
