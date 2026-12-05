// Bản in thiệp giấy 3D tự cắt gấp: cùng một thiết kế với thiệp 3D trên web.
// Trang 1: đế thiệp (trang sau + đáy), có ô đánh dấu chỗ dán. Các trang sau: hình để cắt và dải đỡ để gấp.
// Một đơn vị thiệp = S mm. Thiệp gấp lại cỡ 18,5 × 13 cm, in vừa giấy A4 dọc.
import { CARD } from './paper.js';
import { qrSvg } from './qr.js';

export const S = 18.5;
const PAGE = { w: 210, h: 297 };
const TAB = 10;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const mm = (v) => Math.round(v * 100) / 100;
const cm = (units) => (units * S / 10).toFixed(1).replace('.', ',');

// Hình kèm viền cắt màu xám bao quanh, cách mép hình một chút.
export function outlined(source, doc = document) {
  const pad = Math.round(Math.max(source.width, source.height) * 0.012) + 4;
  const make = (w, h) => Object.assign(doc.createElement('canvas'), { width: w, height: h });
  const out = make(source.width + pad * 2, source.height + pad * 2);
  const g = out.getContext('2d');
  const blob = (r, color) => {
    const c = make(out.width, out.height);
    const k = c.getContext('2d');
    for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; k.drawImage(source, pad + Math.cos(a) * r, pad + Math.sin(a) * r); }
    k.globalCompositeOperation = 'source-in';
    k.fillStyle = color;
    k.fillRect(0, 0, c.width, c.height);
    return c;
  };
  g.drawImage(blob(pad - 1, '#8a8a8a'), 0, 0);
  g.drawImage(blob(pad - 3, '#ffffff'), 0, 0);
  g.drawImage(source, pad, pad);
  return { canvas: out, pad };
}

// Xếp các khối chữ nhật vào nhiều trang (xếp theo hàng).
export function pack(boxes, width, height, gap = 6) {
  const pages = [[]];
  let x = 0, y = 0, row = 0;
  for (const b of [...boxes].sort((p, q) => q.h - p.h)) {
    if (x > 0 && x + b.w > width) { x = 0; y += row + gap; row = 0; }
    if (y > 0 && y + b.h > height) { pages.push([]); x = 0; y = 0; row = 0; }
    pages.at(-1).push({ ...b, x, y });
    x += b.w + gap;
    row = Math.max(row, b.h);
  }
  return pages;
}

// Chiều dài từng đoạn của dải đỡ khi in (mm). Dải quá hẹp sẽ khó gấp nên tối thiểu 8 mm (que treo 6 mm).
export function stripMm(item, items) {
  const p = item.plan;
  const from = p.anchor < 0 ? 0 : items[p.anchor].D;
  return { width: p.thin ? 6 : Math.max(8, p.sw * S), tread: (item.D - from) * S, riser: p.Hs * S, tab: TAB };
}

function stripSvg(n, item, items, label) {
  const { width, tread, riser, tab } = stripMm(item, items);
  const L = tab * 2 + tread + riser;
  const lift = item.lift * S;
  const p = item.plan;
  const anchor = p.anchor < 0 ? 'trang sau' : `hình ${p.anchor + 1}`;
  const folds = [tab, tab + tread, tab + tread + riser];
  return {
    w: Math.max(L, 78), h: width + 9,
    svg: (x, y) => `<g transform="translate(${mm(x)} ${mm(y)})">
      <rect x="0" y="0" width="${mm(tab)}" height="${mm(width)}" class="glue"/><rect x="${mm(L - tab)}" y="0" width="${mm(tab)}" height="${mm(width)}" class="glue"/>
      <rect x="0" y="0" width="${mm(L)}" height="${mm(width)}" class="cut"/>
      ${folds.map((f) => `<line x1="${mm(f)}" y1="0" x2="${mm(f)}" y2="${mm(width)}" class="fold"/>`).join('')}
      ${lift > 1 ? `<line x1="${mm(L - tab - lift)}" y1="0" x2="${mm(L - tab - lift)}" y2="${mm(width)}" class="mark"/>` : ''}
      <text x="${mm(tab / 2)}" y="${mm(width / 2 + 1.2)}" class="tiny" text-anchor="middle">A</text>
      <text x="${mm(L - tab / 2)}" y="${mm(width / 2 + 1.2)}" class="tiny" text-anchor="middle">B</text>
      <text x="${mm(tab + tread / 2)}" y="${mm(width / 2 + 1.2)}" class="tiny" text-anchor="middle">${n}</text>
      <text x="0" y="${mm(width + 5)}" class="small">Dải ${n}${label ? ` (${esc(label)})` : ''}: A dán vào ${anchor}, B dán xuống đáy</text>
    </g>`,
  };
}

function platformSvg(n, pl) {
  const width = pl.w * S, tread = pl.zf * S, riser = pl.h * S, tab = TAB, L = tab * 2 + tread + riser;
  return {
    w: Math.max(L, 110), h: width + 9,
    svg: (x, y) => `<g transform="translate(${mm(x)} ${mm(y)})">
      <rect x="${mm(tab)}" y="0" width="${mm(tread + riser)}" height="${mm(width)}" fill="${pl.color}" opacity=".85"/>
      <rect x="0" y="0" width="${mm(tab)}" height="${mm(width)}" class="glue"/><rect x="${mm(L - tab)}" y="0" width="${mm(tab)}" height="${mm(width)}" class="glue"/>
      <rect x="0" y="0" width="${mm(L)}" height="${mm(width)}" class="cut"/>
      ${[tab, tab + tread, tab + tread + riser].map((f) => `<line x1="${mm(f)}" y1="0" x2="${mm(f)}" y2="${mm(width)}" class="fold"/>`).join('')}
      <text x="0" y="${mm(width + 5)}" class="small">Bậc ${n}: A dán vào trang sau, B dán xuống đáy (mặt màu quay ra ngoài)</text>
    </g>`,
  };
}

// data: kết quả stage.paperPrint(); images: { wall, floor, pieces[] } là dataURL đã chuẩn bị sẵn.
export function kirigamiHtml(card, data, images, { link = '', fonts = '', brand = {}, sample = false } = {}) {
  const cardW = CARD.W * S, cardH = CARD.H * S;
  const x0 = (PAGE.w - cardW) / 2;
  const fold = PAGE.h / 2;
  const X = (x) => x0 + (x + CARD.W / 2) * S;
  const items = data.items;

  // ---------- Trang 1: đế thiệp ----------
  const marks = [];
  items.forEach((it, i) => {
    const p = it.plan;
    const n = i + 1;
    const sw = p.thin ? 6 : Math.max(8, p.sw * S);
    const sx = X(p.sx) - sw / 2;
    // chân dải (B) và chỗ đặt chân hình trên đáy
    const footY = fold + it.D * S;
    const backTab = it.D * S > TAB + 1;
    marks.push(`<rect x="${mm(sx)}" y="${mm(backTab ? footY - TAB : footY)}" width="${mm(sw)}" height="${TAB}" class="spot"/>`);
    marks.push(`<line x1="${mm(Math.max(x0, X(it.x - it.w / 2)))}" y1="${mm(footY)}" x2="${mm(Math.min(x0 + cardW, X(it.x + it.w / 2)))}" y2="${mm(footY)}" class="base"/>`);
    marks.push(`<text x="${mm(sx + sw / 2)}" y="${mm(backTab ? footY - TAB / 2 + 1.3 : footY + TAB / 2 + 1.3)}" class="num" text-anchor="middle">${n}B</text>`);
    if (p.anchor < 0) {
      const topY = fold - p.Hs * S;
      const up = p.Hs * S < TAB + 1;
      marks.push(`<rect x="${mm(sx)}" y="${mm(up ? topY - TAB : topY)}" width="${mm(sw)}" height="${TAB}" class="spot"/>`);
      marks.push(`<text x="${mm(sx + sw / 2)}" y="${mm(up ? topY - TAB / 2 + 1.3 : topY + TAB / 2 + 1.3)}" class="num" text-anchor="middle">${n}A</text>`);
    }
  });
  data.platforms.forEach((pl, i) => {
    const n = `T${i + 1}`;
    const left = X(pl.x - pl.w / 2), w = pl.w * S;
    marks.push(`<rect x="${mm(left)}" y="${mm(fold - pl.h * S - (pl.h * S < TAB + 1 ? TAB : 0))}" width="${mm(w)}" height="${TAB}" class="spot"/><text x="${mm(left + 4)}" y="${mm(fold - pl.h * S + 4)}" class="num">${n}A</text>`);
    marks.push(`<rect x="${mm(left)}" y="${mm(fold + pl.zf * S - (pl.zf * S > TAB + 1 ? TAB : 0))}" width="${mm(w)}" height="${TAB}" class="spot"/><text x="${mm(left + 4)}" y="${mm(fold + pl.zf * S - 3)}" class="num">${n}B</text>`);
  });
  const base = `<section class="page"><svg viewBox="0 0 ${PAGE.w} ${PAGE.h}" width="${PAGE.w}mm" height="${PAGE.h}mm">
    <text x="${x0}" y="${mm(fold - cardH - 5)}" class="h">Trang 1 · Đế thiệp: cắt theo viền ngoài, gấp đôi theo nét giữa, mặt in vào trong</text>
    <image href="${images.wall}" x="${mm(x0)}" y="${mm(fold - cardH)}" width="${mm(cardW)}" height="${mm(cardH)}" preserveAspectRatio="none"/>
    <image href="${images.floor}" x="${mm(x0)}" y="${mm(fold)}" width="${mm(cardW)}" height="${mm(cardH)}" preserveAspectRatio="none"/>
    ${marks.join('\n')}
    <rect x="${mm(x0)}" y="${mm(fold - cardH)}" width="${mm(cardW)}" height="${mm(cardH * 2)}" class="cut"/>
    <line x1="${mm(x0 - 6)}" y1="${fold}" x2="${mm(x0 + cardW + 6)}" y2="${fold}" class="fold"/>
    <text x="${mm(x0)}" y="${mm(fold + cardH + 6)}" class="small">Ô nét đứt số "nB": chỗ dán chân dải đỡ. Vạch đậm: chỗ đặt chân hình. Ô "nA": đầu dải dán vào trang sau.</text>
  </svg></section>`;

  // ---------- Các trang hình và dải đỡ ----------
  const boxes = [];
  items.forEach((it, i) => {
    const img = images.pieces[i];
    const w = (it.w + img.padUnits * 2) * S, h = (it.h + img.padUnits * 2) * S;
    boxes.push({ w, h: h + 6, svg: (x, y) => `<g transform="translate(${mm(x)} ${mm(y)})"><image href="${img.url}" x="0" y="0" width="${mm(w)}" height="${mm(h)}"/><circle cx="5" cy="${mm(h + 1)}" r="4" class="badge"/><text x="5" y="${mm(h + 2.4)}" class="badgeText" text-anchor="middle">${i + 1}</text></g>` });
  });
  items.forEach((it, i) => boxes.push(stripSvg(i + 1, it, items, it.label)));
  data.platforms.forEach((pl, i) => boxes.push(platformSvg(`T${i + 1}`, pl)));
  const inner = { w: PAGE.w - 20, h: PAGE.h - 30 };
  const pages = pack(boxes, inner.w, inner.h).map((list, k, all) => `<section class="page"><svg viewBox="0 0 ${PAGE.w} ${PAGE.h}" width="${PAGE.w}mm" height="${PAGE.h}mm">
    <text x="10" y="14" class="h">Trang ${k + 2} · Hình và dải đỡ${all.length > 1 ? ` (${k + 1}/${all.length})` : ''}: cắt theo viền xám, gấp theo nét đứt</text>
    ${list.map((b) => b.svg(10 + b.x, 20 + b.y)).join('\n')}
  </svg></section>`);

  // ---------- Trang hướng dẫn ----------
  let qr = '';
  if (link) { try { qr = qrSvg(link, { colour: '#1d1410' }); } catch { qr = ''; } }
  const rows = items.map((it, i) => {
    const p = it.plan;
    const where = p.anchor < 0 ? `ô ${i + 1}A trên trang sau` : `mặt trước hình ${p.anchor + 1}, cao ${cm(p.Hs - items[p.anchor].lift)} cm tính từ chân hình`;
    return `<tr><td>${i + 1}</td><td><img src="${images.pieces[i].url}" alt="" style="height:13mm;max-width:24mm;object-fit:contain"></td><td>Dán đầu A vào ${where}; đầu B vào ô ${i + 1}B trên đáy. Dán hình ${i + 1} lên đoạn đứng của dải${it.lift > 0.05 ? ', chân hình ở vạch đỏ' : ', chân hình chạm đáy'}.</td></tr>`;
  }).join('');
  const guide = `<section class="page guide">
    <h1>Thiệp giấy 3D tự gấp · ${esc(card.cover || card.title || '')}</h1>
    <p>Bản in này dựng đúng tấm thiệp 3D trên web theo cơ học gấp giấy thật: mỗi hình đứng trên một dải đỡ gấp hình hộp, luôn song song với trang sau, và nằm rạp khi gấp thiệp lại.</p>
    <ol>
      <li>In <b>tỉ lệ 100%</b>, khổ A4, giấy dày 160–230 g/m². Đế thiệp (trang 1) nên dùng giấy dày nhất.</li>
      <li>Cắt đế thiệp theo viền ngoài, gấp đôi theo nét đứt giữa, mặt in vào trong.</li>
      <li>Cắt từng hình theo <b>viền xám</b>, cắt các dải đỡ theo viền liền. Miết các nét đứt thật kỹ (dùng thước và bút hết mực).</li>
      <li>Gấp mỗi dải thành hình chữ Z như hình vẽ: đầu A, đoạn ngang, đoạn đứng, đầu B.</li>
      <li>Dán theo thứ tự số tăng dần (hình phía sau trước) theo bảng dưới.</li>
      <li>Mở thiệp chừng 90°, chỉnh nhẹ cho các dải thẳng rồi để keo khô. Gấp lại: mọi hình nằm rạp vào trong.</li>
    </ol>
    <svg class="diagram" viewBox="0 0 120 70" width="80mm" height="47mm">
      <line x1="10" y1="60" x2="110" y2="60" class="base"/><line x1="10" y1="60" x2="10" y2="5" class="base"/>
      <polyline points="10,25 70,25 70,60" class="strip"/><rect x="66" y="12" width="12" height="48" class="figure"/>
      <text x="13" y="21" class="tiny">A</text><text x="35" y="22" class="tiny">đoạn ngang</text><text x="80" y="45" class="tiny">đoạn đứng + hình</text><text x="72" y="67" class="tiny">B</text>
      <text x="2" y="40" class="tiny" transform="rotate(-90 4 40)">trang sau</text><text x="40" y="68" class="tiny">đáy</text>
    </svg>
    <table><tr><th>Số</th><th>Hình</th><th>Cách dán</th></tr>${rows}${data.platforms.map((pl, i) => `<tr><td>T${i + 1}</td><td>Bậc thềm</td><td>Dán A vào ô T${i + 1}A trên trang sau, B vào ô T${i + 1}B trên đáy, mặt màu quay ra.</td></tr>`).join('')}</table>
    ${qr ? `<div class="tag"><div class="qr">${qr}</div><p>Cắt thẻ này dán mặt ngoài thiệp. Quét để mở bản 3D có nhạc${card.voice ? ' và giọng nói' : ''}.</p></div>` : ''}
    ${brand.showCredit && brand.credit ? `<p class="credit">${esc(brand.credit)}</p>` : ''}
  </section>`;

  const stamp = sample ? '<div class="sample">Bản xem thử · Gói Trọn Vẹn để in bản sạch</div>' : '';
  return `<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Thiệp giấy 3D tự gấp</title><style>${fonts}
    @page { size: A4; margin: 0; }
    * { box-sizing: border-box; margin: 0; }
    body { font-family: "Be Vietnam Pro", system-ui, sans-serif; color: #2c2220; background: #e9e4dc; }
    .page { position: relative; width: 210mm; height: 297mm; margin: 0 auto 8mm; background: #fff; overflow: hidden; page-break-after: always; break-after: page; }
    .page svg { display: block; }
    .cut { fill: none; stroke: #555; stroke-width: .3; }
    .fold { stroke: #b0322e; stroke-width: .35; stroke-dasharray: 2 1.4; }
    .glue { fill: #e9e4dc; }
    .mark { stroke: #d42a2a; stroke-width: .5; }
    .spot { fill: rgba(255,255,255,.55); stroke: #b0322e; stroke-width: .35; stroke-dasharray: 1.2 .8; }
    .base { stroke: #2c2220; stroke-width: .7; }
    .num { font-size: 3.2px; font-weight: 700; fill: #b0322e; }
    .h { font-size: 4.2px; font-weight: 700; fill: #2c2220; }
    .small { font-size: 3px; fill: #4a3a2c; }
    .tiny { font-size: 2.6px; fill: #4a3a2c; }
    .badge { fill: #b0322e; } .badgeText { font-size: 4px; font-weight: 700; fill: #fff; }
    .strip { fill: none; stroke: #b0322e; stroke-width: 1.4; } .figure { fill: #f4c98a; stroke: #4a3a2c; stroke-width: .4; }
    .guide { padding: 16mm 16mm; height: auto; min-height: 297mm; overflow: visible; }
    .guide tr { break-inside: avoid; }
    .guide h1 { font: italic 700 22px "Playfair Display", serif; margin-bottom: 4mm; }
    .guide p, .guide li { font-size: 12.5px; line-height: 1.55; }
    .guide ol { margin: 4mm 0 4mm 5mm; }
    .guide table { width: 100%; border-collapse: collapse; margin-top: 4mm; font-size: 11.5px; }
    .guide th, .guide td { border: 1px solid #d8cfc2; padding: 4px 6px; text-align: left; vertical-align: top; }
    .guide .diagram { display: block; margin: 2mm 0; }
    .tag { display: flex; gap: 5mm; align-items: center; margin-top: 6mm; width: 95mm; padding: 4mm; border: 1px dashed #777; border-radius: 3mm; }
    .tag .qr { width: 30mm; flex: none; } .tag .qr svg { width: 100%; height: auto; display: block; } .tag p { font-size: 11px; }
    .credit { margin-top: 5mm; font-size: 10px; opacity: .7; }
    .sample { position: fixed; inset: 0; display: grid; place-items: center; pointer-events: none; font: 700 34px "Be Vietnam Pro", sans-serif; color: rgba(176,50,46,.16); transform: rotate(-30deg); white-space: nowrap; }
    @media print { body { background: none; } .page { margin: 0; } .sample { position: fixed; } }
  </style></head><body>${stamp}${base}${pages.join('')}${guide}</body></html>`;
}

// ---------- Kirigami một tờ: một tờ cắt (nét cắt, gấp lõm, gấp lồi), một tấm lót màu ----------
// data.kiri: { all (khối đã tính), wallHoles, sky, ground, paper }; images: { sheet, backWall, backFloor } dạng dataURL.
export function kiriSheetHtml(card, data, images, { link = '', fonts = '', brand = {}, sample = false, lines } = {}) {
  const k = data.kiri;
  const cardW = CARD.W * S, cardH = CARD.H * S;
  const x0 = (PAGE.w - cardW) / 2;
  const fold = PAGE.h / 2;
  const X = (x) => x0 + (x + CARD.W / 2) * S;
  const Y = (s) => fold - s * S;
  const path = (pts) => pts.map(([x, s], i) => `${i ? 'L' : 'M'}${mm(X(x))} ${mm(Y(s))}`).join(' ');
  // phần giấy sẽ dựng thành khối để trắng; phần còn lại in màu trời và màu đáy
  const white = k.all.map((st) => {
    const sA = st.parent < 0 ? st.H : -k.all[st.parent].D + st.at;
    return `<rect x="${mm(X(st.x0))}" y="${mm(Y(sA))}" width="${mm((st.x1 - st.x0) * S)}" height="${mm((sA + st.D) * S)}" fill="${k.paper}"/>`;
  }).join('');
  // tranh màu của từng khối, đặt đúng chỗ trên tờ trải phẳng: đoạn ngang trước, thân (kèm mái) đè lên
  const paints = k.all.map((st, i) => {
    const sA = st.parent < 0 ? st.H : -k.all[st.parent].D + st.at;
    const sC = sA - st.L;
    const w = (st.x1 - st.x0) * S;
    return `<image href="${images.paints[i].tread}" x="${mm(X(st.x0))}" y="${mm(Y(sA))}" width="${mm(w)}" height="${mm(st.L * S)}" preserveAspectRatio="none"/>`
      + `<image href="${images.paints[i].riser}" x="${mm(X(st.x0))}" y="${mm(Y(-st.D + st.top))}" width="${mm(w)}" height="${mm(st.top * S)}" preserveAspectRatio="none"/>`;
  }).join('');
  const holes = [...k.all.flatMap((st) => st.holes.map((h) => h.map(([u, v]) => [u, -st.D + v]))), ...(k.wallHoles || [])]
    .map((h) => `<path d="${path(h)} Z" class="gone"/>`).join('');
  const stroke = (list, cls) => list.map((p) => `<path d="${path(p)}" class="${cls}"/>`).join('');
  const sheet = `<section class="page"><svg viewBox="0 0 ${PAGE.w} ${PAGE.h}" width="${PAGE.w}mm" height="${PAGE.h}mm">
    <text x="${x0}" y="${mm(fold - cardH - 5)}" class="h">Trang 1 · Tờ cắt: cắt các nét liền, gấp theo nét đứt. Không cần dán hình rời</text>
    <image href="${images.sheet}" x="${mm(x0)}" y="${mm(fold - cardH)}" width="${mm(cardW)}" height="${mm(cardH)}" preserveAspectRatio="none"/>
    <g transform="translate(0 ${mm(fold + cardH)}) scale(1 -1)"><image href="${images.ground}" x="${mm(x0)}" y="0" width="${mm(cardW)}" height="${mm(cardH)}" preserveAspectRatio="none"/></g>
    ${white}${paints}${holes}
    <rect x="${mm(x0)}" y="${mm(fold - cardH)}" width="${mm(cardW)}" height="${mm(cardH * 2)}" class="edge"/>
    ${stroke(lines.cut, 'kcut under')}${stroke(lines.cut, 'kcut')}
    ${stroke(lines.valley, 'kvalley under')}${stroke(lines.valley, 'kvalley')}
    ${stroke(lines.mountain, 'kmountain under')}${stroke(lines.mountain, 'kmountain')}
    <g transform="translate(${mm(x0)} ${mm(fold + cardH + 7)})">
      <line x1="0" y1="0" x2="12" y2="0" class="kcut"/><text x="14" y="1" class="small">cắt</text>
      <line x1="30" y1="0" x2="42" y2="0" class="kvalley"/><text x="44" y="1" class="small">gấp lõm (gấp vào trong)</text>
      <line x1="95" y1="0" x2="107" y2="0" class="kmountain"/><text x="109" y="1" class="small">gấp lồi (gấp ra ngoài)</text>
    </g>
  </svg></section>`;
  const back = `<section class="page"><svg viewBox="0 0 ${PAGE.w} ${PAGE.h}" width="${PAGE.w}mm" height="${PAGE.h}mm">
    <text x="${x0}" y="${mm(fold - cardH - 5)}" class="h">Trang 2 · Tấm lót: cắt theo viền, gấp đôi, dán phía sau tờ cắt</text>
    <image href="${images.backWall}" x="${mm(x0)}" y="${mm(fold - cardH)}" width="${mm(cardW)}" height="${mm(cardH)}" preserveAspectRatio="none"/>
    <image href="${images.backFloor}" x="${mm(x0)}" y="${fold}" width="${mm(cardW)}" height="${mm(cardH)}" preserveAspectRatio="none"/>
    <rect x="${mm(x0)}" y="${mm(fold - cardH)}" width="${mm(cardW)}" height="${mm(cardH * 2)}" class="cut"/>
    <line x1="${mm(x0 - 6)}" y1="${fold}" x2="${mm(x0 + cardW + 6)}" y2="${fold}" class="fold"/>
    <text x="${mm(x0)}" y="${mm(fold + cardH + 7)}" class="small">Màu tấm lót hiện ra qua cửa sổ, ngôi sao và các ô trống sau mỗi khối, như có đèn sáng phía sau.</text>
  </svg></section>`;
  let qr = '';
  if (link) { try { qr = qrSvg(link, { colour: '#1d1410' }); } catch { qr = ''; } }
  const guide = `<section class="page guide">
    <h1>Thiệp kirigami một tờ · ${esc(card.cover || card.title || '')}</h1>
    <p>Cả cảnh được cắt và gấp từ <b>một tờ giấy</b>, không dán hình rời: mỗi khối là một dải hộp gấp xẻ ra từ chính tờ giấy, mái và chóp được khoét từ đoạn ngang. Mở thiệp ra là cảnh tự dựng lên, gấp lại là nằm phẳng.</p>
    <ol>
      <li>In <b>tỉ lệ 100%</b> trên giấy A4 dày 160–200 g/m² (tờ cắt) và giấy thường hoặc giấy màu (tấm lót).</li>
      <li>Đặt tờ cắt lên tấm kê, cắt mọi <b>nét liền</b> bằng dao rọc giấy và thước. Khoét bỏ các ô cửa sổ, ngôi sao. Không cắt các nét đứt.</li>
      <li>Miết các nét gấp bằng bút hết mực. Cắt tờ theo viền ngoài.</li>
      <li>Gấp đôi tờ theo nét lõm ở giữa, rồi nhẹ tay đẩy từng khối ra phía trước: nét lõm gấp vào, nét lồi gấp ra. Bắt đầu từ khối giữa, sau đó tới các khối hai bên và khối nhỏ phía trước.</li>
      <li>Gấp phẳng, ép dưới sách vài phút cho nếp gấp vào nếp.</li>
      <li>Cắt tấm lót, gấp đôi, dán lên mặt sau tờ cắt. Chỉ phết keo ở viền ngoài, tránh phần sau các khối.</li>
    </ol>
    <svg class="diagram" viewBox="0 0 140 70" width="92mm" height="46mm">
      <line x1="10" y1="60" x2="130" y2="60" class="base"/><line x1="10" y1="60" x2="10" y2="5" class="base"/>
      <polyline points="10,28 60,28 60,60" class="strip"/>
      <text x="20" y="25" class="tiny">đoạn ngang (nét lõm ở trang sau)</text><text x="62" y="27" class="tiny">nét lồi ở góc</text><text x="62" y="45" class="tiny">thân khối</text><text x="58" y="67" class="tiny">nét lõm ở đáy</text>
    </svg>
    <p>Mẹo: giấy càng dày, khối càng đứng vững. Nếu một khối bị kẹt khi gấp, kiểm tra xem đã cắt hết hai nét liền hai bên khối chưa.</p>
    ${qr ? `<div class="tag"><div class="qr">${qr}</div><p>Cắt thẻ này dán mặt ngoài thiệp. Quét để mở bản 3D có nhạc${card.voice ? ' và giọng nói' : ''}.</p></div>` : ''}
    ${brand.showCredit && brand.credit ? `<p class="credit">${esc(brand.credit)}</p>` : ''}
  </section>`;
  const html = kirigamiHtml(card, { items: [], platforms: [] }, { wall: '', floor: '', pieces: [] }, { fonts, brand, sample });
  return html.replace(/<body>[\s\S]*<\/body>/, `<body>${sample ? '<div class="sample">Bản xem thử · Gói Trọn Vẹn để in bản sạch</div>' : ''}${sheet}${back}${guide}</body>`)
    .replace('</style>', `.edge { fill: none; stroke: #222; stroke-width: .35; }
    .gone { fill: rgba(255,255,255,.55); }
    .under { stroke: #fff !important; stroke-width: .9 !important; stroke-dasharray: none !important; opacity: .7; }
    .kcut { fill: none; stroke: #1d1410; stroke-width: .35; }
    .kvalley { fill: none; stroke: #c0302a; stroke-width: .4; stroke-dasharray: 2 1.2; }
    .kmountain { fill: none; stroke: #1f5aa8; stroke-width: .4; stroke-dasharray: 3 1 .6 1; }
  </style>`);
}
