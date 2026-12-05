// Biến ảnh người đã tách nền thành một khối kirigami: dò đường viền dáng người làm "mái" của khối,
// in ảnh lên chính khối đó. Cả khối vẫn xẻ ra từ tờ giấy, không dán hình rời.

const N = 150; // số hàng điểm của lưới mặt nạ

// Lưới mặt nạ (true = có người) từ kênh trong suốt, kèm viền trắng 2 điểm và chân phẳng.
export function maskGrid(alpha, w, h) {
  let g = Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => alpha[y * w + x] > 110));
  g = largest(g);
  g = grow(shrink(grow(g, 1), 1), 2); // khép kẽ nhỏ rồi nới thành viền trắng
  // chân phẳng: lấp kín vài hàng dưới cùng từ mép trái tới mép phải của bàn chân
  let bottom = -1;
  for (let y = h - 1; y >= 0 && bottom < 0; y--) if (g[y].some(Boolean)) bottom = y;
  if (bottom < 0) return { grid: g, bottom: -1 };
  let lo = w, hi = -1;
  for (let y = Math.max(0, bottom - 6); y <= bottom; y++) g[y].forEach((v, x) => { if (v) { lo = Math.min(lo, x); hi = Math.max(hi, x); } });
  for (let y = Math.max(0, bottom - 2); y <= bottom; y++) for (let x = lo; x <= hi; x++) g[y][x] = true;
  return { grid: g, bottom };
}

function largest(g) {
  const h = g.length, w = g[0].length, seen = g.map((r) => r.map(() => false));
  let best = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (!g[y][x] || seen[y][x]) continue;
    const part = [], stack = [[x, y]];
    seen[y][x] = true;
    while (stack.length) {
      const [cx, cy] = stack.pop();
      part.push([cx, cy]);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cx + dx, ny = cy + dy;
        if (nx >= 0 && ny >= 0 && nx < w && ny < h && g[ny][nx] && !seen[ny][nx]) { seen[ny][nx] = true; stack.push([nx, ny]); }
      }
    }
    if (part.length > best.length) best = part;
  }
  const out = g.map((r) => r.map(() => false));
  for (const [x, y] of best) out[y][x] = true;
  return out;
}
function morph(g, r, keep) {
  const h = g.length, w = g[0].length;
  return g.map((row, y) => row.map((_, x) => {
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      const v = g[y + dy]?.[x + dx] ?? false;
      if (v === keep) return keep;
    }
    return !keep;
  }));
}
const grow = (g, r) => morph(g, r, true);
const shrink = (g, r) => morph(g, r, false);

// Dò đường viền ngoài (Moore), theo chiều kim đồng hồ.
export function traceOutline(g) {
  const h = g.length, w = g[0].length;
  const at = (x, y) => x >= 0 && y >= 0 && x < w && y < h && g[y][x];
  let sx = -1, sy = -1;
  for (let y = 0; y < h && sx < 0; y++) for (let x = 0; x < w; x++) if (g[y][x]) { sx = x; sy = y; break; }
  if (sx < 0) return [];
  const dirs = [[-1, 0], [-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1]];
  const pts = [[sx, sy]];
  let cx = sx, cy = sy, back = 0;
  for (let guard = 0; guard < w * h * 4; guard++) {
    let found = false;
    for (let k = 0; k < 8; k++) {
      const d = (back + 1 + k) % 8;
      const nx = cx + dirs[d][0], ny = cy + dirs[d][1];
      if (at(nx, ny)) { back = (d + 4) % 8; cx = nx; cy = ny; found = true; break; }
    }
    if (!found || (cx === sx && cy === sy)) break;
    pts.push([cx, cy]);
  }
  return pts;
}

// Làm gọn đường gấp khúc (Ramer–Douglas–Peucker).
export function simplify(pts, eps) {
  if (pts.length < 3) return pts;
  const [ax, ay] = pts[0], [bx, by] = pts.at(-1);
  const len = Math.hypot(bx - ax, by - ay) || 1;
  let far = 0, at = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const d = Math.abs((by - ay) * pts[i][0] - (bx - ax) * pts[i][1] + bx * ay - by * ax) / len;
    if (d > far) { far = d; at = i; }
  }
  if (far <= eps) return [pts[0], pts.at(-1)];
  return [...simplify(pts.slice(0, at + 1), eps).slice(0, -1), ...simplify(pts.slice(at), eps)];
}

// Từ ảnh người (đã tách nền) ra "mái" khối: đường đi từ chân trái, vòng qua đầu, về chân phải.
// Trả về { crown(u0, H, height) => polyline, aspect } – aspect = rộng / cao của dáng người.
export function silhouette(img, doc = document) {
  const scale = N / img.height;
  const w = Math.max(8, Math.round(img.width * scale)), h = N;
  const pad = 4;
  const c = Object.assign(doc.createElement('canvas'), { width: w + pad * 2, height: h + pad * 2 });
  const g = c.getContext('2d', { willReadFrequently: true });
  g.drawImage(img, pad, pad, w, h);
  const data = g.getImageData(0, 0, c.width, c.height).data;
  const alpha = new Uint8Array(c.width * c.height);
  for (let i = 0; i < alpha.length; i++) alpha[i] = data[i * 4 + 3];
  const { grid, bottom } = maskGrid(alpha, c.width, c.height);
  if (bottom < 0) return null;
  const ring = traceOutline(grid);
  if (ring.length < 8) return null;
  const xs = ring.map(([x]) => x), ys = ring.map(([, y]) => y);
  const left = Math.min(...xs), right = Math.max(...xs), top = Math.min(...ys);
  // chân trái và chân phải trên hàng dưới cùng
  const base = ring.map((p, i) => [p, i]).filter(([p]) => p[1] === bottom);
  const iL = base.reduce((a, b) => (b[0][0] < a[0][0] ? b : a))[1];
  const iR = base.reduce((a, b) => (b[0][0] > a[0][0] ? b : a))[1];
  const arc = (a, b) => { const out = []; for (let i = a; ; i = (i + 1) % ring.length) { out.push(ring[i]); if (i === b) break; } return out; };
  const one = arc(iL, iR), two = arc(iR, iL).reverse();
  const over = Math.min(...one.map(([, y]) => y)) <= Math.min(...two.map(([, y]) => y)) ? one : two;
  const path = simplify(over, 0.9);
  const tall = bottom - top + 1, wide = right - left + 1;
  return {
    aspect: wide / tall,
    // box: phần ảnh (theo điểm ảnh gốc) nằm trong khung dáng người, để in đúng chỗ
    box: { x: ((left - pad) / scale), y: ((top - pad) / scale), w: wide / scale, h: tall / scale },
    // khung in ảnh (đơn vị thiệp) sao cho ảnh khớp đúng đường viền dáng người
    imageRect(u0, H, height) {
      const k = height / tall;
      return { u: u0 + (pad - left) * k, vTop: H + (bottom - pad) * k, w: w * k, h: h * k };
    },
    crown(u0, H, height) {
      const k = height / tall;
      const pts = path.map(([x, y]) => [u0 + (x - left) * k, H + (bottom - y) * k]);
      pts[0] = [pts[0][0], H];
      pts[pts.length - 1] = [pts.at(-1)[0], H];
      return pts.map(([u, v]) => [u, Math.max(H, v)]);
    },
  };
}
