// Mạch dẫn người nhận: mỗi lúc chỉ gợi ý đúng một việc tiếp theo. Bỏ qua được bất cứ lúc nào.
import { el } from './util.js';

export const hasGift = (card) => Boolean(card.gift?.trim() || card.giftImage);

// Chỉ giữ những bước mà thiệp này có. Thứ tự đi từ lời chúc tới điều bất ngờ rồi tới hồi đáp.
export function planSteps(card) {
  return [
    { id: 'letter', ask: card.to ? `Có lời viết riêng cho ${card.to}` : 'Có lời viết riêng cho bạn', act: 'Đọc lời chúc' },
    ...(card.voice ? [{ id: 'voice', ask: 'Có một giọng nói quen', act: 'Nghe lời nhắn' }] : []),
    ...(card.memories?.length ? [{ id: 'memories', ask: 'Vài khoảnh khắc được giữ lại', act: 'Xem ký ức' }] : []),
    ...(hasGift(card) ? [{ id: 'gift', ask: 'Còn một món quà đang giấu', act: 'Mở quà' }] : []),
    ...(card.globe ? [{ id: 'globe', ask: 'Có một quả cầu tuyết nhỏ', act: 'Lắc quả cầu tuyết' }] : []),
    ...(card.lixi ? [{ id: 'lixi', ask: 'Có sáu bao lì xì đầu năm', act: 'Bốc lì xì' }] : []),
    { id: 'wish', ask: 'Nhắm mắt lại và nghĩ về một điều', act: 'Ước một điều' },
    { id: 'reply', ask: 'Người gửi đang chờ bạn', act: 'Nhắn lại' },
  ];
}

// actions: { letter() {...}, ... , replay() {...} }
export function createJourney(card, actions, more) {
  const steps = planSteps(card);
  const done = new Set();
  const dots = el('span', { className: 'dots', ariaHidden: 'true' }, ...steps.map(() => el('i')));
  const ask = el('span', { className: 'ask' });
  const next = el('button', { type: 'button', className: 'next' });
  const skip = el('button', { type: 'button', className: 'skip', textContent: '×' });
  skip.setAttribute('aria-label', 'Tự khám phá, không cần dẫn');
  const box = el('div', { className: 'journey', hidden: true }, el('div', { className: 'say' }, dots, ask), next, ...(more ? [more] : []), skip);
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', 'Bước tiếp theo');
  ask.setAttribute('aria-live', 'polite');
  let running = false;
  let busy = false;
  let closed = false;

  const current = () => steps.find((s) => !done.has(s.id));
  function render() {
    const step = current();
    steps.forEach((s, i) => { dots.children[i].className = done.has(s.id) ? 'done' : s === step ? 'now' : ''; });
    ask.textContent = step ? step.ask : `Tấm thiệp này là của ${card.to?.trim() || 'bạn'}. Chạm thử từng vật nhé`;
    next.textContent = step ? step.act : 'Xem lại từ đầu';
    if (more) more.hidden = Boolean(step);
    box.hidden = !running || busy || closed;
  }
  next.addEventListener('click', () => {
    const step = current();
    if (step) return actions[step.id]();
    done.clear();
    running = false;
    render();
    actions.replay();
  });
  skip.addEventListener('click', () => { closed = true; render(); });
  render();
  return {
    box,
    show() { running = true; render(); },
    begin() { busy = true; render(); },
    // người nhận có thể tự bấm nút khác thứ tự; mạch vẫn nhớ bước đã xong
    finish(id) { busy = false; done.add(id); render(); },
  };
}
