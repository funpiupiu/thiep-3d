// Kirigami một tờ (origamic architecture): cả cảnh cắt và gấp từ một tờ giấy, không dán hình rời.
//
// Mỗi khối là một dải hộp gấp xẻ ra từ chính tờ giấy:
//   - neo vào trang sau (parent = -1) ở độ cao H, hoặc neo vào thân khối phía sau (parent = j) ở độ cao `at`;
//   - chân dán liền với đáy ở độ sâu D;
//   - thân (riser) cao H (khối neo vào khối khác thì cao đúng bằng `at`), có thể khoét cửa sổ (holes);
//   - mái, chóp, ngọn cây (crown) vươn lên trên thân được khoét từ đoạn ngang (tread).
// Toạ độ trên thân: u = x của thiệp, v = độ cao tính từ đáy. Tờ giấy trải phẳng: x và s (s > 0 trang sau, s < 0 đáy).
import { CARD } from './paper.js';

const EPS = 1e-6;

// Khối đã tính đủ thông số: độ cao thân, độ sâu điểm neo, chiều dài đoạn ngang.
export function resolve(steps) {
  return steps.map((st) => {
    const parent = st.parent ?? -1;
    const H = parent < 0 ? st.H : st.at;
    const from = parent < 0 ? 0 : steps[parent].D;
    const crown = (st.crown || []).filter((c) => c.length >= 2);
    const top = Math.max(H, ...crown.flat().map(([, v]) => v));
    return { ...st, parent, H, from, L: st.D - from, crown, holes: st.holes || [], top };
  });
}
const childrenOf = (all, i) => all.map((s, k) => [s, k]).filter(([s]) => s.parent === i).map(([, k]) => k).sort((a, b) => all[a].x0 - all[b].x0);

// Đường viền thân: lên mép trái, đi theo mái/chóp, xuống mép phải, về theo chân (chừa chỗ khối con xẻ ra).
export function riserOutline(all, i) {
  const st = all[i];
  const pts = [[st.x0, 0], [st.x0, st.H]];
  for (const c of [...st.crown].sort((a, b) => a[0][0] - b[0][0])) pts.push(...c);
  pts.push([st.x1, st.H], [st.x1, 0]);
  for (const k of childrenOf(all, i).reverse()) { const c = all[k]; pts.push([c.x1, 0], [c.x1, c.at], [c.x0, c.at], [c.x0, 0]); }
  return dedupe(pts);
}

// Đường viền đoạn ngang (u, t): t = 0 ở góc gấp, t = L ở điểm neo. Chỗ mái/chóp bị khoét đi theo đường mái.
export function treadOutline(all, i) {
  const st = all[i];
  const pts = [[st.x0, st.L], [st.x0, 0]];
  for (const c of [...st.crown].sort((a, b) => a[0][0] - b[0][0])) pts.push(...c.map(([u, v]) => [u, v - st.H]));
  pts.push([st.x1, 0], [st.x1, st.L]);
  return dedupe(pts);
}

// Trang sau: chừa ô trống nơi các khối neo vào trang sau đã xẻ ra.
export function wallOutline(all) {
  const pts = [[-CARD.W / 2, 0]];
  for (const st of all.filter((s) => s.parent < 0).sort((a, b) => a.x0 - b.x0)) pts.push([st.x0, 0], [st.x0, st.H], [st.x1, st.H], [st.x1, 0]);
  pts.push([CARD.W / 2, 0], [CARD.W / 2, CARD.H], [-CARD.W / 2, CARD.H]);
  return dedupe(pts);
}

// Đáy (x, z – độ sâu): chừa ô trống của mọi khối, khối con nằm sâu hơn khối cha.
export function floorOutline(all) {
  const notch = (i) => {
    const st = all[i];
    const out = [[st.x0, st.from], [st.x0, st.D]];
    for (const k of childrenOf(all, i)) out.push([all[k].x0, st.D], ...notch(k), [all[k].x1, st.D]);
    out.push([st.x1, st.D], [st.x1, st.from]);
    return out;
  };
  const pts = [[-CARD.W / 2, 0]];
  all.forEach((st, i) => { st.i = i; });
  for (const st of all.filter((s) => s.parent < 0).sort((a, b) => a.x0 - b.x0)) pts.push(...notch(st.i));
  pts.push([CARD.W / 2, 0], [CARD.W / 2, CARD.H], [-CARD.W / 2, CARD.H]);
  return dedupe(pts);
}

function dedupe(pts) {
  return pts.filter((p, k) => k === 0 || Math.abs(p[0] - pts[k - 1][0]) > EPS || Math.abs(p[1] - pts[k - 1][1]) > EPS);
}

// Những khoảng bề ngang mà mái/chóp nhô lên khỏi đỉnh thân (ở đó đoạn ngang bị khoét đi).
export function raised(crown, H) {
  const out = [];
  for (let k = 1; k < crown.length; k++) {
    const [u0, v0] = crown[k - 1], [u1, v1] = crown[k];
    if (Math.abs(v0 - H) < EPS && Math.abs(v1 - H) < EPS) continue;
    const a = Math.min(u0, u1), b = Math.max(u0, u1);
    if (out.length && a <= out.at(-1)[1] + EPS) out.at(-1)[1] = Math.max(out.at(-1)[1], b); else out.push([a, b]);
  }
  return out;
}

// Trừ các khoảng [a,b] khỏi đoạn [x0,x1].
function minus(x0, x1, gaps) {
  const out = [];
  let cur = x0;
  for (const [a, b] of [...gaps].sort((p, q) => p[0] - q[0])) {
    if (b <= cur + EPS || a >= x1 - EPS) continue;
    if (a > cur + EPS) out.push([cur, Math.min(a, x1)]);
    cur = Math.max(cur, b);
  }
  if (cur < x1 - EPS) out.push([cur, x1]);
  return out;
}

// Nét cắt và nét gấp trên tờ giấy trải phẳng (x, s). valley: gấp lõm, mountain: gấp lồi.
export function flatLines(all, wallHoles = []) {
  const cut = [], valley = [], mountain = [];
  const seg = (list, x0, x1, s) => list.push([[x0, s], [x1, s]]);
  all.forEach((st, i) => {
    const sA = st.parent < 0 ? st.H : -all[st.parent].D + st.at;
    const sB = -st.D;
    const sC = sA - st.L;
    cut.push([[st.x0, sB], [st.x0, sA]], [[st.x1, sB], [st.x1, sA]]);
    for (const c of st.crown) cut.push(c.map(([u, v]) => [u, sC + v - st.H]));
    for (const h of st.holes) cut.push([...h.map(([u, v]) => [u, sB + v]), [h[0][0], sB + h[0][1]]]);
    const kids = childrenOf(all, i).map((k) => [all[k].x0, all[k].x1]);
    for (const [a, b] of minus(st.x0, st.x1, [])) seg(valley, a, b, sA);
    for (const [a, b] of minus(st.x0, st.x1, kids)) seg(valley, a, b, sB);
    const crowns = st.crown.flatMap((c) => raised(c, st.H));
    for (const [a, b] of minus(st.x0, st.x1, crowns)) seg(mountain, a, b, sC);
  });
  const roots = all.filter((s) => s.parent < 0).map((s) => [s.x0, s.x1]);
  for (const [a, b] of minus(-CARD.W / 2, CARD.W / 2, roots)) seg(valley, a, b, 0);
  for (const h of wallHoles) cut.push([...h, h[0]]);
  return { cut, valley, mountain };
}

// Kiểm tra một thiết kế có cắt gấp được từ một tờ giấy không. Trả về danh sách lỗi (rỗng là được).
export function checkKiri(steps) {
  const all = resolve(steps);
  const bad = [];
  const roots = all.filter((s) => s.parent < 0).sort((a, b) => a.x0 - b.x0);
  all.forEach((st, i) => {
    const name = `khối ${i}`;
    if (st.x0 < -CARD.W / 2 + 0.2 || st.x1 > CARD.W / 2 - 0.2 || st.x1 - st.x0 < 0.3) bad.push(`${name}: ra ngoài thiệp hoặc quá hẹp`);
    if (st.parent >= 0) {
      const p = all[st.parent];
      if (st.parent >= i) bad.push(`${name}: khối cha phải khai báo trước`);
      if (st.x0 < p.x0 + 0.1 - EPS || st.x1 > p.x1 - 0.1 + EPS) bad.push(`${name}: phải nằm trong bề ngang khối cha`);
      if (st.at > p.H - 0.15 + EPS || st.at < 0.2) bad.push(`${name}: điểm neo ngoài thân khối cha`);
      if (st.D <= p.D + 0.2) bad.push(`${name}: phải nằm trước khối cha`);
      for (const h of p.holes) if (h.some(([u, v]) => u > st.x0 - 0.05 && u < st.x1 + 0.05 && v < st.at + 0.05)) bad.push(`${name}: đè lên lỗ khoét của khối cha`);
    }
    if (st.H > CARD.H - 0.3) bad.push(`${name}: quá cao`);
    if (st.D + st.top > CARD.H - 0.1 + EPS) bad.push(`${name}: không gấp phẳng được (sâu + cao > ${CARD.H})`);
    if (st.top - st.H > st.L - 0.15 + EPS) bad.push(`${name}: mái/chóp cao hơn đoạn ngang, sẽ đứt rời`);
    const crowns = st.crown.map((c) => [c[0][0], c.at(-1)[0]]).sort((a, b) => a[0] - b[0]);
    for (const c of st.crown) {
      if (Math.abs(c[0][1] - st.H) > EPS || Math.abs(c.at(-1)[1] - st.H) > EPS) bad.push(`${name}: mái phải bắt đầu và kết thúc ở đỉnh thân`);
      if (c[0][0] < st.x0 - EPS || c.at(-1)[0] > st.x1 + EPS) bad.push(`${name}: mái ra ngoài thân`);
    }
    const crownWidth = st.crown.flatMap((c) => raised(c, st.H)).reduce((s, [a, b]) => s + b - a, 0);
    if (st.x1 - st.x0 - crownWidth < 0.25) bad.push(`${name}: cần chừa đoạn ngang để nối khối với điểm neo`);
    for (let k = 1; k < crowns.length; k++) if (crowns[k][0] < crowns[k - 1][1] - EPS) bad.push(`${name}: hai mái chồng nhau`);
    for (const h of st.holes) if (h.some(([u, v]) => u < st.x0 + 0.08 || u > st.x1 - 0.08 || v < 0.08 || v > st.H - 0.08)) bad.push(`${name}: lỗ khoét sát mép quá`);
    const kids = all.filter((s) => s.parent === i).sort((a, b) => a.x0 - b.x0);
    for (let k = 1; k < kids.length; k++) if (kids[k].x0 < kids[k - 1].x1 + 0.1 - EPS) bad.push(`${name}: hai khối con chồng nhau`);
  });
  for (let k = 1; k < roots.length; k++) if (roots[k].x0 < roots[k - 1].x1 - EPS) bad.push('hai khối neo trang sau chồng nhau');
  return bad;
}

// ---------- Hình mẫu để ghép cảnh (đều trả về toạ độ trên thân) ----------
export const shape = {
  // mái tam giác
  gable: (u0, u1, H, top) => [[u0, H], [(u0 + u1) / 2, top], [u1, H]],
  // mái bằng có ống khói
  chimney: (u0, u1, H, w, top) => [[u0, H], [u0, top], [u0 + w, top], [u0 + w, H]],
  // tháp chóp nhọn có thánh giá
  spire: (uc, w, H, top, cross = true) => {
    const b = w / 2, t = cross ? top - 0.3 : top;
    const pts = [[uc - b, H], [uc - b, H + (t - H) * 0.28], [uc - 0.05, t]];
    if (cross) pts.push([uc - 0.05, t + 0.12], [uc - 0.14, t + 0.12], [uc - 0.14, t + 0.2], [uc - 0.05, t + 0.2], [uc - 0.05, top], [uc + 0.05, top], [uc + 0.05, t + 0.2], [uc + 0.14, t + 0.2], [uc + 0.14, t + 0.12], [uc + 0.05, t + 0.12]);
    pts.push([uc + 0.05, t], [uc + b, H + (t - H) * 0.28], [uc + b, H]);
    return pts;
  },
  // cây thông nhiều tầng
  pine: (uc, w, H, top, tiers = 3) => {
    const tw = Math.max(0.12, w * 0.12), trunk = Math.min(0.2, (top - H) * 0.12), step = (top - H - trunk) / (tiers + 0.35);
    const left = [[uc - tw / 2, H], [uc - tw / 2, H + trunk]];
    for (let k = 0; k < tiers; k++) {
      const y = H + trunk + k * step, half = (w / 2) * (1 - (k / tiers) * 0.55);
      left.push([uc - half, y], [uc - half * 0.38, y + step * 0.55]);
    }
    const right = left.map(([u, v]) => [2 * uc - u, v]).reverse();
    return [...left, [uc, top], ...right];
  },
  // mái cong kiểu đình chùa, đầu đao vểnh
  curved: (u0, u1, H, top, curl = 0.25) => {
    const w = u1 - u0, pts = [[u0, H]];
    pts.push([u0 - 0.0, H + curl], [u0 + w * 0.12, H + curl * 0.45]);
    for (let k = 1; k < 8; k++) { const t = k / 8; pts.push([u0 + w * (0.12 + 0.76 * t), H + curl * 0.45 + (top - H - curl * 0.45) * Math.sin(Math.PI * t) ** 0.6]); }
    pts.push([u1 - w * 0.12, H + curl * 0.45], [u1, H + curl], [u1, H]);
    return pts;
  },
  // tán cây tròn (đào, mai) – đường lượn sóng
  blossom: (uc, w, H, top) => {
    const pts = [[uc - 0.08, H]];
    const n = 14;
    for (let k = 0; k <= n; k++) {
      const a = Math.PI - (Math.PI * k) / n;
      const r = 1 + (k % 2 ? 0.08 : -0.04);
      pts.push([uc + Math.cos(a) * (w / 2) * r, H + 0.35 + Math.sin(a) * (top - H - 0.35) * r]);
    }
    pts.push([uc + 0.08, H]);
    return pts.map(([u, v]) => [u, Math.max(H, v)]);
  },
  // tường thành răng cưa
  battlement: (u0, u1, H, h, n) => {
    const pts = [[u0, H]];
    const w = (u1 - u0) / (n * 2 - 1);
    for (let k = 0; k < n; k++) { const a = u0 + k * 2 * w; pts.push([a, H + h], [a + w, H + h], [a + w, H]); if (k < n - 1) pts.push([a + 2 * w, H]); }
    return pts;
  },
};

// Lỗ khoét (đa giác khép kín)
export const hole = {
  rect: (u, v, w, h) => [[u, v], [u + w, v], [u + w, v + h], [u, v + h]],
  arch: (uc, v, w, h) => {
    const pts = [[uc - w / 2, v], [uc + w / 2, v]];
    for (let k = 0; k <= 8; k++) { const a = (Math.PI * k) / 8; pts.push([uc + Math.cos(a) * w / 2, v + h - w / 2 + Math.sin(a) * w / 2]); }
    return pts;
  },
  circle: (uc, vc, r, n = 18) => Array.from({ length: n }, (_, k) => [uc + Math.cos((k / n) * Math.PI * 2) * r, vc + Math.sin((k / n) * Math.PI * 2) * r]),
  star: (uc, vc, r, points = 5) => Array.from({ length: points * 2 }, (_, k) => { const a = Math.PI / 2 + (k * Math.PI) / points, d = k % 2 ? r * 0.45 : r; return [uc + Math.cos(a) * d, vc + Math.sin(a) * d]; }),
  heart: (uc, vc, r) => Array.from({ length: 24 }, (_, k) => { const t = (k / 24) * Math.PI * 2; return [uc + (r / 16) * 16 * Math.sin(t) ** 3, vc + (r / 16) * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]; }),
};

// ---------- Hình khối nâng cao ----------
Object.assign(shape, {
  // đầu hồi bậc thang kiểu phố Âu
  stepped: (u0, u1, H, top, n = 3) => {
    const sw = (u1 - u0) / (2 * n + 1), sh = (top - H) / n;
    const left = [[u0, H]];
    for (let k = 0; k < n; k++) { const x = u0 + k * sw; left.push([x, H + (k + 1) * sh], [x + sw, H + (k + 1) * sh]); }
    return [...left, ...left.map(([x, y]) => [u0 + u1 - x, y]).reverse()];
  },
  // mái vòm củ hành có chóp
  onion: (uc, w, H, top) => {
    const h = top - H;
    const left = [[uc - w * 0.32, H], [uc - w * 0.32, H + h * 0.12], [uc - w * 0.5, H + h * 0.38], [uc - w * 0.42, H + h * 0.58], [uc - w * 0.18, H + h * 0.76], [uc - 0.03, H + h * 0.86], [uc - 0.03, top - 0.02]];
    return [...left, [uc, top], ...left.map(([x, y]) => [2 * uc - x, y]).reverse()];
  },
  // chùa nhiều tầng mái
  pagoda: (u0, u1, H, top, levels = 2) => {
    const w = u1 - u0, uc = (u0 + u1) / 2, lh = (top - H) / (levels + 0.35), inset = w * 0.14;
    const left = [[u0, H]];
    for (let k = 0; k < levels; k++) {
      const y = H + k * lh, a = u0 + k * inset;
      left.push([a, y + lh * 0.14], [a + inset * 0.9, y + lh * 0.42]);
      if (k < levels - 1) left.push([a + inset, y + lh * 0.42], [a + inset, y + lh]);
    }
    left.push([uc - 0.05, top - 0.12], [uc - 0.03, top - 0.02]);
    return [...left, [uc, top], ...left.map(([x, y]) => [2 * uc - x, y]).reverse()];
  },
  // cột đèn đường
  lamp: (uc, H, top) => [[uc - 0.05, H], [uc - 0.05, top - 0.32], [uc - 0.15, top - 0.3], [uc - 0.1, top - 0.06], [uc, top], [uc + 0.1, top - 0.06], [uc + 0.15, top - 0.3], [uc + 0.05, top - 0.32], [uc + 0.05, H]],
  // người tuyết đội mũ
  snowman: (uc, H, r) => {
    const cy = H + r * 0.94, rh = r * 0.62, hy = cy + r * 0.92 + rh * 0.75;
    const left = [[uc - r * 0.34, H]];
    for (let a = 250; a >= 125; a -= 12) left.push([uc + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)]);
    for (let a = 228; a >= 108; a -= 15) left.push([uc + rh * Math.cos((a * Math.PI) / 180), hy + rh * Math.sin((a * Math.PI) / 180)]);
    const by = hy + rh * 0.92;
    left.push([uc - rh * 0.95, by], [uc - rh * 0.55, by], [uc - rh * 0.55, by + r * 0.42]);
    return [...left, [uc, by + r * 0.42], ...left.map(([x, y]) => [2 * uc - x, y]).reverse()];
  },
  // hộp quà có nơ
  gift: (u0, u1, H, top) => { const uc = (u0 + u1) / 2; return [[u0, H], [u0, top - 0.14], [uc - 0.12, top - 0.14], [uc - 0.22, top], [uc, top - 0.08], [uc + 0.22, top], [uc + 0.12, top - 0.14], [u1, top - 0.14], [u1, H]]; },
  // thuyền có cột đèn lồng
  boat: (u0, u1, H, top) => { const uc = (u0 + u1) / 2; return [[u0, H], [u0 - 0, H + 0.32], [u0 + 0.32, H + 0.16], [uc - 0.04, H + 0.16], [uc - 0.04, top - 0.3], [uc - 0.15, top - 0.22], [uc - 0.12, top - 0.05], [uc, top], [uc + 0.12, top - 0.05], [uc + 0.15, top - 0.22], [uc + 0.04, top - 0.3], [uc + 0.04, H + 0.16], [u1 - 0.32, H + 0.16], [u1, H + 0.32], [u1, H]]; },
  // tháp chóp cắm cờ
  flag: (uc, w, H, top) => { const b = w / 2, t = top - 0.42; return [[uc - b, H], [uc - b, H + (t - H) * 0.28], [uc - 0.035, t], [uc - 0.035, top], [uc + 0.035, top], [uc + 0.34, top - 0.1], [uc + 0.035, top - 0.2], [uc + 0.035, t], [uc + b, H + (t - H) * 0.28], [uc + b, H]]; },
  // mái vòm tròn
  dome: (u0, u1, H, top) => {
    const uc = (u0 + u1) / 2, r = (u1 - u0) / 2, pts = [[u0, H]];
    for (let k = 1; k < 12; k++) {
      if (k === 6) { pts.push([uc - 0.04, top - 0.25], [uc - 0.04, top], [uc + 0.04, top], [uc + 0.04, top - 0.25]); continue; }
      const a = Math.PI - (Math.PI * k) / 12;
      pts.push([uc + Math.cos(a) * r, H + Math.sin(a) * (top - H - 0.25)]);
    }
    pts.push([u1, H]);
    return pts;
  },
});
Object.assign(hole, {
  // lưới cửa sổ
  grid: (u0, v0, cols, rows, w, h, gu, gv) => Array.from({ length: cols * rows }, (_, k) => hole.rect(u0 + (k % cols) * (w + gu), v0 + Math.floor(k / cols) * (h + gv), w, h)),
});

// ---------- Đặt dáng người (ảnh đã tách nền) thành một khối trên tờ giấy ----------
// want: { x (chỗ muốn đứng), height, aspect }. Tìm khối nhà phía sau làm điểm neo, chỗ chân không vướng cửa
// hay lỗ khoét, đủ sâu để gấp phẳng. Trả về null nếu tờ giấy không còn chỗ (khi đó người đứng trên dải đỡ).
export function placePerson(steps, want) {
  const all = resolve(steps);
  let best = null;
  const wanted = Math.min(2.2, Math.max(1.0, want.height || 1.8));
  all.forEach((p, pi) => {
    if (p.parent >= 0) return;
    const at = Math.min(0.35, p.H - 0.2);
    if (at < 0.2) return;
    const room = (CARD.H - 0.1 - at - p.D - 0.2) / 2;
    const kids = all.filter((c) => c.parent === pi);
    // thử từ chiều cao mong muốn nhỏ dần tới 1,0 để vừa bề ngang khối nhà
    for (let hp = Math.min(wanted, room); hp >= 0.79; hp -= 0.1) {
      const W = hp * want.aspect + 0.28;
      let found = false;
      for (let x0 = p.x0 + 0.1; x0 + W <= p.x1 - 0.1 + EPS; x0 += 0.05) {
        const x1 = x0 + W;
        if (p.holes.some((h) => h.some(([u, v]) => u > x0 - 0.05 && u < x1 + 0.05 && v < at + 0.05))) continue;
        if (kids.some((c) => c.x0 < x1 + 0.1 && x0 < c.x1 + 0.1)) continue;
        found = true;
        const score = hp * 3 - Math.abs((x0 + x1) / 2 - (want.x ?? 0)) * 0.4;
        if (!best || score > best.score) {
          const D = Math.min(CARD.H - 0.1 - at - hp, p.D + hp + 0.2 + 0.3);
          best = { score, parent: pi, x0, x1, at, D, height: hp, u0: x0 + 0.14 };
        }
      }
      if (found) break;
    }
  });
  return best;
}
