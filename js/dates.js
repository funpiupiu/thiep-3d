// Sổ ngày quan trọng: lưu trong trình duyệt (không tài khoản, không gửi đi), nhắc khi sắp tới ngày.
import { reminder } from './remind.js';

const KEY = 'thiep3d-ngay';
export const KINDS = {
  birthday: { name: 'Sinh nhật', label: 'Sinh nhật {n}', occasion: 'birthday' },
  love: { name: 'Kỷ niệm yêu nhau', label: 'Ngày yêu nhau với {n}', occasion: 'love', relation: 'lover' },
  wedding: { name: 'Kỷ niệm ngày cưới', label: 'Kỷ niệm ngày cưới với {n}', occasion: 'love', relation: 'lover' },
  other: { name: 'Ngày khác', label: 'Ngày đặc biệt của {n}', occasion: 'family' },
};
// Ngày lễ chung, hiện kèm để không quên.
export const HOLIDAYS = [
  { name: 'Quốc tế Phụ nữ', md: '03-08', occasion: 'family' },
  { name: 'Phụ nữ Việt Nam', md: '10-20', occasion: 'family' },
  { name: 'Nhà giáo Việt Nam', md: '11-20', occasion: 'teacher', relation: 'teacher' },
  { name: 'Giáng Sinh', md: '12-24', occasion: 'season', relation: 'friend' },
  { name: 'Lễ tình nhân', md: '02-14', occasion: 'love', relation: 'lover' },
];

const clean = (s, n) => String(s || '').replace(/\s+/g, ' ').trim().slice(0, n);

export function loadDates() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(list) ? list.filter((d) => d && /^\d{2}-\d{2}$/.test(d.md) && d.name).slice(0, 100) : [];
  } catch { return []; }
}
export function saveDates(list) { localStorage.setItem(KEY, JSON.stringify(list.slice(0, 100))); }

export function makeDate({ name, kind = 'birthday', date, relation = '' }) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date || '');
  if (!clean(name, 40)) throw new Error('Hãy ghi tên người');
  if (!m) throw new Error('Hãy chọn ngày');
  return { id: Math.random().toString(36).slice(2, 10), name: clean(name, 40), kind: Object.hasOwn(KINDS, kind) ? kind : 'other', md: `${m[2]}-${m[3]}`, year: +m[1] > 1900 ? +m[1] : 0, relation: clean(relation, 20) };
}

// Lần tới của ngày tháng này (hôm nay tính là 0 ngày). 29/2 năm thường lùi về 28/2.
export function nextTime(md, now = new Date()) {
  const [m, d] = md.split('-').map(Number);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const at = (y) => { const leap = new Date(y, 1, 29).getMonth() === 1; return new Date(y, m - 1, m === 2 && d === 29 && !leap ? 28 : d); };
  let when = at(today.getFullYear());
  if (when < today) when = at(today.getFullYear() + 1);
  return { when, days: Math.round((when - today) / 86400000) };
}

// Danh sách sắp tới, gồm cả ngày lễ chung, sắp theo số ngày còn lại.
export function upcoming(list = loadDates(), { now = new Date(), within = 366, holidays = true } = {}) {
  const items = [
    ...list.map((d) => ({ ...d, label: KINDS[d.kind].label.replace('{n}', d.name), occasion: KINDS[d.kind].occasion, relationId: KINDS[d.kind].relation || d.relation || '' })),
    ...(holidays ? HOLIDAYS.map((h) => ({ id: `le-${h.md}`, name: '', label: h.name, md: h.md, occasion: h.occasion, relationId: h.relation || 'parents', holiday: true })) : []),
  ];
  return items.map((d) => ({ ...d, ...nextTime(d.md, now), age: d.kind === 'birthday' && d.year ? nextTime(d.md, now).when.getFullYear() - d.year : 0 }))
    .filter((d) => d.days <= within).sort((a, b) => a.days - b.days);
}

export const daysText = (n) => (n === 0 ? 'hôm nay' : n === 1 ? 'ngày mai' : `còn ${n} ngày`);

// Một tệp lịch gồm mọi ngày, lặp hằng năm, báo trước 3 ngày.
export function calendar(list, url = '') {
  const events = list.map((d) => {
    const year = new Date().getFullYear();
    const text = reminder({ to: d.name, occasion: KINDS[d.kind].name, date: `${d.md === '02-29' ? 2028 : year}-${d.md}`, url, id: `ngay-${d.id}` });
    return text.slice(text.indexOf('BEGIN:VEVENT'), text.indexOf('END:VEVENT') + 'END:VEVENT'.length);
  });
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Thiep 3D Studio//VI', ...events, 'END:VCALENDAR'].join('\r\n') + '\r\n';
}
