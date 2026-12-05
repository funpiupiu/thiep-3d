// Xuất Hộp Ký Ức thành một tệp HTML tự chạy: ảnh, giọng nói, phông chữ, mã xem đều nằm trong tệp.
import { BOX_MARK, cleanBox } from './hop.js';

async function grab(url, type = 'text') {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Thiếu tệp ${url}`);
  return type === 'blob' ? res.blob() : res.text();
}
const dataUrl = (blob) => new Promise((resolve, reject) => {
  const r = new FileReader();
  r.onload = () => resolve(r.result);
  r.onerror = () => reject(r.error);
  r.readAsDataURL(blob);
});
async function fonts() {
  const css = await grab('./vendor/fonts/fonts.css');
  // chỉ lấy bộ chữ Latin và tiếng Việt: tệp nhẹ hơn
  const faces = (css.match(/@font-face\s*\{[^}]*\}/g) || []).filter((f) => /-(latin|vietnamese)-/.test(f));
  const out = await Promise.all(faces.map(async (face) => {
    const file = /url\(\.\/([^)]+\.woff2)\)/.exec(face)?.[1];
    return file ? face.replace(/src:[^;]*;/, `src: url(${await dataUrl(await grab(`./vendor/fonts/${file}`, 'blob'))}) format("woff2");`) : '';
  }));
  return out.join('\n');
}
const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Bản tĩnh khi ứng dụng xem tệp không chạy JavaScript (xem trước trên iPhone, trong Zalo)
function fallback(box, site) {
  const style = '<style>#fallback{position:absolute;inset:0;min-height:100%;overflow:auto;padding:28px 20px 60px;text-align:center;background:#5c070c;color:#fff3d6;font:18px/1.7 "Be Vietnam Pro",system-ui,sans-serif}#fallback img{width:100%;max-width:520px;border-radius:10px;border:10px solid #fffaf0}#fallback h1{font:italic 700 30px/1.3 "Playfair Display",serif;margin:20px 0 8px;color:#f0c25a}#fallback p{max-width:560px;margin:12px auto;white-space:pre-line}#fallback small{display:block;margin-top:26px;font-size:14px}#fallback a{color:#f0c25a}</style>';
  const items = box.items.map((it) => `<p>${it.photo ? `<img src="${it.photo}" alt=""><br>` : ''}<b>${esc([it.caption, it.year].filter(Boolean).join(' · '))}</b><br>${esc(it.text)}<br><i>${esc(it.name)}</i></p>`).join('');
  return `${style}<div id="fallback"><h1>${esc(box.title || `Hộp ký ức gửi ${box.to}`)}</h1>${items}<h1>${esc(box.to ? `Gửi ${box.to}` : '')}</h1><p>${esc(box.letter)}</p><p><i>${esc(box.from)}</i></p><small>Đây là bản xem tĩnh. Để mở hộp 3D có nhạc và giọng nói, ${site ? `hãy lưu tệp này vào máy, mở trang <a href="${esc(site)}/hop-mo.html">${esc(site.replace(/^https:\/\//, ''))}/hop-mo.html</a> rồi chọn tệp. Hoặc ` : 'hãy '}mở tệp này bằng trình duyệt.</small></div>`;
}

export async function exportBox(input, site = '') {
  const box = cleanBox(input);
  const [js, viewerCss, hopCss, fontCss] = await Promise.all([
    grab('./vendor/hop-viewer.js').catch(() => { throw new Error('Thiếu gói trang xem hộp, hãy chạy "npm run build"'); }),
    grab('./css/viewer.css'), grab('./css/hop.css'), fonts(),
  ]);
  const data = JSON.stringify({ box }).replaceAll('<', '\\u003c');
  const title = esc(box.title || 'Hộp Ký Ức');
  return new Blob([
    `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>${title}</title><style>`,
    fontCss, viewerCss, hopCss, '</style></head><body class="hop-page">', fallback(box, /^https?:\/\//.test(site) ? site.replace(/\/+$/, '') : ''),
    '<div id="viewer"></div>', BOX_MARK, data, '</script><script>', js.replace(/<\/script/gi, '<\\/script'), '</script></body></html>',
  ], { type: 'text/html' });
}
