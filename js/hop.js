// Hộp Ký Ức: cả nhà góp ảnh, lời nhắn, giọng nói vào một hộp quà Tết mở ra trong 3D.
// Dữ liệu từ tệp là của người lạ: chỉ nhận trường biết trước, cắt mọi chuỗi, kiểm định dạng ảnh và tiếng.
export const MAX_ITEMS = 24;
export const FREE_ITEMS = 8;
export const MAX_PIECE = 4; // mỗi người góp tối đa 4 ký ức trong một tệp
export const HOP_TUNES = ['tetXuan', 'tetLan', 'spring', 'lullaby', 'none'];
const TEXT = { to: 60, title: 80, letter: 1200, from: 60 };
const ITEM = { name: 40, caption: 80, text: 500 };
const IMAGE = /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/;
const AUDIO = /^data:audio\/(?:mp4|webm|ogg|mpeg|aac|wav)(?:;codecs=[\w.-]+)?;base64,[A-Za-z0-9+/=]+$/;
const str = (v, max) => (typeof v === 'string' ? v.slice(0, max).trim() : '');
const image = (v) => (typeof v === 'string' && v.length < 6e6 && IMAGE.test(v) ? v : '');
const audio = (v) => (typeof v === 'string' && v.length < 3e6 && AUDIO.test(v) ? v : '');

export const emptyBox = () => ({ to: '', title: '', letter: '', from: '', lixi: true, music: 'tetXuan', items: [] });

export function cleanYear(v) {
  const y = String(v ?? '').trim();
  return /^\d{4}$/.test(y) && +y >= 1900 && +y <= 2100 ? y : '';
}

// Một ký ức cần ít nhất ảnh, lời nhắn hoặc giọng nói.
export function cleanItem(input) {
  if (!input || typeof input !== 'object') return null;
  const item = {};
  for (const [k, max] of Object.entries(ITEM)) item[k] = str(input[k], max);
  item.year = cleanYear(input.year);
  item.photo = image(input.photo);
  item.voice = audio(input.voice);
  return item.photo || item.text || item.voice ? item : null;
}

export function cleanBox(input) {
  const box = emptyBox();
  if (!input || typeof input !== 'object') return box;
  for (const [k, max] of Object.entries(TEXT)) box[k] = typeof input[k] === 'string' ? input[k].slice(0, max) : '';
  box.lixi = input.lixi !== false;
  box.music = HOP_TUNES.includes(input.music) ? input.music : 'tetXuan';
  box.items = (Array.isArray(input.items) ? input.items.slice(0, MAX_ITEMS * 2) : []).map(cleanItem).filter(Boolean).slice(0, MAX_ITEMS);
  return box;
}

// Xếp theo năm tăng dần; ký ức không có năm giữ nguyên thứ tự và đứng sau cùng.
export function sortByYear(items) {
  return items.map((it, i) => [it, i]).sort(([a, i], [b, j]) => (a.year && b.year ? a.year - b.year || i - j : a.year ? -1 : b.year ? 1 : i - j)).map(([it]) => it);
}

// Tên những người đã góp, không lặp, theo thứ tự xuất hiện.
export function givers(items) {
  return [...new Set(items.map((it) => it.name).filter(Boolean))];
}

export function giversText(items) {
  const names = givers(items);
  if (!names.length) return '';
  if (names.length <= 3) return names.join(', ').replace(/, ([^,]*)$/, ' và $1');
  return `${names.slice(0, 2).join(', ')} và ${names.length - 2} người nữa`;
}

// Tệp góp ký ức: người thân làm trên điện thoại, gửi qua Zalo cho người gom.
const KIND = 'hop-ky-uc-gop';
export function pieceText(items) {
  return JSON.stringify({ kind: KIND, v: 1, items: items.slice(0, MAX_PIECE) });
}

export function readPiece(text) {
  let data;
  try { data = JSON.parse(text); } catch { data = null; }
  if (!data || data.kind !== KIND || !Array.isArray(data.items)) throw new Error('Đây không phải tệp góp ký ức');
  const items = data.items.slice(0, MAX_PIECE).map(cleanItem).filter(Boolean);
  if (!items.length) throw new Error('Tệp góp ký ức trống');
  return items;
}

// Tệp hộp đã xuất (.html): đọc dữ liệu, không chạy mã trong tệp.
export const BOX_MARK = '<script>document.getElementById("fallback").remove();window.HOP=';
export function readBoxFile(text) {
  const at = text.indexOf(BOX_MARK);
  const end = at < 0 ? -1 : text.indexOf('</script>', at);
  let data = null;
  if (end > 0) try { data = JSON.parse(text.slice(at + BOX_MARK.length, end)); } catch { data = null; }
  if (!data?.box || typeof data.box !== 'object') throw new Error('Đây không phải tệp Hộp Ký Ức, hoặc tệp tải chưa xong');
  return cleanBox(data.box);
}

// Năm Tết sắp tới (hoặc vừa qua): từ tháng 8 đã tính sang Tết năm sau.
const CAN = ['Canh', 'Tân', 'Nhâm', 'Quý', 'Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ'];
const CHI = ['Thân', 'Dậu', 'Tuất', 'Hợi', 'Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi'];
export function tetYear(now = new Date()) {
  const year = now.getFullYear() + (now.getMonth() >= 7 ? 1 : 0);
  return { year, name: `${CAN[year % 10]} ${CHI[year % 12]}` };
}

export const slug =(s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30) || 'ky-uc';

// Thu nhỏ ảnh để hộp gửi được qua Zalo: cạnh dài tối đa 1280px, JPEG.
export async function shrinkImage(file, max = 1280) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = () => reject(new Error('Không đọc được ảnh này'));
      i.src = url;
    });
    const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(img.naturalWidth * k));
    c.height = Math.max(1, Math.round(img.naturalHeight * k));
    const g = c.getContext('2d');
    g.fillStyle = '#fff';
    g.fillRect(0, 0, c.width, c.height);
    g.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.82);
  } finally { URL.revokeObjectURL(url); }
}

// Lưu tệp: chia sẻ thẳng sang Zalo nếu máy hỗ trợ, không thì tải về.
export async function saveFile(blob, name, text = '') {
  const file = new File([blob], name, { type: blob.type });
  if (navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file], text }); return 'shared'; } catch (e) { if (e.name === 'AbortError') return 'cancel'; }
  }
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  return 'downloaded';
}
