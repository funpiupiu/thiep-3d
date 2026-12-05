// Cơ học gấp giấy thật (hộp gấp – box fold) dùng chung cho thiệp 3D trên web và bản in tự cắt gấp.
//
// Thiệp mở một góc θ giữa đáy và trang sau. Mỗi hình đứng trên một "dải đỡ" gồm hai đoạn:
//   - đoạn ngang (tread) nối từ trang sau (hoặc lưng một hình phía sau) ra tới hình, ở độ cao Hs;
//   - đoạn đứng (riser) nằm sau lưng hình, chân dán xuống đáy ở độ sâu D.
// Bốn nếp gấp tạo thành hình bình hành, nên hình luôn song song với trang sau và gấp phẳng khi đóng thiệp.
// Khi đóng, hình nằm rạp về phía mép trước: chỉ gấp phẳng được nếu D + độ cao ≤ chiều sâu thiệp.
export const CARD = { W: 10, H: 7 };
const MARGIN = 0.1;
const MIN_D = 0.3;

// Hướng của trang sau khi thiệp mở θ độ (trục y lên, z từ gáy ra mép trước).
export function wallDir(deg) {
  const t = (deg * Math.PI) / 180;
  return { y: Math.sin(t), z: Math.cos(t) };
}

// Đưa một hình về vị trí gấp phẳng được: lùi về gáy, nếu vẫn không đủ thì thu nhỏ.
export function foldable({ z, h, lift = 0 }) {
  let D = Math.min(z, CARD.H - MARGIN - h - lift);
  let height = h;
  if (D < MIN_D) {
    D = Math.max(MIN_D, Math.min(z, MIN_D));
    height = Math.max(0.3, CARD.H - MARGIN - lift - D);
  }
  return { D: Math.max(MIN_D, D), h: Math.min(h, height) };
}

// Một hình (đã có dải đỡ) có chắn đường dải đỡ ở bề ngang [sx ± sw/2], độ cao Hs không:
// chắn bởi thân hình (từ chân tới đỉnh) hoặc bởi que/dải đứng phía dưới nó (từ đáy tới Hs của nó).
export function blocks(o, op, sx, sw, Hs) {
  const hit = (x, w) => sx - sw / 2 < x + w / 2 - 1e-6 && x - w / 2 < sx + sw / 2 - 1e-6;
  return (hit(o.x, o.w) && Hs >= o.lift - 1e-6 && Hs <= o.lift + o.h + 1e-6) || (hit(op.sx, op.sw) && Hs <= op.Hs + 1e-6);
}

// Chọn chỗ đặt dải đỡ cho từng hình. items: [{ x, D, h, w, lift }]
// Trả về [{ anchor: -1 (trang sau) | chỉ số hình phía sau, sx, sw, Hs }].
// Dải đỡ không được xuyên qua hình nào nằm giữa điểm neo và hình đó.
export function planSupports(items) {
  const order = items.map((it, i) => i).sort((a, b) => items[a].D - items[b].D);
  const plans = new Array(items.length);
  const overlaps = (a0, a1, b0, b1) => a0 < b1 - 1e-6 && b0 < a1 - 1e-6;
  for (const i of order) {
    const it = items[i];
    // đồ treo (đèn lồng, sao) dùng que mảnh; hình đứng dùng dải hẹp, thấp sát đáy cho kín đáo
    const thin = it.lift > 0.3;
    const sw = thin ? 0.08 : Math.max(0.2, Math.min(0.45, it.w * 0.28));
    const top = it.lift + it.h;
    const heights = (thin ? [0.15, 0.4] : [0.2, 0.32, 0.45, 0.6]).map((k) => it.lift + Math.max(0.25, Math.min(it.h * k, it.h - 0.2)));
    const xs = [0, -0.22, 0.22, -0.34, 0.34].map((k) => it.x + k * it.w);
    let best = null;
    for (const Hs of heights) {
      for (const sx of xs) {
        if (Hs > CARD.H - 0.3 || Hs > top) continue;
        // hình phía trước neo, phía sau dải: chặn nếu trùng bề ngang và dải đi qua thân hình
        const blockers = order.filter((j) => j !== i && plans[j] && items[j].D < it.D - 1e-6 && blocks(items[j], plans[j], sx, sw, Hs));
        if (!blockers.length) { best = { anchor: -1, sx, sw, Hs, thin }; break; }
        // neo vào hình chặn gần nhất (bậc nối bậc): dải bắt đầu từ lưng hình đó
        const near = blockers.reduce((a, b) => (items[b].D > items[a].D ? b : a));
        if (Hs >= items[near].lift + 0.15 && items[near].D < it.D - 0.15 && !best) best = { anchor: near, sx, sw, Hs, thin };
      }
      if (best?.anchor === -1) break;
    }
    // vẫn bị chắn: neo vào hình chắn gần nhất, ở độ cao mà cả hai hình cùng có thân
    if (!best) {
      const sx = it.x;
      const behind = order.filter((j) => j !== i && plans[j] && items[j].D < it.D - 0.15
        && overlaps(sx - sw / 2, sx + sw / 2, items[j].x - items[j].w / 2, items[j].x + items[j].w / 2));
      for (const j of behind.reverse()) {
        const lo = Math.max(it.lift + 0.25, items[j].lift + 0.15), hi = Math.min(top - 0.1, items[j].lift + items[j].h - 0.1);
        if (lo > hi) continue;
        const Hs = (lo + hi) / 2;
        const between = order.filter((k) => k !== i && k !== j && plans[k] && items[k].D > items[j].D + 1e-6 && items[k].D < it.D - 1e-6 && blocks(items[k], plans[k], sx, sw, Hs));
        if (!between.length) { best = { anchor: j, sx, sw, Hs, thin }; break; }
      }
    }
    plans[i] = best || { anchor: -1, sx: it.x, sw, Hs: it.lift + Math.max(0.3, it.h * 0.5), thin };
  }
  return plans;
}

// Độ dài các đoạn của dải đỡ khi trải phẳng để in (đơn vị thiệp): mép dán A, đoạn ngang, đoạn đứng, mép dán B.
export function stripLengths(items, plans, i, tab = 0.55) {
  const it = items[i];
  const p = plans[i];
  const from = p.anchor < 0 ? 0 : items[p.anchor].D;
  return { tabA: tab, tread: it.D - from, riser: p.Hs, tabB: tab };
}

// Toạ độ 3 điểm của dải đỡ ở góc mở θ: A trên mặt neo, C ở góc gấp, B chân trên đáy.
export function supportPoints(items, plans, i, deg) {
  const w = wallDir(deg);
  const it = items[i];
  const p = plans[i];
  const from = p.anchor < 0 ? 0 : items[p.anchor].D;
  const B = { y: 0, z: it.D };
  const C = { y: p.Hs * w.y, z: it.D + p.Hs * w.z };
  const A = { y: p.Hs * w.y, z: from + p.Hs * w.z };
  return { A, B, C };
}
