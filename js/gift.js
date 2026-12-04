// Quà trong thiệp: lớp giấy bạc phải cào mới thấy. Và thư trả lời của người nhận.
import { el } from './util.js';

const COLS = 40;
const DONE = 0.45;
const BRUSH = 0.075; // bán kính cọ, theo chiều rộng thẻ

// Đếm phần đã cào trên lưới thô, không phải đọc điểm ảnh.
export function scratchGrid(ratio = 2) {
  const ROWS = Math.round(COLS / ratio);
  const cells = new Uint8Array(COLS * ROWS);
  let count = 0;
  return {
    // x, y, r tính theo chiều rộng thẻ; ratio = rộng / cao
    mark(x, y, r = BRUSH) {
      const cx = x * COLS;
      const cy = y * COLS;
      const cr = r * COLS;
      for (let j = Math.max(0, Math.floor(cy - cr)); j <= Math.min(ROWS - 1, cy + cr); j++) {
        for (let i = Math.max(0, Math.floor(cx - cr)); i <= Math.min(COLS - 1, cx + cr); i++) {
          const k = j * COLS + i;
          if (!cells[k] && (i + 0.5 - cx) ** 2 + (j + 0.5 - cy) ** 2 <= cr * cr) { cells[k] = 1; count++; }
        }
      }
      return count / cells.length;
    },
  };
}

export function paintFoil(canvas, emblem) {
  const { width: w, height: h } = canvas;
  const g = canvas.getContext('2d');
  const css = getComputedStyle(document.documentElement);
  const deep = css.getPropertyValue('--c-deep').trim() || '#7a2436';
  const sheen = g.createLinearGradient(0, 0, w, h);
  for (const [at, colour] of [[0, '#b98a35'], [0.28, '#f3dc97'], [0.5, '#c89a45'], [0.74, '#f7e6ae'], [1, '#a87a2c']]) sheen.addColorStop(at, colour);
  g.fillStyle = sheen;
  g.fillRect(0, 0, w, h);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = 'rgba(120, 78, 20, .22)';
  g.font = `${w * 0.06}px serif`;
  const rows = Math.round((h / w) * 12);
  for (let y = 0; y < rows; y++) for (let x = 0; x < 10; x++) g.fillText(emblem, ((x + (y % 2 ? 0.5 : 0)) / 9.5) * w, ((y + 0.5) / rows) * h);
  g.fillStyle = deep;
  g.font = `italic 700 ${w * 0.075}px "Playfair Display", Georgia, serif`;
  g.fillText('Cào để xem quà', w / 2, h / 2);
}

export function giftDialog({ to = '', text, image, emblem, onReveal, onClose }) {
  const canvas = el('canvas', { width: 800, height: image ? 800 : 400, ariaHidden: 'true' });
  const prize = el('div', { className: 'prize' }, ...(image ? [el('img', { src: image, alt: text ? '' : 'Ảnh quà tặng' })] : []), ...(text ? [el('span', { textContent: text })] : []));
  prize.setAttribute('aria-hidden', 'true');
  const card = el('div', { className: 'scratch' }, prize, canvas);
  if (image) card.classList.add('tall');
  const keep = el('a', { className: 'plain', href: image || '', download: 'qua-tang.jpg', textContent: 'Lưu ảnh quà', hidden: true });
  const status = el('p', { className: 'sr', role: 'status' });
  const skip = el('button', { type: 'button', className: 'plain', textContent: 'Mở luôn, không cần cào' });
  const close = el('button', { type: 'button', className: 'primary', textContent: 'Cất quà', hidden: true });
  const dialog = el('dialog', { className: 'letter gift' }, el('h2', { textContent: `Có quà cho ${to || 'bạn'}` }), card, status, skip, keep, close);
  const grid = scratchGrid(image ? 1 : 2);
  let revealed = false;
  let last = null;
  let painted = false;
  // vẽ lúc mở để phông chữ đã nạp xong
  dialog.present = () => { if (!painted) paintFoil(canvas, emblem); painted = true; dialog.showModal(); };

  function reveal() {
    if (revealed) return;
    revealed = true;
    card.classList.add('open');
    prize.removeAttribute('aria-hidden');
    dialog.querySelector('h2').textContent = `Quà của ${to || 'bạn'} đây`;
    status.textContent = text || 'Một tấm ảnh quà tặng';
    skip.hidden = true;
    keep.hidden = !image;
    close.hidden = false;
    close.focus();
    onReveal();
  }
  function scratch(e) {
    const box = canvas.getBoundingClientRect();
    const p = { x: (e.clientX - box.left) / box.width, y: (e.clientY - box.top) / box.width };
    const from0 = last || p;
    const g = canvas.getContext('2d');
    g.globalCompositeOperation = 'destination-out';
    g.lineCap = 'round';
    g.lineWidth = BRUSH * 2 * canvas.width;
    g.beginPath();
    g.moveTo(from0.x * canvas.width, from0.y * canvas.width);
    g.lineTo(p.x * canvas.width, p.y * canvas.width);
    g.stroke();
    const steps = Math.max(1, Math.ceil(Math.hypot(p.x - from0.x, p.y - from0.y) / 0.03));
    let part = 0;
    for (let i = 1; i <= steps; i++) part = grid.mark(from0.x + ((p.x - from0.x) * i) / steps, from0.y + ((p.y - from0.y) * i) / steps);
    last = p;
    if (part >= DONE) reveal();
  }
  canvas.addEventListener('pointerdown', (e) => {
    if (revealed) return;
    try { canvas.setPointerCapture(e.pointerId); } catch { /* con trỏ giả lập */ }
    last = null;
    scratch(e);
  });
  canvas.addEventListener('pointermove', (e) => { if (last && !revealed) scratch(e); });
  for (const type of ['pointerup', 'pointercancel']) canvas.addEventListener(type, () => { last = null; });
  skip.addEventListener('click', reveal);
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', onClose);
  return dialog;
}

const REPLIES = ['Cảm ơn nhiều lắm, bất ngờ quá!', 'Đẹp quá, xem đi xem lại mãi', 'Nhận được thiệp mà cười cả ngày', 'Thương lắm, hẹn gặp sớm nhé'];

export function replyDialog() {
  const text = el('textarea', { rows: 3, maxLength: 300, value: REPLIES[0] });
  text.setAttribute('aria-label', 'Lời trả lời');
  const state = el('small', { role: 'status' });
  const choices = el('div', { className: 'choices' }, ...REPLIES.map((line) => {
    const b = el('button', { type: 'button', textContent: line });
    b.addEventListener('click', () => { text.value = line; state.textContent = ''; });
    return b;
  }));
  const send = el('button', { type: 'button', className: 'primary', textContent: 'Gửi lời cảm ơn' });
  const close = el('button', { type: 'button', className: 'plain', textContent: 'Để sau' });
  const dialog = el('dialog', { className: 'letter reply' }, el('h2', { textContent: 'Nhắn lại người gửi' }), choices, text, state, send, close);
  send.addEventListener('click', async () => {
    const message = text.value.trim();
    if (!message) { state.textContent = 'Hãy viết vài chữ trước nhé'; return; }
    if (navigator.share) {
      try { await navigator.share({ text: message }); state.textContent = 'Đã chuyển sang ứng dụng bạn chọn'; return; }
      catch (e) { if (e.name === 'AbortError') return; }
    }
    try {
      await navigator.clipboard.writeText(message);
      state.textContent = 'Đã sao chép. Dán vào Zalo hoặc Messenger để gửi';
    } catch {
      text.select();
      state.textContent = 'Hãy sao chép phần chữ đang chọn rồi gửi';
    }
  });
  close.addEventListener('click', () => dialog.close());
  return dialog;
}
