// Thiệp chung: mỗi người viết lời và ký trên máy mình, gửi lại một mã. Không cần máy chủ.
import { pack, unpack } from './pack.js';
import { validInk } from './ink.js';

export const MAX_GUESTS = 20;
export const GUEST_INK = 400;
const LIMIT = { name: 40, text: 160 };
// bỏ ký tự điều khiển và ký tự đảo chiều chữ
const line = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f\u200e\u200f\u202a-\u202e\u2066-\u2069]+/g, ' ').trim().slice(0, max) : '');

export function cleanGuest(g) {
  const out = { name: line(g?.name, LIMIT.name), text: line(g?.text, LIMIT.text), ink: validInk(g?.ink) && g.ink.length <= GUEST_INK ? g.ink : '' };
  return out.name && (out.text || out.ink) ? out : null;
}
export const cleanGuests = (list) => (Array.isArray(list) ? list.slice(0, MAX_GUESTS).map(cleanGuest).filter(Boolean) : []);

export const encodeInvite = ({ to, from, theme }) => pack({ to: line(to, 60), from: line(from, 60), theme });
export async function decodeInvite(code) {
  try {
    const v = await unpack(code, 2000);
    return { to: line(v?.to, 60), from: line(v?.from, 60), theme: line(v?.theme, 20) };
  } catch { throw new Error('Liên kết mời ký không đầy đủ. Hãy nhờ người tổ chức gửi lại'); }
}

export async function encodeGuest(guest) {
  const clean = cleanGuest(guest);
  if (!clean) throw new Error('Hãy ghi tên và viết lời chúc hoặc ký tên');
  return `KY1.${await pack(clean)}`;
}

// Nhặt mọi lời ký trong đoạn chữ dán vào (nhiều tin nhắn cùng lúc cũng được).
export async function readGuests(text) {
  const found = [];
  let broken = 0;
  for (const [, code] of String(text).slice(0, 200000).matchAll(/KY1\.([A-Za-z0-9_-]{8,4000})/g)) {
    try {
      const g = cleanGuest(await unpack(code, 4000));
      if (g) found.push(g); else broken++;
    } catch { broken++; }
  }
  return { found, broken };
}

const same = (a, b) => a.name === b.name && a.text === b.text && a.ink === b.ink;
export function addGuests(list, found) {
  const out = [...list];
  let added = 0;
  for (const g of found) {
    if (out.length >= MAX_GUESTS) break;
    if (out.some((o) => same(o, g))) continue;
    out.push(g);
    added++;
  }
  return { list: out, added };
}

// Tên để thả đèn trời: người ký chung, rồi các dòng "Tên: lời".
export function guestNames(card) {
  const lines = (card.friends || '').split('\n').map((l) => /^\s*([^:]{1,40}):/.exec(l)?.[1].trim()).filter(Boolean);
  return [...new Set([...(card.guests || []).map((g) => g.name), ...lines])].slice(0, 24);
}
