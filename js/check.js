// Kiểm tra thiệp trước khi gửi. level: "error" phải sửa, "warn" nên xem lại.
import { THEMES } from './themes.js';
import { unlockAt } from './when.js';

export function checkCard(card, today = new Date()) {
  const out = [];
  const add = (level, tab, text) => out.push({ level, tab, text });
  const base = THEMES[card.theme].defaults;

  if (!card.cover.trim()) add('error', 'text', 'Tiêu đề bìa đang trống');
  if (!card.message.trim()) add('error', 'text', 'Lời chúc đang trống');
  else if (card.message === base.message) add('warn', 'text', 'Lời chúc vẫn là câu mẫu, hãy viết câu của riêng bạn');
  else if (card.message.length > 280) add('warn', 'text', 'Lời chúc dài, chữ trong thiệp sẽ nhỏ');
  if (!card.to.trim()) add('warn', 'text', 'Chưa ghi tên người nhận trên phong bì');
  if (card.signature === base.signature) add('warn', 'text', 'Chữ ký vẫn là câu mẫu');
  if (!card.layers.length && !card.backdrop && !card.memories?.length) add('warn', 'photo', 'Chưa có ảnh nào của bạn trong thiệp');

  card.layers.forEach((a, i) => {
    for (const b of card.layers.slice(i + 1)) {
      if (Math.abs(a.x - b.x) < 0.5 && Math.abs(a.z - b.z) < 0.4) { add('warn', 'photo', 'Có hai lớp ảnh đứng chồng lên nhau'); return; }
    }
  });
  if (card.openAt) {
    const days = Math.ceil(((unlockAt(card) || today) - today) / 86400000);
    if (days < 0) add('warn', 'surprise', 'Ngày mở thiệp đã qua');
    if (days > 366) add('warn', 'surprise', 'Ngày mở thiệp còn hơn một năm nữa');
  }
  return out;
}
