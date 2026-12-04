import { SERIF, SANS } from './art.js';

export function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

// Nạp phông trước khi vẽ chữ tiếng Việt lên canvas.
export function loadFonts() {
  const sample = 'Thiệp Việt ơ ư đ ạ ế ổ';
  return Promise.all([`700 40px ${SERIF}`, `italic 700 40px ${SERIF}`, `italic 400 40px ${SERIF}`, `400 30px ${SANS}`, `500 30px ${SANS}`]
    .map((font) => document.fonts.load(font, sample))).catch(() => {});
}

// Chuyển điều khách đã gõ ở trang chủ sang trang khác trong cùng thẻ.
const KEY = 'thiep-bat-dau';
export const handoff = {
  put(data) { try { sessionStorage.setItem(KEY, JSON.stringify(data)); } catch { /* chế độ riêng tư */ } },
  peek() { try { return JSON.parse(sessionStorage.getItem(KEY)); } catch { return null; } },
  clear() { try { sessionStorage.removeItem(KEY); } catch { /* không sao */ } },
};

export const loadBrand = () => fetch('./brand.json').then((r) => (r.ok ? r.json() : {})).catch(() => ({}));

export async function customArtUrls() {
  const get = (url) => fetch(url).then((r) => (r.ok ? r.json() : null)).catch(() => null);
  const isStatic = document.querySelector('meta[name="app-mode"]');
  const names = (await get(isStatic ? './art/index.json' : '/api/art')) || [];
  return Object.fromEntries(names.map((n) => [n, `./art/${n}.png`]));
}
