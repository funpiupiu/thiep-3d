// Tách nền không dùng AI, tự viết: thống kê màu (GMM) + cắt đồ thị (max-flow) + làm mịn viền theo ảnh.
// Theo ý tưởng GrabCut (Rother và cộng sự, 2004) và thuật toán max-flow Boykov–Kolmogorov.

const K = 5;

// ---------- Cắt đồ thị Boykov–Kolmogorov ----------
class Graph {
  constructor(nodes, edges) {
    this.n = nodes;
    this.first = new Int32Array(nodes).fill(-1);
    this.tr = new Float64Array(nodes);
    this.parent = new Int32Array(nodes).fill(-1);
    this.sink = new Uint8Array(nodes);
    this.ts = new Int32Array(nodes);
    this.dist = new Int32Array(nodes);
    this.next = new Int32Array(edges * 2);
    this.head = new Int32Array(edges * 2);
    this.cap = new Float64Array(edges * 2);
    this.m = 0;
  }

  addEdge(a, b, c) {
    const e = this.m;
    this.head[e] = b; this.cap[e] = c; this.next[e] = this.first[a]; this.first[a] = e;
    this.head[e + 1] = a; this.cap[e + 1] = c; this.next[e + 1] = this.first[b]; this.first[b] = e + 1;
    this.m += 2;
  }

  solve() {
    const { n, first, tr, parent, sink, ts, dist, next, head, cap } = this;
    const NONE = -1, TERMINAL = -2, ORPHAN = -3;
    let active = [];
    let at = 0;
    const queued = new Uint8Array(n);
    const push = (v) => { if (!queued[v]) { queued[v] = 1; active.push(v); } };
    let time = 0;
    for (let v = 0; v < n; v++) {
      if (tr[v] > 0) { sink[v] = 0; parent[v] = TERMINAL; dist[v] = 1; push(v); }
      else if (tr[v] < 0) { sink[v] = 1; parent[v] = TERMINAL; dist[v] = 1; push(v); }
    }
    const orphans = [];
    for (;;) {
      // lớn cây tới khi hai cây gặp nhau
      let bridge = NONE;
      while (at < active.length && bridge === NONE) {
        const v = active[at];
        if (parent[v] !== NONE) {
          for (let e = first[v]; e !== NONE; e = next[e]) {
            if (!(sink[v] ? cap[e ^ 1] : cap[e])) continue;
            const u = head[e];
            if (parent[u] === NONE) {
              sink[u] = sink[v]; parent[u] = e ^ 1; ts[u] = ts[v]; dist[u] = dist[v] + 1; push(u);
            } else if (sink[u] !== sink[v]) { bridge = sink[v] ? e ^ 1 : e; break; }
            else if (ts[u] <= ts[v] && dist[u] > dist[v] && parent[u] !== TERMINAL) { parent[u] = e ^ 1; ts[u] = ts[v]; dist[u] = dist[v] + 1; }
          }
        }
        if (bridge === NONE) { queued[v] = 0; at++; }
      }
      if (at > 65536) { active = active.slice(at); at = 0; }
      if (bridge === NONE) return;
      time++;

      // đẩy luồng qua đường tăng
      let flow = cap[bridge];
      let v = head[bridge ^ 1];
      for (; parent[v] !== TERMINAL; v = head[parent[v]]) flow = Math.min(flow, cap[parent[v] ^ 1]);
      flow = Math.min(flow, tr[v]);
      v = head[bridge];
      for (; parent[v] !== TERMINAL; v = head[parent[v]]) flow = Math.min(flow, cap[parent[v]]);
      flow = Math.min(flow, -tr[v]);
      cap[bridge] -= flow;
      cap[bridge ^ 1] += flow;
      for (v = head[bridge ^ 1]; parent[v] !== TERMINAL;) {
        const e = parent[v], up = head[e];
        cap[e] += flow;
        cap[e ^ 1] -= flow;
        if (cap[e ^ 1] <= 1e-9) { cap[e ^ 1] = 0; parent[v] = ORPHAN; orphans.push(v); }
        v = up;
      }
      tr[v] -= flow;
      if (tr[v] <= 1e-9) { tr[v] = 0; parent[v] = ORPHAN; orphans.push(v); }
      for (v = head[bridge]; parent[v] !== TERMINAL;) {
        const e = parent[v], up = head[e];
        cap[e ^ 1] += flow;
        cap[e] -= flow;
        if (cap[e] <= 1e-9) { cap[e] = 0; parent[v] = ORPHAN; orphans.push(v); }
        v = up;
      }
      tr[v] += flow;
      if (tr[v] >= -1e-9) { tr[v] = 0; parent[v] = ORPHAN; orphans.push(v); }

      // nhận lại con mồ côi
      while (orphans.length) {
        const o = orphans.pop();
        let best = NONE, bestDist = Infinity;
        for (let e = first[o]; e !== NONE; e = next[e]) {
          if (!(sink[o] ? cap[e] : cap[e ^ 1])) continue;
          const u = head[e];
          if (sink[u] !== sink[o] || parent[u] === NONE || parent[u] === ORPHAN) continue;
          let d = 0, w = u, ok = true;
          for (;;) {
            if (ts[w] === time) { d += dist[w]; break; }
            d++;
            if (parent[w] === TERMINAL) { ts[w] = time; dist[w] = 1; break; }
            if (parent[w] === ORPHAN || parent[w] === NONE) { ok = false; break; }
            w = head[parent[w]];
          }
          if (!ok) continue;
          if (d < bestDist) { bestDist = d; best = e; }
          for (w = u; ts[w] !== time; w = head[parent[w]]) { ts[w] = time; dist[w] = d--; }
        }
        if (best !== NONE) { parent[o] = best; ts[o] = time; dist[o] = bestDist + 1; continue; }
        parent[o] = NONE;
        for (let e = first[o]; e !== NONE; e = next[e]) {
          const u = head[e];
          if (sink[u] !== sink[o] || parent[u] === NONE) continue;
          if (sink[o] ? cap[e] : cap[e ^ 1]) push(u);
          if (parent[u] >= 0 && head[parent[u]] === o) { parent[u] = ORPHAN; orphans.push(u); }
        }
      }
    }
  }

  inSource(v) { return this.parent[v] !== -1 && !this.sink[v]; }
}

// ---------- Mô hình màu ----------
function fitGmm(px, list, assign) {
  const comps = [];
  for (let k = 0; k < K; k++) comps.push({ n: 0, m: [0, 0, 0], c: new Float64Array(9) });
  for (const i of list) {
    const g = comps[assign[i]];
    g.n++;
    for (let a = 0; a < 3; a++) {
      g.m[a] += px[i * 3 + a];
      for (let b = 0; b < 3; b++) g.c[a * 3 + b] += px[i * 3 + a] * px[i * 3 + b];
    }
  }
  return comps.map((g) => {
    if (g.n < 4) return null;
    const m = g.m.map((v) => v / g.n);
    const c = g.c.map((v, i) => v / g.n - m[(i / 3) | 0] * m[i % 3]);
    c[0] += 1; c[4] += 1; c[8] += 1;
    const det = c[0] * (c[4] * c[8] - c[5] * c[7]) - c[1] * (c[3] * c[8] - c[5] * c[6]) + c[2] * (c[3] * c[7] - c[4] * c[6]);
    const inv = [c[4] * c[8] - c[5] * c[7], c[2] * c[7] - c[1] * c[8], c[1] * c[5] - c[2] * c[4], c[5] * c[6] - c[3] * c[8], c[0] * c[8] - c[2] * c[6], c[2] * c[3] - c[0] * c[5], c[3] * c[7] - c[4] * c[6], c[1] * c[6] - c[0] * c[7], c[0] * c[4] - c[1] * c[3]].map((v) => v / det);
    return { m, inv, w: g.n / list.length, norm: 1 / Math.sqrt(det) };
  });
}

function density(g, px, i) {
  const x = px[i * 3] - g.m[0], y = px[i * 3 + 1] - g.m[1], z = px[i * 3 + 2] - g.m[2], v = g.inv;
  const q = x * (v[0] * x + v[1] * y + v[2] * z) + y * (v[3] * x + v[4] * y + v[5] * z) + z * (v[6] * x + v[7] * y + v[8] * z);
  return g.w * g.norm * Math.exp(-0.5 * q);
}

function cost(gmm, px, i) {
  let p = 0;
  for (const g of gmm) if (g) p += density(g, px, i);
  return -Math.log(p + 1e-12);
}

function kmeans(px, list, assign) {
  const step = Math.max(1, Math.floor(list.length / K));
  let centres = Array.from({ length: K }, (_, k) => { const i = list[Math.min(list.length - 1, k * step + (step >> 1))]; return [px[i * 3], px[i * 3 + 1], px[i * 3 + 2]]; });
  for (let round = 0; round < 8; round++) {
    const sum = centres.map(() => [0, 0, 0, 0]);
    for (const i of list) {
      let best = 0, bd = Infinity;
      for (let k = 0; k < K; k++) {
        const d = (px[i * 3] - centres[k][0]) ** 2 + (px[i * 3 + 1] - centres[k][1]) ** 2 + (px[i * 3 + 2] - centres[k][2]) ** 2;
        if (d < bd) { bd = d; best = k; }
      }
      assign[i] = best;
      const s = sum[best];
      s[0] += px[i * 3]; s[1] += px[i * 3 + 1]; s[2] += px[i * 3 + 2]; s[3]++;
    }
    centres = centres.map((c, k) => (sum[k][3] ? [sum[k][0] / sum[k][3], sum[k][1] / sum[k][3], sum[k][2] / sum[k][3]] : c));
  }
}

// rgb: Uint8 w*h*3; rect: [x0, y0, x1, y1], ngoài khung chắc chắn là nền. Trả Uint8 0/1.
// seeds (tuỳ chọn): 0 chưa biết, 1 chắc là chủ thể, 2 chắc là nền; khi có thì bỏ qua rect.
export function grabCut(rgb, w, h, rect, rounds = 4, seeds = null) {
  const n = w * h;
  const [x0, y0, x1, y1] = rect || [0, 0, w, h];
  const fixed = new Uint8Array(n);
  const fg = new Uint8Array(n);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const inside = x >= x0 && x < x1 && y >= y0 && y < y1;
    fixed[y * w + x] = inside ? 0 : 1;
    fg[y * w + x] = inside ? 1 : 0;
  }
  if (seeds) for (let i = 0; i < n; i++) { fixed[i] = seeds[i] ? 1 : 0; fg[i] = seeds[i] === 2 ? 0 : 1; }
  const sure = seeds && fg.slice();
  const dirs = [[1, 0, 1], [0, 1, 1], [1, 1, Math.SQRT1_2], [-1, 1, Math.SQRT1_2]];
  const diff = (i, j) => (rgb[i * 3] - rgb[j * 3]) ** 2 + (rgb[i * 3 + 1] - rgb[j * 3 + 1]) ** 2 + (rgb[i * 3 + 2] - rgb[j * 3 + 2]) ** 2;
  let total = 0, count = 0;
  const each = (f) => {
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (const [dx, dy, s] of dirs) {
      if (x + dx < 0 || x + dx >= w || y + dy >= h) continue;
      f(y * w + x, (y + dy) * w + x + dx, s);
    }
  };
  each((i, j) => { total += diff(i, j); count++; });
  const beta = count ? 1 / (2 * (total / count) + 1e-6) : 0;

  const assign = new Uint8Array(n);
  let models = null;
  for (let round = 0; round < rounds; round++) {
    const F = [], B = [];
    for (let i = 0; i < n; i++) (fg[i] ? F : B).push(i);
    if (F.length < 30 || B.length < 30) break;
    if (!models) { kmeans(rgb, F, assign); kmeans(rgb, B, assign); }
    else for (const [list, gmm] of [[F, models[0]], [B, models[1]]]) for (const i of list) {
      let best = 0, bp = -1;
      for (let k = 0; k < K; k++) { const p = gmm[k] ? density(gmm[k], rgb, i) : -1; if (p > bp) { bp = p; best = k; } }
      assign[i] = best;
    }
    models = [fitGmm(rgb, F, assign), fitGmm(rgb, B, assign)];
    const graph = new Graph(n, n * 4);
    for (let i = 0; i < n; i++) graph.tr[i] = fixed[i] ? (seeds && sure[i] ? 1e6 : -1e6) : cost(models[1], rgb, i) - cost(models[0], rgb, i);
    each((i, j, s) => graph.addEdge(i, j, 50 * s * Math.exp(-beta * diff(i, j))));
    graph.solve();
    let changed = 0;
    for (let i = 0; i < n; i++) {
      const v = fixed[i] ? (seeds ? sure[i] : 0) : graph.inSource(i) ? 1 : 0;
      if (v !== fg[i]) changed++;
      fg[i] = v;
    }
    if (changed < n * 0.001) break;
  }
  return fg;
}

// Lọc dẫn hướng: kéo viền mặt nạ bám theo cạnh của ảnh gốc.
export function guidedFilter(grey, mask, w, h, r, eps) {
  const n = w * h;
  const box = (src) => {
    const tmp = new Float32Array(n), out = new Float32Array(n);
    for (let y = 0; y < h; y++) {
      let s = 0, c = 0;
      for (let x = -r; x < w; x++) {
        if (x + r < w) { s += src[y * w + x + r]; c++; }
        if (x - r - 1 >= 0) { s -= src[y * w + x - r - 1]; c--; }
        if (x >= 0) tmp[y * w + x] = s / c;
      }
    }
    for (let x = 0; x < w; x++) {
      let s = 0, c = 0;
      for (let y = -r; y < h; y++) {
        if (y + r < h) { s += tmp[(y + r) * w + x]; c++; }
        if (y - r - 1 >= 0) { s -= tmp[(y - r - 1) * w + x]; c--; }
        if (y >= 0) out[y * w + x] = s / c;
      }
    }
    return out;
  };
  const mul = (a, b) => a.map((v, i) => v * b[i]);
  const mi = box(grey), mp = box(mask), ii = box(mul(grey, grey)), ip = box(mul(grey, mask));
  const a = new Float32Array(n), b = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    a[i] = (ip[i] - mi[i] * mp[i]) / (ii[i] - mi[i] * mi[i] + eps);
    b[i] = mp[i] - a[i] * mi[i];
  }
  const ma = box(a), mb = box(b);
  return grey.map((v, i) => Math.min(1, Math.max(0, ma[i] * v + mb[i])));
}

// Bỏ đốm nhỏ và lấp lỗ nhỏ.
function tidy(fg, w, h) {
  const n = w * h;
  const seen = new Uint8Array(n);
  const stack = [];
  for (let s = 0; s < n; s++) {
    if (seen[s]) continue;
    const value = fg[s], region = [];
    let border = false;
    seen[s] = 1;
    stack.push(s);
    while (stack.length) {
      const p = stack.pop(), x = p % w;
      region.push(p);
      if (x === 0 || x === w - 1 || p < w || p >= n - w) border = true;
      for (const q of [x > 0 ? p - 1 : -1, x < w - 1 ? p + 1 : -1, p - w, p + w]) if (q >= 0 && q < n && !seen[q] && fg[q] === value) { seen[q] = 1; stack.push(q); }
    }
    if (region.length < n * (value ? 0.002 : 0.004) && (value || !border)) for (const p of region) fg[p] = 1 - value;
  }
}

// rgba đầy đủ cỡ; rect theo toạ độ ảnh. Trả Uint8 độ đục w*h.
export function cutByColour(rgba, w, h, rect, seeds = null) {
  rect ||= [0, 0, w, h];
  const s = Math.min(1, 260 / Math.max(w, h));
  const sw = Math.max(8, Math.round(w * s)), sh = Math.max(8, Math.round(h * s));
  const small = new Uint8Array(sw * sh * 3);
  for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
    const xa = Math.floor((x * w) / sw), xb = Math.max(xa + 1, Math.floor(((x + 1) * w) / sw));
    const ya = Math.floor((y * h) / sh), yb = Math.max(ya + 1, Math.floor(((y + 1) * h) / sh));
    const t = [0, 0, 0];
    for (let yy = ya; yy < yb; yy++) for (let xx = xa; xx < xb; xx++) for (let k = 0; k < 3; k++) t[k] += rgba[(yy * w + xx) * 4 + k];
    for (let k = 0; k < 3; k++) small[(y * sw + x) * 3 + k] = t[k] / ((xb - xa) * (yb - ya));
  }
  const r = [Math.round((rect[0] * sw) / w), Math.round((rect[1] * sh) / h), Math.round((rect[2] * sw) / w), Math.round((rect[3] * sh) / h)];
  let hints = null;
  if (seeds) {
    hints = new Uint8Array(sw * sh);
    for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) hints[y * sw + x] = seeds[Math.min(h - 1, Math.floor(((y + 0.5) * h) / sh)) * w + Math.min(w - 1, Math.floor(((x + 0.5) * w) / sw))];
  }
  const fg = grabCut(small, sw, sh, r, 4, hints);
  tidy(fg, sw, sh);
  const grey = new Float32Array(w * h), mask = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    const fy = Math.min(sh - 1, Math.max(0, ((y + 0.5) * sh) / h - 0.5)), y0 = fy | 0, y1 = Math.min(sh - 1, y0 + 1), v = fy - y0;
    for (let x = 0; x < w; x++) {
      const fx = Math.min(sw - 1, Math.max(0, ((x + 0.5) * sw) / w - 0.5)), x0 = fx | 0, x1 = Math.min(sw - 1, x0 + 1), u = fx - x0;
      const i = y * w + x;
      mask[i] = (fg[y0 * sw + x0] * (1 - u) + fg[y0 * sw + x1] * u) * (1 - v) + (fg[y1 * sw + x0] * (1 - u) + fg[y1 * sw + x1] * u) * v;
      grey[i] = (rgba[i * 4] * 0.299 + rgba[i * 4 + 1] * 0.587 + rgba[i * 4 + 2] * 0.114) / 255;
    }
  }
  const soft = guidedFilter(grey, mask, w, h, Math.max(2, Math.round(1.2 / s)), 0.0004);
  const out = new Uint8Array(w * h);
  for (let i = 0; i < out.length; i++) out[i] = 255 * Math.min(1, Math.max(0, (soft[i] - 0.2) / 0.6));
  return out;
}

// Chạy trong Web Worker để giao diện không bị đứng.
if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) {
  self.onmessage = ({ data: { rgba, w, h, rect, seeds } }) => {
    try {
      const mask = cutByColour(rgba, w, h, rect, seeds);
      self.postMessage({ mask }, [mask.buffer]);
    } catch (e) { self.postMessage({ error: e.message }); }
  };
}
