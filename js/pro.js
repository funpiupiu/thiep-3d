// Gói trả phí "Trọn Vẹn": mã kích hoạt ký số ECDSA P-256. Trang web chỉ giữ khoá công khai để kiểm,
// khoá bí mật nằm trên máy người bán (scripts/ma.mjs), nên không ai tự tạo được mã giả.
export const PLANS = ['dip', 'nam', 'shop'];
export const PLAN_NAMES = { dip: 'Gói Dịp Lễ', nam: 'Gói Cả Năm', shop: 'Gói Cửa Hàng' };
export const FREE_GUESTS = 5;
const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const EPOCH = Date.UTC(2024, 0, 1);
const DAY = 86400000;
const KEY = 'thiep3d-pro';

export function toBase32(bytes) {
  let out = '', bits = 0, value = 0;
  for (const b of bytes) {
    value = (value << 8) | b; bits += 8;
    while (bits >= 5) { out += ALPHABET[(value >>> (bits - 5)) & 31]; bits -= 5; }
  }
  if (bits) out += ALPHABET[(value << (5 - bits)) & 31];
  return out;
}
export function fromBase32(text) {
  const clean = String(text).toUpperCase().replace(/[\s-]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
  const out = [];
  let bits = 0, value = 0;
  for (const ch of clean) {
    const i = ALPHABET.indexOf(ch);
    if (i < 0) throw new Error('Mã có ký tự lạ');
    value = ((value << 5) | i) & 0xffff; bits += 5;
    if (bits >= 8) { out.push((value >>> (bits - 8)) & 255); bits -= 8; }
  }
  return new Uint8Array(out);
}

// 9 byte nội dung: phiên bản, gói, số ngày (2), ngày phát hành (2), mã đơn (3)
export function payload({ plan, days, issued = new Date(), id }) {
  const day = Math.floor((issued.getTime() - EPOCH) / DAY);
  return new Uint8Array([1, PLANS.indexOf(plan), days >> 8, days & 255, day >> 8, day & 255, (id >> 16) & 255, (id >> 8) & 255, id & 255]);
}

export function readPayload(p) {
  if (p.length !== 9 || p[0] !== 1 || !PLANS[p[1]]) throw new Error('Mã không đúng');
  const days = (p[2] << 8) | p[3];
  const issued = EPOCH + ((p[4] << 8) | p[5]) * DAY;
  return { plan: PLANS[p[1]], days, issued: new Date(issued), until: new Date(issued + (days + 1) * DAY), id: (p[6] << 16) | (p[7] << 8) | p[8] };
}

async function publicKey(jwk) {
  return crypto.subtle.importKey('jwk', { kty: 'EC', crv: 'P-256', x: jwk.x, y: jwk.y, ext: true }, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
}

// Trả về thông tin gói nếu mã thật và còn hạn; ném lỗi tiếng Việt nếu không.
export async function checkCode(code, jwk, now = new Date()) {
  if (!jwk?.x) throw new Error('Trang này chưa cài khoá kiểm mã');
  let bytes;
  try { bytes = fromBase32(code); } catch { throw new Error('Mã có ký tự lạ, hãy dán lại đúng mã đã nhận'); }
  if (bytes.length < 73) throw new Error('Mã chưa đủ, hãy dán lại cả đoạn');
  const body = bytes.slice(0, 9);
  const ok = await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, await publicKey(jwk), bytes.slice(9, 73), body);
  if (!ok) throw new Error('Mã không đúng');
  const info = readPayload(body);
  if (info.until <= now) throw new Error(`Mã đã hết hạn từ ${info.until.toLocaleDateString('vi-VN')}`);
  return info;
}

// Gói đang dùng trên máy này, hoặc null. Kiểm lại chữ ký mỗi lần để sửa localStorage không có tác dụng.
export async function currentPlan(jwk) {
  const code = localStorage.getItem(KEY);
  if (!code) return null;
  try { return { ...(await checkCode(code, jwk)), code }; } catch { return null; }
}

export async function activate(code, jwk) {
  const info = await checkCode(code, jwk);
  localStorage.setItem(KEY, String(code).replace(/[\s-]/g, '').toUpperCase());
  return info;
}

export const forget = () => localStorage.removeItem(KEY);

// Mã gửi kèm liên kết: ...#kich-hoat=MÃ
export const codeFromHash = (hash = location.hash) => /kich-hoat=([0-9A-Za-z-]{60,200})/.exec(hash)?.[1] || '';
