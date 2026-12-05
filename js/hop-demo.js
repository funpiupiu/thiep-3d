// Hộp mẫu để xem thử: tranh vẽ bằng mã (không dùng ảnh người thật), tên và lời nhắn là hư cấu.
const PI2 = Math.PI * 2;

function paint(draw) {
  const c = document.createElement('canvas');
  c.width = c.height = 640;
  const g = c.getContext('2d');
  draw(g, 640);
  return c.toDataURL('image/jpeg', 0.86);
}
function sky(g, s, top, bottom) {
  const grad = g.createLinearGradient(0, 0, 0, s);
  grad.addColorStop(0, top);
  grad.addColorStop(1, bottom);
  g.fillStyle = grad;
  g.fillRect(0, 0, s, s);
}
function flower(g, x, y, r, petal, heart) {
  g.fillStyle = petal;
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * PI2 - Math.PI / 2;
    g.beginPath();
    g.ellipse(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.5, r * 0.36, a, 0, PI2);
    g.fill();
  }
  g.fillStyle = heart;
  g.beginPath();
  g.arc(x, y, r * 0.22, 0, PI2);
  g.fill();
}
function branch(g, x, y, len, angle, depth, flowers) {
  if (depth === 0) return;
  const x2 = x + Math.cos(angle) * len;
  const y2 = y + Math.sin(angle) * len;
  g.strokeStyle = '#4a2a18';
  g.lineWidth = depth * 2.6;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(x2, y2);
  g.stroke();
  flowers.push([x2, y2]);
  branch(g, x2, y2, len * 0.72, angle - 0.45, depth - 1, flowers);
  branch(g, x2, y2, len * 0.68, angle + 0.5, depth - 1, flowers);
}
function mai(g, x, y, len, petal = '#ffd23a', heart = '#d9661c') {
  const spots = [];
  branch(g, x, y, len, -Math.PI / 2, 5, spots);
  for (const [fx, fy] of spots) flower(g, fx, fy, 13, petal, heart);
}

// 1. Nhà cũ ngày Tết đầu tiên
function house(g, s) {
  sky(g, s, '#ffd7a0', '#f6a86b');
  g.fillStyle = '#ffe9b0';
  g.beginPath(); g.arc(470, 150, 60, 0, PI2); g.fill();
  g.fillStyle = '#8fb36a'; g.fillRect(0, 470, s, 170);
  g.fillStyle = '#f2e3c4'; g.fillRect(150, 300, 300, 190);
  g.fillStyle = '#a5402c';
  g.beginPath(); g.moveTo(120, 310); g.lineTo(300, 190); g.lineTo(480, 310); g.closePath(); g.fill();
  g.fillStyle = '#6b3b22'; g.fillRect(270, 380, 60, 110);
  g.fillStyle = '#b8d4e8'; g.fillRect(180, 350, 60, 50); g.fillRect(360, 350, 60, 50);
  g.fillStyle = '#d4202a'; g.fillRect(250, 330, 16, 70); g.fillRect(334, 330, 16, 70);
  mai(g, 540, 520, 90);
  g.fillStyle = '#a5402c'; g.fillRect(515, 500, 50, 40);
}
// 2. Cả nhà gói bánh chưng
function banhChung(g, s) {
  sky(g, s, '#f7e2b8', '#e7c58f');
  g.fillStyle = '#8a5a34'; g.fillRect(0, 430, s, 210);
  const one = (x, y, w) => {
    g.fillStyle = '#2f6e2c'; g.fillRect(x, y, w, w * 0.55);
    g.fillStyle = '#3f8a38'; g.fillRect(x, y, w, w * 0.12);
    g.fillStyle = '#efe1b4';
    for (const k of [0.3, 0.7]) { g.fillRect(x + w * k - 3, y, 6, w * 0.55); }
    g.fillRect(x, y + w * 0.25, w, 6);
  };
  one(120, 330, 200); one(330, 350, 180); one(220, 230, 170);
  g.strokeStyle = '#3f8a38'; g.lineWidth = 3;
  for (let i = 0; i < 4; i++) { g.save(); g.translate(80 + i * 140, 520); g.rotate(-0.3 + i * 0.2); g.fillStyle = '#4c9a40'; g.beginPath(); g.ellipse(0, 0, 70, 22, 0, 0, PI2); g.fill(); g.restore(); }
}
// 3. Câu đối đỏ
function cauDoi(g, s) {
  sky(g, s, '#fff1d2', '#f2d29a');
  for (const x of [110, 430]) {
    g.fillStyle = '#c41d24'; g.fillRect(x, 70, 100, 500);
    g.strokeStyle = '#f0c25a'; g.lineWidth = 4; g.strokeRect(x + 8, 78, 84, 484);
    g.fillStyle = '#1d1208'; g.font = 'italic 700 46px Georgia, serif'; g.textAlign = 'center';
    (x < 300 ? ['Phúc', 'Lộc', 'Đầy', 'Nhà'] : ['An', 'Khang', 'Thịnh', 'Vượng']).forEach((w, i) => g.fillText(w, x + 50, 150 + i * 120));
  }
  flower(g, 320, 300, 48, '#ffd23a', '#d9661c');
  flower(g, 305, 410, 28, '#ffb3c4', '#e0507a');
  flower(g, 338, 200, 24, '#ffd23a', '#d9661c');
}
// 4. Pháo hoa giao thừa
function phaoHoa(g, s) {
  sky(g, s, '#0b1030', '#2a1a45');
  const shell = (x, y, r, c) => {
    g.strokeStyle = c; g.lineWidth = 3;
    for (let i = 0; i < 28; i++) { const a = (i / 28) * PI2; g.beginPath(); g.moveTo(x + Math.cos(a) * r * 0.2, y + Math.sin(a) * r * 0.2); g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); g.stroke(); g.fillStyle = c; g.beginPath(); g.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, 4, 0, PI2); g.fill(); }
  };
  shell(190, 180, 120, '#ffd24a'); shell(450, 140, 95, '#ff6a8a'); shell(380, 300, 80, '#8ad8ff');
  g.fillStyle = '#140c22';
  for (let i = 0; i < 9; i++) { const h = 90 + ((i * 53) % 120); g.fillRect(i * 74, 640 - h, 66, h); }
  g.fillStyle = '#ffd98a';
  for (let i = 0; i < 40; i++) g.fillRect((i * 97) % 620 + 10, 560 + ((i * 31) % 70), 8, 10);
}
// 5. Mâm ngũ quả
function nguQua(g, s) {
  sky(g, s, '#f8e6c8', '#e9c08c');
  g.fillStyle = '#b07a3c'; g.beginPath(); g.ellipse(320, 470, 250, 70, 0, 0, PI2); g.fill();
  g.fillStyle = '#d89a50'; g.beginPath(); g.ellipse(320, 455, 230, 58, 0, 0, PI2); g.fill();
  const fruit = (x, y, r, c) => { const gr = g.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r); gr.addColorStop(0, '#fff6d0'); gr.addColorStop(0.25, c); gr.addColorStop(1, c); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, PI2); g.fill(); };
  fruit(320, 300, 95, '#f3d23a');
  fruit(200, 390, 70, '#f28a16'); fruit(440, 390, 70, '#f28a16');
  fruit(270, 420, 55, '#e03a2a'); fruit(380, 420, 55, '#7fb23a');
  g.fillStyle = '#2f7a32';
  g.beginPath(); g.ellipse(320, 200, 60, 18, -0.5, 0, PI2); g.fill();
}

export function demoBox() {
  return {
    to: 'Bà Nội',
    title: 'Hộp Ký Ức Tết của nhà mình',
    from: 'Cả nhà con cháu',
    lixi: true,
    music: 'tetXuan',
    letter: 'Bà ơi,\nNăm nào cũng vậy, Tết của nhà mình bắt đầu từ căn bếp của bà: nồi bánh chưng sôi lục bục, mùi lá dong, tiếng bà gọi cả nhà vào ăn cơm.\nNăm nay con cháu gom lại từng mảnh ký ức, để bà biết rằng những điều nhỏ bé bà làm đã thành ký ức đẹp nhất của tụi con.\nChúc bà mạnh khoẻ, sống thật lâu với con cháu. Cả nhà thương bà nhiều lắm!',
    items: [
      { name: 'Ba', year: '1995', caption: 'Tết đầu tiên ở nhà mới', text: 'Năm đó nhà còn nghèo, nhưng mẹ vẫn mua được cành mai to nhất xóm. Con nhớ mãi mùi sơn mới và tiếng pháo đầu ngõ.', photo: paint(house) },
      { name: 'Cô Út', year: '2003', caption: 'Cả nhà gói bánh chưng', text: 'Mẹ dạy con gói bánh mà con gói méo hoài. Mẹ cười bảo: bánh méo nhưng nhân thì đầy, như tấm lòng mình vậy.', photo: paint(banhChung) },
      { name: 'Chị Hai', year: '2010', caption: 'Bà dạy cháu viết câu đối', text: 'Chữ “Phúc” đầu tiên cháu viết dán ngay cửa chính. Bà khen mãi, giờ cháu vẫn giữ tờ giấy đỏ đó.', photo: paint(cauDoi) },
      { name: 'Bé Na', year: '2016', caption: 'Giao thừa trên sân thượng', text: 'Năm đó con được thức tới giao thừa lần đầu, bà ôm con xem pháo hoa và kể chuyện ông Táo.', photo: paint(phaoHoa) },
      { name: 'Anh Tư', year: '2021', caption: 'Tết xa nhà', text: 'Năm con không về được, bà gọi video, giơ nồi thịt kho trứng lên cho con xem. Con khóc mà cười. Năm nay con về rồi bà ơi!' },
      { name: 'Mẹ', year: '2026', caption: 'Mâm ngũ quả năm nay', text: 'Mâm ngũ quả vẫn bày theo cách của mẹ: cầu, dừa, đủ, xoài, sung, cầu vừa đủ xài sung túc.', photo: paint(nguQua) },
    ],
  };
}
