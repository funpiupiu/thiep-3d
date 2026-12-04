// Soạn lời chúc theo đúng xưng hô tiếng Việt, từ vài lựa chọn. Câu tự viết, không dùng AI, không gửi đi đâu.
// {you} {me}: cách gọi; {You} {Me}: viết hoa đầu câu.

export const RELATIONS = [
  { id: 'lover', name: 'Người yêu, vợ chồng', you: 'em', me: 'anh', occasions: ['love', 'birthday', 'season'] },
  { id: 'parents', name: 'Ba mẹ', you: 'mẹ', me: 'con', occasions: ['family', 'birthday', 'season'] },
  { id: 'grand', name: 'Ông bà', you: 'bà', me: 'cháu', occasions: ['season', 'birthday', 'family'] },
  { id: 'teacher', name: 'Thầy cô', you: 'cô', me: 'em', occasions: ['teacher', 'birthday', 'season'] },
  { id: 'friend', name: 'Bạn bè', you: 'bạn', me: 'mình', occasions: ['birthday', 'farewell', 'season'] },
  { id: 'kid', name: 'Con, em nhỏ', you: 'con', me: 'ba mẹ', occasions: ['birthday', 'season'] },
  { id: 'couple', name: 'Cô dâu chú rể', you: 'hai bạn', me: 'mình', occasions: ['wedding'] },
  { id: 'work', name: 'Đồng nghiệp, khách hàng', you: 'anh', me: 'em', occasions: ['season', 'birthday', 'farewell'] },
];

export const TONES = [['warm', 'Ấm áp'], ['bright', 'Vui vẻ'], ['formal', 'Trang trọng']];

const LINES = {
  birthday: {
    warm: ['Hôm nay là ngày thế giới có {you}, và {me} biết ơn ngày ấy rất nhiều. Chúc {you} tuổi mới bình an, được yêu thương đủ đầy.', 'Thêm một tuổi, mong {you} thêm những sớm mai nhẹ lòng và những người thương ở cạnh. {Me} luôn ở đây.'],
    bright: ['Bánh đã sẵn, nến đã thắp, chỉ chờ {you} ước thôi! Chúc {you} tuổi mới cười thật nhiều và ước gì được nấy.', 'Tuổi mới rồi đó {you} ơi! {Me} chúc {you} ăn ngon, ngủ khoẻ, đi thật nhiều nơi và vui hết cỡ.'],
    formal: ['Nhân ngày sinh nhật, {me} kính chúc {you} dồi dào sức khoẻ, an vui và luôn gặp nhiều điều tốt lành.', '{Me} xin gửi tới {you} lời chúc mừng sinh nhật trân trọng nhất. Chúc {you} một tuổi mới thành công và hạnh phúc.'],
  },
  love: {
    warm: ['Cảm ơn {you} đã biến những ngày bình thường thành điều {me} muốn nhớ mãi. Mình đi tiếp cùng nhau nhé.', 'Giữa bao nhiêu ngả đường, {me} vẫn chọn con đường có {you} ở cuối mỗi ngày.'],
    bright: ['Báo cáo {you}: trái tim {me} vẫn chạy tốt, chỉ hơi nhanh mỗi khi thấy {you} thôi. Yêu {you} nhiều!', '{Me} không giỏi nói lời hay, nên làm hẳn một thế giới nhỏ tặng {you}. Trong đó chỗ nào cũng có {you}.'],
    formal: ['Cảm ơn {you} đã cùng {me} đi qua những tháng năm vừa rồi. {Me} trân trọng từng ngày mình có nhau.', 'Nhân ngày đặc biệt của hai ta, {me} muốn nói lời cảm ơn và lời hứa: {me} sẽ luôn ở bên {you}.'],
  },
  wedding: {
    warm: ['Chúc {you} một đời bên nhau, đủ nắng để ấm và đủ mưa để thêm thương.', 'Từ hôm nay có một mái nhà mới. {Me} chúc tổ ấm của {you} luôn đầy tiếng cười.'],
    bright: ['Cuối cùng cũng tới ngày này! {Me} chúc {you} yêu nhau mãi như ngày đầu, cãi nhau thì nhớ làm lành thật nhanh.', 'Chúc mừng {you} chính thức về chung một nhà, chung một bữa cơm và chung cả chiếc điều khiển!'],
    formal: ['Trân trọng chúc mừng {you} trong ngày trọng đại. Kính chúc trăm năm hạnh phúc, sắt son bền lâu.', '{Me} xin gửi lời chúc phúc tới {you} và hai gia đình. Chúc {you} thuận hoà, viên mãn.'],
  },
  teacher: {
    warm: ['Con đường {me} đi hôm nay có ánh đèn {you} thắp từ những năm xưa. {Me} cảm ơn {you} rất nhiều.', 'Cảm ơn {you} đã kiên nhẫn gieo từng hạt mầm. {Me} lớn lên từ những điều {you} dạy.'],
    bright: ['{You} ơi, {me} vẫn nhớ bài {you} giảng và cả những lần {you} nhắc giữ trật tự! Chúc {you} luôn vui và thật nhiều hoa.', 'Gửi {you} một thế giới nhỏ thay cho điểm mười. Chúc {you} mỗi ngày đến lớp đều rộn tiếng cười.'],
    formal: ['{Me} kính chúc {you} dồi dào sức khoẻ, giữ mãi ngọn lửa yêu nghề và nụ cười hiền.', 'Với tất cả lòng biết ơn, {me} kính chúc {you} an vui, hạnh phúc và gặt hái nhiều mùa quả ngọt.'],
  },
  family: {
    warm: ['Đi xa đến đâu, nơi {me} muốn về vẫn là nơi có {you}. {Me} thương {you} nhiều lắm.', 'Có những lời {me} ít khi nói: {me} cảm ơn {you}, vì tất cả, mỗi ngày.'],
    bright: ['{You} ơi, {me} gửi {you} cả một vườn nhỏ, khỏi tưới mà vẫn tươi! Chúc {you} khoẻ để còn mắng {me} dài dài.', 'Hôm nay {you} nghỉ tay nhé, để {me} lo. Chúc {you} một ngày chỉ toàn chuyện vui.'],
    formal: ['{Me} kính chúc {you} luôn mạnh khoẻ, an yên và vui vầy bên con cháu.', '{Me} xin gửi tới {you} lòng biết ơn sâu nặng. Kính chúc {you} sức khoẻ và bình an.'],
  },
  season: {
    warm: ['Một mùa sum vầy nữa lại về. {Me} chúc {you} nhà ấm, lòng vui và những người thương luôn ở cạnh.', 'Mong những ngày lễ này, {you} được nghỉ ngơi, được yêu thương và có một điều ước thành thật.'],
    bright: ['Lễ tới rồi! {Me} chúc {you} ăn ngon không lo tăng cân, chơi vui không lo hết phép.', 'Chúc {you} niềm vui đầy nhà, lộc đầy túi và nụ cười đầy những tấm ảnh!'],
    formal: ['Nhân dịp lễ, {me} kính chúc {you} cùng gia đình an khang, vạn sự như ý.', '{Me} trân trọng gửi tới {you} và gia đình lời chúc sức khoẻ, bình an, thịnh vượng.'],
  },
  farewell: {
    warm: ['Mình không nói tạm biệt, chỉ hẹn nhau ở một chân trời khác. Cảm ơn {you} vì quãng đường đã đi cùng {me}.', 'Dù ở đâu, {me} vẫn ở cùng một phía với {you}. Đi thật vững nhé.'],
    bright: ['Đi xa nhớ ăn uống đàng hoàng và nhớ gọi {me}! Chúc {you} chặng mới nhiều chuyện hay để về kể.', 'Trạm tiếp theo: những điều tuyệt vời! {Me} chúc {you} lên đường thật vui.'],
    formal: ['{Me} trân trọng cảm ơn {you} vì thời gian đã đồng hành. Chúc {you} thành công trên chặng đường mới.', 'Kính chúc {you} thuận lợi ở chặng đường phía trước. Rất mong còn dịp gặp lại {you}.'],
  },
};

const SECRETS = {
  birthday: 'Điều {me} ước hôm nay: năm nào cũng được chúc {you}.', love: 'Nếu được ước lại, {me} vẫn ước gặp {you}.', wedding: 'Mong mười năm nữa, {you} vẫn nhìn nhau như hôm nay.',
  teacher: 'Cảm ơn {you} đã tin {me}, kể cả khi {me} chưa tin mình.', family: '{Me} thương {you}. Chỉ vậy thôi, mà là tất cả.', season: 'Mong mùa sau mình lại quây quần bên nhau.', farewell: 'Hẹn gặp lại {you}, vào một ngày thật đẹp trời.',
};

const MOODS = { birthday: 'sun', love: 'sunset', wedding: 'sun', teacher: 'sun', family: 'sunset', season: 'sunset', farewell: 'sunset' };

const clean = (s) => String(s || '').replace(/\s+/g, ' ').trim();
const upper = (s) => s.charAt(0).toLocaleUpperCase('vi') + s.slice(1);
const fill = (text, you, me) => text.replaceAll('{you}', you).replaceAll('{me}', me).replaceAll('{You}', upper(you)).replaceAll('{Me}', upper(me));

// Đoán cách gọi từ tên ghi trên thiệp: "Ba Mẹ" → "ba mẹ", "Cô Lan" → "cô".
const CALLS = ['ba mẹ', 'bố mẹ', 'cha mẹ', 'ông bà', 'thầy cô', 'anh chị', 'cô chú', 'vợ chồng', 'mẹ', 'má', 'ba', 'bố', 'cha', 'ông', 'bà', 'thầy', 'cô', 'chú', 'bác', 'dì', 'cậu', 'mợ', 'anh', 'chị', 'em', 'con', 'cháu', 'bạn', 'vợ', 'chồng'];
export function guessCall(name) {
  const low = clean(name).toLocaleLowerCase('vi').normalize('NFC');
  return CALLS.find((c) => low === c || low.startsWith(c + ' ')) || '';
}

// Các bản lời chúc cho một lựa chọn; kỷ niệm riêng được dệt vào nếu có.
export function compose({ occasion, tone = 'warm', you, me, memory = '' }) {
  const a = clean(you) || 'bạn', b = clean(me) || 'mình';
  const set = LINES[occasion] || LINES.birthday;
  const keep = clean(memory).replace(/[.!?…]+$/, '').slice(0, 90);
  return (set[tone] || set.warm).map((line) => {
    const text = upper(fill(line, a, b));
    return keep ? `${text} ${upper(b)} vẫn nhớ ${keep.charAt(0).toLocaleLowerCase('vi')}${keep.slice(1)}.` : text;
  });
}

// Tiêu đề bìa theo dịp; lễ Tết để trống vì mỗi mẫu đã có tên lễ riêng.
const COVERS = { birthday: 'Mừng Sinh Nhật {T}', love: 'Dành Riêng Cho {T}', wedding: 'Trăm Năm Hạnh Phúc', teacher: 'Tri Ân {T}', family: 'Thương Gửi {T}', farewell: 'Hẹn Ngày Gặp Lại' };
export function coverFor(occasion, you) {
  const name = (clean(you) || 'bạn').split(' ').map(upper).join(' ');
  return (COVERS[occasion] || '').replace('{T}', name).slice(0, 60);
}

export const secretFor = (occasion, you, me) => upper(fill(SECRETS[occasion] || SECRETS.birthday, clean(you) || 'bạn', clean(me) || 'mình'));
export const lightFor = (occasion) => MOODS[occasion] || 'sun';
