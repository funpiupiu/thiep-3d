// Tệp lịch nhắc hằng năm: chạy với lịch của điện thoại và máy tính, không cần tài khoản.
const esc = (s) => String(s).replace(/[\;,]/g, (c) => `\\${c}`).replace(/\r?\n/g, ' ');
const pad = (n) => String(n).padStart(2, '0');

// Dòng lịch dài quá 75 byte phải gập lại.
function fold(line) {
  const out = [];
  let now = '', size = 0;
  for (const ch of line) {
    const b = new TextEncoder().encode(ch).length;
    if (size + b > 73) { out.push(now); now = ' '; size = 1; }
    now += ch;
    size += b;
  }
  return [...out, now].join('\r\n');
}

export function reminder({ to, occasion, date, url = '', id, now = new Date() }) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!m) throw new Error('Hãy chọn ngày của dịp này');
  const day = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  if (day.getUTCDate() !== +m[3]) throw new Error('Ngày không đúng');
  const next = new Date(day.getTime() + 86400000);
  const ymd = (d) => `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}`;
  const stamp = `${ymd(now)}T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;
  const title = `${occasion}${to ? ` của ${to}` : ''}`;
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Thiep 3D Studio//VI', 'BEGIN:VEVENT', `UID:${id}@thiep3d`, `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${ymd(day)}`, `DTEND;VALUE=DATE:${ymd(next)}`,
    // sinh ngày 29/2: năm thường nhắc ngày cuối tháng 2
    m[2] === '02' && m[3] === '29' ? 'RRULE:FREQ=YEARLY;BYMONTH=2;BYMONTHDAY=-1' : 'RRULE:FREQ=YEARLY',
    `SUMMARY:${esc(title)}`, `DESCRIPTION:${esc(`Làm một tấm thiệp nhỏ nhé.${url ? ` ${url}` : ''}`)}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:-P3D', `DESCRIPTION:${esc(`Còn 3 ngày: ${title}`)}`, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR',
  ].map(fold).join('\r\n') + '\r\n';
}
