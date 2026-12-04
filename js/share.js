// Xuất thiệp thành một tệp HTML tự chạy, và quay video.
import { validInk, inkBox, inkPaths } from './ink.js';
import { THEMES } from './themes.js';
import { customArtUrls, loadBrand } from './util.js';
import { setMusic, musicStream, isPlaying } from './music.js';

async function grab(url, type = 'text') {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Thiếu tệp ${url}`);
  return type === 'blob' ? res.blob() : res.text();
}

function toDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

const inline = async (src) => (src.startsWith('data:') ? src : toDataUrl(await grab(src, 'blob')));

async function inlineFonts() {
  const css = await grab('./vendor/fonts/fonts.css');
  const faces = css.match(/@font-face\s*\{[^}]*\}/g) || [];
  const out = await Promise.all(faces.map(async (face) => {
    const file = /url\(\.\/([^)]+\.woff2)\)/.exec(face)?.[1];
    if (!file) return '';
    const data = await inline(`./vendor/fonts/${file}`);
    return face.replace(/src:[^;]*;/, `src: url(${data}) format("woff2");`);
  }));
  return out.join('\n');
}

const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Bản tĩnh: hiện khi ứng dụng xem tệp không chạy JavaScript (ví dụ xem trước trên iPhone).
function fallback(card, poster, memories, site) {
  const locked = card.openAt && new Date(`${card.openAt}T00:00:00`) > new Date();
  const style = '<style>#fallback{position:absolute;inset:0;min-height:100%;overflow:auto;padding:28px 20px 60px;text-align:center;background:#f6ecdc;color:#3d2c1e;font:18px/1.7 "Be Vietnam Pro",system-ui,sans-serif}#fallback img{width:100%;max-width:720px;border-radius:14px}#fallback h1{font:italic 700 30px/1.3 "Playfair Display",serif;margin:20px 0 8px}#fallback p{max-width:560px;margin:12px auto;white-space:pre-line}#fallback small{display:block;margin-top:26px;font-size:14px}</style>';
  const body = locked
    ? `<h1>${esc(card.to ? `${card.to} ơi, chờ một chút nhé` : 'Chờ một chút nhé')}</h1><p>Thiệp sẽ mở vào ngày ${esc(card.openAt.split('-').reverse().join('/'))}.</p>`
    : `${poster ? `<img src="${poster}" alt="">` : ''}<h1>${esc(card.title)}</h1><p>${esc(card.message)}</p>${validInk(card.ink) ? `<svg viewBox="${inkBox(card.ink)}" width="200" style="fill:none;stroke:#5a1f2c;stroke-width:2.4;stroke-linecap:round">${inkPaths(card.ink).map((d) => `<path d="${d}"/>`).join('')}</svg>` : ''}<p><i>${esc(card.signature)}</i></p>${(card.guests || []).map((g) => `<p>${esc(g.text)}<br><i>${esc(g.name)}</i></p>`).join('')}${memories.map((m) => `<p><img src="${m.src}" alt=""><i>${esc(m.caption)}</i></p>`).join('')}`;
  return `${style}<div id="fallback">${body}<small>Đây là bản xem tĩnh. Để thấy thiệp 3D chuyển động, ${site ? `hãy lưu tệp này vào máy, mở trang <a href="${esc(site)}/mo.html">${esc(site.replace(/^https:\/\//, ''))}/mo.html</a> rồi chọn tệp. Hoặc ` : 'hãy '}mở tệp này bằng trình duyệt trên máy tính.</small></div>`;
}

export async function exportHtml(card, poster = '', site = '') {
  const [js, css, fonts, art] = await Promise.all([
    grab('./vendor/viewer.js').catch(() => { throw new Error('Thiếu gói trang xem, hãy chạy "npm run build"'); }),
    grab('./css/viewer.css'),
    inlineFonts(),
    customArtUrls(),
  ]);
  const used = new Set([...THEMES[card.theme].props.map((p) => p[0]), `backdrop-${card.theme}`]);
  const artData = {};
  for (const [name, url] of Object.entries(art)) if (used.has(name)) artData[name] = await inline(url);
  const full = {
    ...card,
    backdrop: card.backdrop ? await inline(card.backdrop) : '',
    memories: await Promise.all((card.memories || []).map(async (m) => ({ ...m, src: await inline(m.src) }))),
    giftImage: card.giftImage ? await inline(card.giftImage) : '',
    voice: card.voice ? await inline(card.voice) : '',
    layers: await Promise.all(card.layers.map(async (l) => ({ ...l, src: await inline(l.src) }))),
  };
  const brand = await loadBrand();
  const data = JSON.stringify({ card: full, art: artData, brand }).replaceAll('<', '\\u003c');
  const safeJs = js.replace(/<\/script/gi, '<\\/script');
  return new Blob([
    '<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>Thiệp 3D</title><style>',
    fonts, css, '</style></head><body>', fallback(card, poster, full.memories, /^https?:\/\//.test(site) ? site : ''), '<div id="viewer"></div><script>document.getElementById("fallback").remove();window.THIEP=', data, '</script><script>', safeJs, '</script></body></html>',
  ], { type: 'text/html' });
}

export async function recordVideo(stage, seconds, onTick) {
  const type = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'].find((t) => window.MediaRecorder?.isTypeSupported(t));
  if (!type) throw new Error('Trình duyệt này không hỗ trợ quay video');
  const wasPlaying = isPlaying();
  const stream = new MediaStream([...stage.stream(30).getVideoTracks(), ...musicStream().getAudioTracks()]);
  const recorder = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 9_000_000 });
  const chunks = [];
  recorder.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
  const done = new Promise((resolve, reject) => { recorder.onstop = resolve; recorder.onerror = (e) => reject(e.error); });
  setMusic(true);
  stage.cinematic();
  recorder.start(500);
  for (let left = seconds; left > 0; left--) {
    onTick(left);
    await new Promise((r) => setTimeout(r, 1000));
  }
  recorder.stop();
  await done;
  for (const t of stream.getTracks()) t.stop();
  setMusic(wasPlaying);
  return { blob: new Blob(chunks, { type }), ext: type.includes('mp4') ? 'mp4' : 'webm' };
}
