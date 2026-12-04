// Giờ mở thiệp: "2026-12-24" (0 giờ) hoặc "2026-12-24T07:30", theo giờ máy người nhận.
export const OPEN_AT = /^\d{4}-\d{2}-\d{2}(?:T(?:[01]\d|2[0-3]):[0-5]\d)?$/;

export function unlockAt(card) {
  if (!OPEN_AT.test(card?.openAt || '')) return null;
  const [d, t = '00:00'] = card.openAt.split('T');
  const at = new Date(`${d}T${t}:00`);
  return Number.isNaN(at.getTime()) ? null : at;
}

export const isLocked = (card, now = new Date()) => (unlockAt(card) || 0) > now;

// "7:30 sáng 24/12/2026" hoặc "ngày 24/12/2026" khi mở lúc nửa đêm
export function whenText(card) {
  const at = unlockAt(card);
  if (!at) return '';
  const day = `${at.getDate()}/${at.getMonth() + 1}/${at.getFullYear()}`;
  if (!card.openAt.includes('T') || card.openAt.endsWith('T00:00')) return `ngày ${day}`;
  const h = at.getHours();
  const part = h < 11 ? 'sáng' : h < 14 ? 'trưa' : h < 18 ? 'chiều' : 'tối';
  return `${h > 12 ? h - 12 : h}:${String(at.getMinutes()).padStart(2, '0')} ${part} ${day}`;
}

// Tệp lịch một lần, báo đúng giờ mở thiệp (người nhận bấm "Nhắc tôi").
export function openReminder(card) {
  const at = unlockAt(card);
  if (!at) return '';
  const z = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const title = `Đến giờ mở thiệp${card.to ? ` dành cho ${card.to}` : ''}`.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\s+/g, ' ');
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Thiep 3D Studio//VI', 'BEGIN:VEVENT',
    `UID:${z(at)}-${Math.random().toString(36).slice(2)}@thiep3d`, `DTSTAMP:${z(new Date())}`,
    `DTSTART:${z(at)}`, `DTEND:${z(new Date(at.getTime() + 15 * 60000))}`, `SUMMARY:${title}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:PT0M', `DESCRIPTION:${title}`, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n') + '\r\n';
}
