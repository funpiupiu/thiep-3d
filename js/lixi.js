// Bốc lì xì đầu năm: sáu bao đỏ, người nhận chọn một, bao nào cũng có lộc.
import { el } from './util.js';

export const LUCKY = [
  'An khang thịnh vượng', 'Vạn sự như ý', 'Sức khoẻ dồi dào', 'Tiền vào như nước', 'Gia đình êm ấm',
  'Học đâu nhớ đó', 'Công việc hanh thông', 'Đi đâu cũng gặp quý nhân', 'Ăn ngon ngủ kỹ', 'Tình duyên phơi phới',
  'Cười nhiều hơn năm ngoái', 'Mỗi ngày một niềm vui nhỏ', 'Ước gì được nấy', 'Bình an cả năm', 'Lộc tới đầy nhà',
];
export const BAGS = 6;

// Lộc riêng của người gửi: mỗi dòng một câu, tối đa 8 câu.
export function luckyLines(card) {
  const own = String(card.lucky || '').split('\n').map((s) => s.trim().slice(0, 60)).filter(Boolean).slice(0, 8);
  return own.length ? own : LUCKY;
}

// Mỗi bao một câu khác nhau (nếu đủ câu) và một số may mắn 2 chữ số.
export function fillBags(lines, rand = Math.random) {
  const pool = [...lines];
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  return Array.from({ length: BAGS }, (_, i) => ({ text: pool[i % pool.length], number: String(Math.floor(rand() * 90) + 10) }));
}

export function lixiDialog({ card, emblem, onPick, onClose }) {
  const bags = fillBags(luckyLines(card));
  const state = el('small', { role: 'status' });
  const result = el('div', { className: 'loc', hidden: true });
  const show = el('button', { type: 'button', className: 'plain', textContent: 'Khoe lộc', hidden: true });
  const close = el('button', { type: 'button', className: 'primary', textContent: 'Để sau' });
  let picked = null;
  const grid = el('div', { className: 'bags' }, ...bags.map((bag, i) => {
    const b = el('button', { type: 'button', className: 'bao', ariaLabel: `Bao lì xì số ${i + 1}` }, el('span', { className: 'flap' }), el('span', { className: 'mark', textContent: emblem || '福' }));
    b.style.setProperty('--i', String(i));
    b.addEventListener('click', () => {
      if (picked) return;
      picked = bag;
      grid.classList.add('chosen');
      b.classList.add('picked');
      for (const other of grid.children) other.disabled = true;
      setTimeout(() => {
        result.replaceChildren(el('small', { textContent: card.to?.trim() ? `Lộc đầu năm của ${card.to.trim()}` : 'Lộc đầu năm của bạn' }), el('b', { textContent: bag.text }), el('span', { textContent: `Số may mắn: ${bag.number}` }));
        result.hidden = false;
        show.hidden = false;
        close.textContent = 'Cất lộc';
        onPick?.(bag);
      }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 50 : 900);
    });
    return b;
  }));
  const dialog = el('dialog', { className: 'letter lixi' }, el('h2', { textContent: 'Bốc một bao lì xì' }), el('p', { className: 'hint', textContent: 'Mỗi người bốc một bao thôi nhé. Bao nào cũng có lộc.' }), grid, result, state, show, close);
  show.addEventListener('click', async () => {
    const text = `Mình vừa bốc được lì xì đầu năm: “${picked.text}”, số may mắn ${picked.number}!`;
    if (navigator.share) {
      try { await navigator.share({ text }); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(text); state.textContent = 'Đã sao chép, dán vào Zalo để khoe nhé'; } catch { state.textContent = text; }
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => onClose?.(picked));
  return dialog;
}
