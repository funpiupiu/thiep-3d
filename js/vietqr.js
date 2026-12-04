// Mã VietQR (chuẩn EMVCo của NAPAS): ứng dụng ngân hàng nào ở Việt Nam cũng quét được,
// tự điền số tài khoản, số tiền và nội dung chuyển khoản.
export const BANKS = {
  VCB: ['970436', 'Vietcombank'], TCB: ['970407', 'Techcombank'], MB: ['970422', 'MB Bank'], ACB: ['970416', 'ACB'],
  BIDV: ['970418', 'BIDV'], VTB: ['970415', 'VietinBank'], AGR: ['970405', 'Agribank'], TPB: ['970423', 'TPBank'],
  VPB: ['970432', 'VPBank'], STB: ['970403', 'Sacombank'], VIB: ['970441', 'VIB'], SHB: ['970443', 'SHB'],
  HDB: ['970437', 'HDBank'], OCB: ['970448', 'OCB'], MSB: ['970426', 'MSB'],
};

const field = (id, value) => `${id}${String(value.length).padStart(2, '0')}${value}`;

export function crc16(text) {
  let crc = 0xffff;
  for (const b of new TextEncoder().encode(text)) {
    crc ^= b << 8;
    for (let i = 0; i < 8; i++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

// Nội dung chuyển khoản: chữ không dấu, số, khoảng trắng; ngân hàng hay cắt ký tự khác.
export const plainMemo = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^A-Za-z0-9 ]/g, '').slice(0, 50);

export function vietQr({ bank, account, amount, memo = '' }) {
  const bin = BANKS[bank]?.[0] || (/^\d{6}$/.test(bank) ? bank : '');
  if (!bin || !/^[0-9A-Za-z]{4,19}$/.test(account || '')) throw new Error('Chưa cài tài khoản nhận tiền');
  const provider = field('00', 'A000000727') + field('01', field('00', bin) + field('01', account)) + field('02', 'QRIBFTTA');
  let body = field('00', '01') + field('01', amount ? '12' : '11') + field('38', provider) + field('53', '704');
  if (amount) body += field('54', String(Math.round(amount)));
  body += field('58', 'VN');
  const note = plainMemo(memo);
  if (note) body += field('62', field('08', note));
  body += '6304';
  return body + crc16(body);
}
