// Thiệp nằm trọn trong liên kết: dữ liệu ở sau dấu #, trình duyệt không gửi phần này lên máy chủ.
import { THEMES, LIGHTS } from './themes.js';
import { validInk } from './ink.js';

const TEXT = { to: 60, cover: 60, title: 60, message: 400, signature: 60, secret: 200, friends: 800, gift: 120, openAt: 10, music: 20 };
export const MAX_LINK = 4000;

// Ảnh và giọng nói quá lớn cho một liên kết.
export const linkable = (card) => !card.layers.length && !card.backdrop && !card.voice && !card.giftImage && !card.memories?.length;

async function pipe(bytes, stream) {
  return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
}

export async function encodeCard(card) {
  const small = { theme: card.theme, light: card.light, angle: card.angle };
  for (const k of Object.keys(TEXT)) if (card[k]) small[k] = card[k];
  if (card.ink) small.ink = card.ink;
  if (card.hideFigure) small.hideFigure = true;
  if (Object.keys(card.tweaks).length) small.tweaks = card.tweaks;
  const bytes = await pipe(new TextEncoder().encode(JSON.stringify(small)), new CompressionStream('deflate-raw'));
  return btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}

const num = (v, min, max, fallback) => (Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback);

// Dữ liệu từ liên kết là của người lạ: chỉ nhận trường biết trước, kẹp mọi giá trị.
export async function decodeCard(code) {
  let input;
  try {
    const bytes = Uint8Array.from(atob(code.replaceAll('-', '+').replaceAll('_', '/')), (c) => c.charCodeAt(0));
    const raw = await pipe(bytes, new DecompressionStream('deflate-raw'));
    if (raw.length > 20000) throw new Error();
    input = JSON.parse(new TextDecoder().decode(raw));
  } catch { throw new Error('Liên kết thiệp không đầy đủ. Hãy nhờ người gửi sao chép lại'); }
  const theme = Object.hasOwn(THEMES, input?.theme) ? input.theme : 'teacher';
  const card = { theme, light: Object.hasOwn(LIGHTS, input.light) ? input.light : 'sunset', angle: num(input.angle, 60, 125, 104), hideFigure: input.hideFigure === true, tweaks: {}, layers: [], backdrop: '', voice: '', giftImage: '', memories: [] };
  for (const [k, max] of Object.entries(TEXT)) card[k] = typeof input[k] === 'string' ? input[k].slice(0, max) : '';
  card.ink = validInk(input.ink) ? input.ink : '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(card.openAt)) card.openAt = '';
  for (const [k, t] of Object.entries(input.tweaks && typeof input.tweaks === 'object' ? input.tweaks : {}).slice(0, 40)) {
    if (!/^\d{1,2}$/.test(k) || !t || typeof t !== 'object') continue;
    card.tweaks[k] = t.off ? { off: true } : { x: num(t.x, -4.5, 4.5, 0), z: num(t.z, 0.5, 6.5, 3), h: num(t.h, 0.3, 6, 2) };
  }
  return card;
}
