// Ảnh thu nhỏ chụp từ chính cảnh 3D, lưu lại để lần sau khỏi dựng.
import { createStage } from './scene.js';
import { THEMES } from './themes.js';
import { el } from './util.js';

const VERSION = 'thumb-3';
const key = (id) => `${VERSION}:${id}`;
const idle = () => new Promise((r) => (window.requestIdleCallback ? requestIdleCallback(r, { timeout: 900 }) : setTimeout(r, 60)));
for (let i = localStorage.length - 1; i >= 0; i--) if (localStorage.key(i).startsWith('thumb-') && !localStorage.key(i).startsWith(VERSION)) localStorage.removeItem(localStorage.key(i));
const read = (id) => { try { return localStorage.getItem(key(id)); } catch { return null; } };
const write = (id, url) => { try { localStorage.setItem(key(id), url); } catch { /* hết chỗ: lần sau dựng lại */ } };

function shrink(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const c = el('canvas', { width: 360, height: 250 });
      c.getContext('2d').drawImage(img, 0, 0, 360, 250);
      resolve(c.toDataURL('image/jpeg', 0.84));
    };
    img.onerror = reject;
    img.src = url;
  });
}

export async function paintThumbs(onReady) {
  const missing = [];
  for (const id of Object.keys(THEMES)) {
    // ảnh chụp sẵn khi phát hành; chỉ dựng tại chỗ nếu thiếu
    const ready = await fetch(`./thumbs/${id}.jpg`, { method: 'HEAD' }).then((r) => r.ok, () => false);
    if (ready) { onReady(id, `./thumbs/${id}.jpg`); continue; }
    const saved = read(id);
    if (saved) onReady(id, saved);
    else missing.push(id);
  }
  if (!missing.length) return;
  const host = el('div');
  host.style.cssText = 'position:fixed;left:-2000px;top:0;width:360px;height:250px;pointer-events:none';
  document.body.append(host);
  const stage = createStage(host);
  stage.setPaused(true);
  try {
    for (const id of missing) {
      await idle();
      await stage.build({ theme: id, light: 'sun', angle: 104, ...THEMES[id].defaults, tweaks: {}, layers: [], backdrop: '' });
      stage.setLight('sun');
      stage.setAngle(104);
      stage.setView('thumb', 0);
      const url = await shrink(stage.snapshot());
      write(id, url);
      onReady(id, url);
    }
  } finally {
    stage.destroy();
    host.remove();
  }
}
