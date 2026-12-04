// Mở tệp thiệp đã lưu (.html) ngay trong trang: xem đủ 3D trên iPhone, nơi tệp không tự chạy được.
// Tệp là của người lạ: không chạy mã trong tệp, chỉ đọc dữ liệu và nhận đúng các trường đã biết.
import { cleanCard } from './link.js';

export const MAX_FILE = 80e6;
const image = (v) => (typeof v === 'string' && v.length < 15e6 && /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v) ? v : '');
const audio = (v) => (typeof v === 'string' && v.length < 8e6 && /^data:audio\/(?:mp4|webm|ogg|mpeg|aac|wav)(?:;codecs=[\w.-]+)?;base64,[A-Za-z0-9+/=]+$/.test(v) ? v : '');
const num = (v, min, max, fallback) => (Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback);

export function readCardFile(text) {
  const bad = () => new Error('Đây không phải tệp thiệp 3D, hoặc tệp tải chưa xong');
  const mark = '<script>document.getElementById("fallback").remove();window.THIEP=';
  const at = text.indexOf(mark);
  const end = at < 0 ? -1 : text.indexOf('</script>', at);
  if (end < 0) throw bad();
  let data;
  try { data = JSON.parse(text.slice(at + mark.length, end)); } catch { throw bad(); }
  const input = data?.card;
  if (!input || typeof input !== 'object') throw bad();
  const card = cleanCard(input);
  const list = (v, max) => (Array.isArray(v) ? v.slice(0, max) : []);
  card.backdrop = image(input.backdrop);
  card.giftImage = image(input.giftImage);
  card.voice = audio(input.voice);
  card.memories = list(input.memories, 8).map((m) => ({ src: image(m?.src), caption: typeof m?.caption === 'string' ? m.caption.slice(0, 60) : '' })).filter((m) => m.src);
  card.layers = list(input.layers, 20).map((l) => ({
    kind: ['frame', 'object'].includes(l?.kind) ? l.kind : 'person', src: image(l?.src),
    x: num(l?.x, -4.5, 4.5, 0), z: num(l?.z, 0.5, 6.5, 3), h: num(l?.h, 0.4, 6, 3.5),
  })).filter((l) => l.src);
  const art = {};
  for (const [k, v] of Object.entries(data.art && typeof data.art === 'object' ? data.art : {}).slice(0, 60)) if (/^[A-Za-z0-9-]{1,40}$/.test(k) && image(v)) art[k] = v;
  return { card, art };
}

// Màn hình chọn tệp; trả về khi đã đọc được một tệp đúng.
export function askFile(root, el) {
  return new Promise((resolve) => {
    const input = el('input', { type: 'file', accept: '.html,text/html', hidden: true });
    const state = el('p', { className: 'open-state' });
    state.setAttribute('role', 'alert');
    const pick = el('button', { type: 'button', className: 'primary', textContent: 'Chọn tệp thiệp', onclick: () => input.click() });
    const box = el('div', { className: 'locked open-file' },
      el('h1', { textContent: 'Mở tệp thiệp' }),
      el('p', { textContent: 'Bạn nhận được một tệp thiệp (.html)? Lưu tệp vào máy rồi chọn tại đây để xem đủ ảnh, giọng nói và hiệu ứng.' }),
      pick, input, state,
      el('p', { className: 'fine', textContent: 'Trên iPhone: giữ vào tệp trong tin nhắn, chọn Lưu vào Tệp. Tệp được đọc ngay trên máy bạn, không tải lên đâu.' }));
    const read = async (file) => {
      if (!file) return;
      state.textContent = 'Đang mở...';
      pick.disabled = true;
      try {
        if (file.size > MAX_FILE) throw new Error('Tệp quá lớn');
        const data = readCardFile(await file.text());
        box.remove();
        for (const t of ['dragover', 'drop']) window.removeEventListener(t, t === 'drop' ? drop : stop);
        resolve(data);
      } catch (e) { state.textContent = e.message; pick.disabled = false; }
    };
    const stop = (e) => e.preventDefault();
    const drop = (e) => { e.preventDefault(); read(e.dataTransfer?.files[0]); };
    input.addEventListener('change', () => { read(input.files[0]); input.value = ''; });
    window.addEventListener('dragover', stop);
    window.addEventListener('drop', drop);
    root.append(box);
  });
}
