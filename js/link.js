// Thiệp nằm trọn trong liên kết: dữ liệu ở sau dấu #, trình duyệt không gửi phần này lên máy chủ.
import { THEMES, LIGHTS } from './themes.js';
import { validInk } from './ink.js';
import { pack, unpack } from './pack.js';
import { cleanGuests } from './guests.js';
import { OPEN_AT } from './when.js';

const TEXT = { to: 60, cover: 60, title: 60, message: 400, signature: 60, secret: 200, friends: 800, gift: 120, openAt: 16, music: 20, lucky: 300, globeText: 60 };
export const MAX_LINK = 4000;

// Ảnh và giọng nói quá lớn cho một liên kết.
export const linkable = (card) => !card.layers.length && !card.backdrop && !card.voice && !card.giftImage && !card.memories?.length;

export async function encodeCard(card) {
  const small = { theme: card.theme, light: card.light, angle: card.angle };
  for (const k of Object.keys(TEXT)) if (card[k]) small[k] = card[k];
  if (card.ink) small.ink = card.ink;
  if (card.guests?.length) small.guests = card.guests;
  if (card.hideFigure) small.hideFigure = true;
  if (card.pro) small.pro = true;
  if (card.lixi) small.lixi = true;
  if (card.globe) small.globe = true;
  if (Object.keys(card.tweaks).length) small.tweaks = card.tweaks;
  return pack(small);
}

const num = (v, min, max, fallback) => (Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback);

// Dữ liệu từ liên kết là của người lạ: chỉ nhận trường biết trước, kẹp mọi giá trị.
export async function decodeCard(code) {
  let input;
  try { input = await unpack(code); if (!input || typeof input !== 'object') throw new Error(); } catch { throw new Error('Liên kết thiệp không đầy đủ. Hãy nhờ người gửi sao chép lại'); }
  return cleanCard(input);
}

export function cleanCard(input) {
  const theme = Object.hasOwn(THEMES, input.theme) ? input.theme : 'teacher';
  const card = { theme, light: Object.hasOwn(LIGHTS, input.light) ? input.light : 'sunset', angle: num(input.angle, 60, 125, 104), hideFigure: input.hideFigure === true, pro: input.pro === true, lixi: input.lixi === true, globe: input.globe === true, tweaks: {}, layers: [], backdrop: '', voice: '', giftImage: '', memories: [] };
  for (const [k, max] of Object.entries(TEXT)) card[k] = typeof input[k] === 'string' ? input[k].slice(0, max) : '';
  card.ink = validInk(input.ink) ? input.ink : '';
  card.guests = cleanGuests(input.guests);
  if (!OPEN_AT.test(card.openAt)) card.openAt = '';
  for (const [k, t] of Object.entries(input.tweaks && typeof input.tweaks === 'object' ? input.tweaks : {}).slice(0, 40)) {
    if (!/^\d{1,2}$/.test(k) || !t || typeof t !== 'object') continue;
    card.tweaks[k] = t.off ? { off: true } : { x: num(t.x, -4.5, 4.5, 0), z: num(t.z, 0.5, 6.5, 3), h: num(t.h, 0.3, 6, 2) };
  }
  return card;
}
