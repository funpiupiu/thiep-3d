// Chuyển động: mặc định theo cài đặt của máy, người xem có thể tự bật đầy đủ.
const KEY = 'thiep-chuyen-dong';
const system = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let choice = null;
try { choice = localStorage.getItem(KEY); } catch { /* chế độ riêng tư hoặc tệp */ }

export const calm = () => choice !== 'full' && system();
const mark = () => { document.documentElement.dataset.motion = calm() ? 'calm' : 'full'; };
mark();

// Nút chỉ hiện khi máy đang giảm chuyển động.
export function motionSwitch() {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'motion';
  b.hidden = !system();
  const label = () => { b.textContent = calm() ? 'Máy đang giảm chuyển động. Bật hiệu ứng đầy đủ' : 'Đang xem hiệu ứng đầy đủ. Giảm chuyển động'; };
  label();
  b.addEventListener('click', () => {
    choice = calm() ? 'full' : null;
    try { if (choice) localStorage.setItem(KEY, choice); else localStorage.removeItem(KEY); } catch { /* chỉ nhớ trong lần xem này */ }
    mark();
    label();
  });
  return b;
}

// Chữ hiện dần từng từ như đang viết; nội dung chữ giữ nguyên cho trình đọc màn hình.
export function inkWords(node, text, slowest = 80) {
  const parts = (text || '').split(/(\s+)/);
  const step = Math.min(slowest, 3600 / Math.max(1, parts.length / 2));
  let i = 0;
  node.replaceChildren(...parts.filter(Boolean).map((part) => {
    if (/^\s+$/.test(part)) return part;
    const word = document.createElement('span');
    word.className = 'ink';
    word.textContent = part;
    word.style.animationDelay = `${Math.round(350 + i++ * step)}ms`;
    return word;
  }));
  return node;
}
