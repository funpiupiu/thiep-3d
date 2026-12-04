// Một mẫu thiệp, mỗi người nhận một liên kết mang đúng tên mình (chúc Tết khách hàng, họ hàng, cả lớp).
export const FREE_MANY = 3;
export const MAX_MANY = 300;

// Mỗi dòng một tên; dấu phẩy, chấm phẩy cũng tách. Bỏ trùng (không phân biệt hoa thường), tối đa MAX_MANY.
export function parseNames(text) {
  const seen = new Set();
  const out = [];
  for (const raw of String(text || '').split(/[\n,;]+/)) {
    const name = raw.replace(/\s+/g, ' ').trim().slice(0, 60);
    const key = name.toLocaleLowerCase('vi');
    if (!name || seen.has(key)) continue;
    seen.add(key);
    out.push(name);
    if (out.length >= MAX_MANY) break;
  }
  return out;
}

// Thay tên cũ trong lời chúc bằng tên mới, để "Chúc Mẹ…" thành "Chúc chị Lan…".
export function personalise(card, name) {
  const old = card.to?.trim();
  const swap = (s) => (old && typeof s === 'string' ? s.split(old).join(name) : s);
  return { ...card, to: name, cover: swap(card.cover), title: swap(card.title), message: swap(card.message) };
}

const cell = (v) => (/[",\n;]/.test(v) ? `"${v.replaceAll('"', '""')}"` : v);
// BOM để Excel đọc đúng tiếng Việt.
export const csv = (rows) => `﻿Tên,Liên kết\r\n${rows.map((r) => `${cell(r.name)},${cell(r.url)}`).join('\r\n')}\r\n`;
