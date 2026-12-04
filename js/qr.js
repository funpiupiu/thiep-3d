// Mã QR tự viết (chuẩn ISO 18004, chế độ byte UTF-8, phiên bản 1–40): không phụ thuộc thư viện ngoài.
const LEVELS = { L: [0, 1], M: [1, 0] }; // [chỉ số bảng, bit định dạng]
const ECC = [
  [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
  [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
];
const BLOCKS = [
  [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
  [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
];

function rawModules(v) {
  let n = (16 * v + 128) * v + 64;
  if (v >= 2) { const a = Math.floor(v / 7) + 2; n -= (25 * a - 10) * a - 55; if (v >= 7) n -= 36; }
  return n;
}
export const dataCodewords = (v, level) => Math.floor(rawModules(v) / 8) - ECC[LEVELS[level][0]][v] * BLOCKS[LEVELS[level][0]][v];

// ---------- Reed–Solomon trên GF(256), đa thức 0x11D ----------
function mul(x, y) {
  let z = 0;
  for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((y >>> i) & 1) * x; }
  return z;
}
function divisor(degree) {
  const out = new Array(degree).fill(0);
  out[degree - 1] = 1;
  let root = 1;
  for (let i = 0; i < degree; i++) {
    for (let j = 0; j < degree; j++) { out[j] = mul(out[j], root); if (j + 1 < degree) out[j] ^= out[j + 1]; }
    root = mul(root, 2);
  }
  return out;
}
export function remainder(data, div) {
  const out = new Array(div.length).fill(0);
  for (const b of data) {
    const f = b ^ out.shift();
    out.push(0);
    div.forEach((c, i) => { out[i] ^= mul(c, f); });
  }
  return out;
}

// ---------- Mã hoá dữ liệu ----------
function codewords(bytes, v, level) {
  const bits = [];
  const put = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
  put(4, 4);
  put(bytes.length, v < 10 ? 8 : 16);
  for (const b of bytes) put(b, 8);
  const cap = dataCodewords(v, level) * 8;
  put(0, Math.min(4, cap - bits.length));
  put(0, (8 - (bits.length % 8)) % 8);
  for (let pad = 0xec; bits.length < cap; pad ^= 0xec ^ 0x11) put(pad, 8);
  const data = [];
  for (let i = 0; i < bits.length; i += 8) data.push(bits.slice(i, i + 8).reduce((a, b) => (a << 1) | b, 0));

  // chia khối, thêm mã sửa lỗi rồi xen kẽ
  const t = LEVELS[level][0];
  const count = BLOCKS[t][v];
  const eccLen = ECC[t][v];
  const total = Math.floor(rawModules(v) / 8);
  const shortCount = count - (total % count);
  const shortLen = Math.floor(total / count);
  const div = divisor(eccLen);
  const blocks = [];
  for (let i = 0, k = 0; i < count; i++) {
    const d = data.slice(k, k + shortLen - eccLen + (i < shortCount ? 0 : 1));
    k += d.length;
    const e = remainder(d, div);
    if (i < shortCount) d.push(0); // chỗ trống để các khối dài bằng nhau
    blocks.push(d.concat(e));
  }
  const out = [];
  for (let i = 0; i < blocks[0].length; i++) {
    blocks.forEach((b, j) => { if (i !== shortLen - eccLen || j >= shortCount) out.push(b[i]); });
  }
  return out;
}

// ---------- Vẽ ma trận ----------
function alignment(v) {
  if (v === 1) return [];
  const n = Math.floor(v / 7) + 2;
  const step = v === 32 ? 26 : Math.ceil((v * 4 + 4) / (n * 2 - 2)) * 2;
  const out = [6];
  for (let pos = v * 4 + 10; out.length < n; pos -= step) out.splice(1, 0, pos);
  return out;
}

const MASKS = [
  (x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x) => x % 3 === 0, (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
];

function build(v, level, words, mask) {
  const size = v * 4 + 17;
  const dark = Array.from({ length: size }, () => new Array(size).fill(false));
  const fixed = Array.from({ length: size }, () => new Array(size).fill(false));
  const set = (x, y, on) => { dark[y][x] = on; fixed[y][x] = true; };

  for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  for (const [cx, cy] of [[3, 3], [size - 4, 3], [3, size - 4]]) {
    for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
      const x = cx + dx, y = cy + dy;
      if (x < 0 || y < 0 || x >= size || y >= size) continue;
      const d = Math.max(Math.abs(dx), Math.abs(dy));
      set(x, y, d !== 2 && d !== 4);
    }
  }
  const al = alignment(v);
  al.forEach((ax, i) => al.forEach((ay, j) => {
    if ((i === 0 && j === 0) || (i === 0 && j === al.length - 1) || (i === al.length - 1 && j === 0)) return;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
  }));

  // thông tin định dạng
  const data = (LEVELS[level][1] << 3) | mask;
  let rem = data;
  for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
  const fmt = ((data << 10) | rem) ^ 0x5412;
  const bit = (val, i) => ((val >>> i) & 1) !== 0;
  for (let i = 0; i <= 5; i++) set(8, i, bit(fmt, i));
  set(8, 7, bit(fmt, 6)); set(8, 8, bit(fmt, 7)); set(7, 8, bit(fmt, 8));
  for (let i = 9; i < 15; i++) set(14 - i, 8, bit(fmt, i));
  for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(fmt, i));
  for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(fmt, i));
  set(8, size - 8, true);

  // thông tin phiên bản (từ 7 trở lên)
  if (v >= 7) {
    let r = v;
    for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25);
    const vb = (v << 12) | r;
    for (let i = 0; i < 18; i++) {
      const a = size - 11 + (i % 3), b = Math.floor(i / 3);
      set(a, b, bit(vb, i)); set(b, a, bit(vb, i));
    }
  }

  // rải dữ liệu theo đường zic-zắc
  let i = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++) {
      for (let j = 0; j < 2; j++) {
        const x = right - j;
        const up = ((right + 1) & 2) === 0;
        const y = up ? size - 1 - vert : vert;
        if (fixed[y][x]) continue;
        if (i < words.length * 8) dark[y][x] = bit(words[i >>> 3], 7 - (i & 7));
        i++;
      }
    }
  }
  const m = MASKS[mask];
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fixed[y][x] && m(x, y)) dark[y][x] = !dark[y][x];
  return dark;
}

// điểm phạt để chọn mặt nạ dễ quét nhất
function penalty(dark) {
  const size = dark.length;
  let score = 0;
  const lines = [...dark, ...dark.map((_, x) => dark.map((row) => row[x]))];
  for (const line of lines) {
    let run = 1;
    for (let i = 1; i <= size; i++) {
      if (i < size && line[i] === line[i - 1]) { run++; continue; }
      if (run >= 5) score += run - 2;
      run = 1;
    }
    const s = line.map((d) => (d ? 1 : 0)).join('');
    score += 40 * ((s.match(/(?=10111010000|00001011101)/g) || []).length);
  }
  let black = 0;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    if (dark[y][x]) black++;
    if (x < size - 1 && y < size - 1 && dark[y][x] === dark[y][x + 1] && dark[y][x] === dark[y + 1][x] && dark[y][x] === dark[y + 1][x + 1]) score += 3;
  }
  score += Math.floor(Math.abs(black * 20 - size * size * 10) / (size * size)) * 10;
  return score;
}

// Trả về ma trận vuông (true = ô đen). Ưu tiên mức sửa lỗi M, quá dài thì hạ xuống L.
const memo = new Map();
export function qrMatrix(text, { level } = {}) {
  const key = (level || '') + text;
  if (memo.has(key)) return memo.get(key);
  const bytes = [...new TextEncoder().encode(text)];
  for (const lv of level ? [level] : ['M', 'L']) {
    for (let v = 1; v <= 40; v++) {
      const need = 4 + (v < 10 ? 8 : 16) + bytes.length * 8;
      if (need > dataCodewords(v, lv) * 8) continue;
      const words = codewords(bytes, v, lv);
      let best = null, bestScore = Infinity;
      for (let mask = 0; mask < 8; mask++) {
        const m = build(v, lv, words, mask);
        const s = penalty(m);
        if (s < bestScore) { best = m; bestScore = s; }
      }
      if (memo.size > 8) memo.clear();
      memo.set(key, best);
      return best;
    }
  }
  throw new Error('Nội dung quá dài cho một mã QR');
}

// SVG gọn: mỗi hàng gộp các ô đen liền nhau thành một đoạn, có viền trắng 4 ô.
export function qrSvg(text, { colour = '#000', background = '#fff' } = {}) {
  const m = qrMatrix(text);
  const n = m.length + 8;
  let d = '';
  m.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      if (!row[x]) continue;
      let end = x;
      while (row[end + 1]) end++;
      d += `M${x + 4} ${y + 4}h${end - x + 1}v1H${x + 4}z`;
      x = end;
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges"><rect width="${n}" height="${n}" fill="${background}"/><path d="${d}" fill="${colour}"/></svg>`;
}

// Vẽ lên canvas 2D tại (x, y) với cạnh size (đã gồm viền trắng).
export function drawQr(g, text, x, y, size, { colour = '#000', background = '#fff' } = {}) {
  const m = qrMatrix(text);
  const n = m.length + 8;
  const cell = size / n;
  g.save();
  g.fillStyle = background;
  g.fillRect(x, y, size, size);
  g.fillStyle = colour;
  m.forEach((row, r) => row.forEach((on, c) => { if (on) g.fillRect(Math.floor(x + (c + 4) * cell), Math.floor(y + (r + 4) * cell), Math.ceil(cell), Math.ceil(cell)); }));
  g.restore();
}
