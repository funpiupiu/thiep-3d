# Nhật ký cập nhật – Thiệp 3D Studio

Mới nhất ở trên cùng. Giờ Việt Nam (GMT+7), ghi lúc hoàn thành. Các mục từ 2026-12-03 trở về trước được ghi bù theo lịch sử làm việc: giờ có dấu `~` là lúc bắt đầu phần việc, và số phiên bản bắt đầu từ lần công khai đầu tiên (1.0.0).

## Mẫu cho mỗi bản cập nhật

```
## PHIÊN BẢN – NĂM-THÁNG-NGÀY GIỜ:PHÚT – Tên bản
**Tóm tắt:** người dùng được gì, một hai câu.
**Yêu cầu:** vì sao có bản này.
**Thêm mới:** từng tính năng, ở đâu, dùng thế nào.
**Sửa lỗi:** triệu chứng → nguyên nhân → cách sửa.
**Cải tiến:** trước → sau.
**Tệp thay đổi:** tệp – thay đổi gì.
**Kiểm thử:** số bài, tốc độ, đã thử ở đâu.
**Giới hạn đã biết:** điều chưa làm, chưa thử.
**Công khai:** mã commit và địa chỉ, hoặc "chưa đẩy".
```

Số phiên bản: tăng số cuối khi sửa lỗi hoặc việc nhỏ, số giữa khi thêm tính năng, số đầu khi thay đổi lớn. Mục nào không có nội dung thì ghi "Không".

---

## 1.11.0 – 2026-12-04 19:27 – Nhạc Giáng Sinh và nhạc Tết, quả cầu tuyết, tuyết rơi, tiếng chuông khi chạm
**Tóm tắt:**
- Mỗi mẫu Noel và Tết có nhạc riêng.
- Thiệp Noel có tuyết rơi suốt lúc xem.
- Chạm vào nhà thờ nghe chuông ngân, chạm tuần lộc nghe lục lạc, chạm lò sưởi nghe lửa lách tách.
- Người nhận có thêm **quả cầu tuyết**: chạm hoặc lắc điện thoại, tuyết bay tung rồi tụ lại thành lời chúc của người gửi.

**Yêu cầu:** thêm nhạc Giáng Sinh và nhạc Tết riêng; nâng cấp từng thiệp cho đẹp và trải nghiệm sâu sắc hơn, tập trung vào thiệp Giáng Sinh.

**Thêm mới:**
- **4 bản nhạc mới** (ô Nhạc nền):
  - **Leng keng Noel**: giai điệu Jingle Bells (1857), kèm tiếng lục lạc theo nhịp.
  - **Đêm yên bình**: giai điệu Silent Night (1818), nhịp 3/4 chậm, êm.
  - **Hoa xuân**: bài Tết tự sáng tác, âm giai ngũ cung, có trống nhẹ.
  - **Trống lân**: bài Tết tự sáng tác, nhịp nhanh, có trống và chũm chọe "tùng tùng xèng".
  - Hai giai điệu Giáng Sinh đã thuộc phạm vi công cộng, ghi rõ nguồn trong `THIRD-PARTY.md`. Không dùng bài Tết nào còn bản quyền.
- **Nhạc theo mẫu**:
  - Leng keng Noel: Giáng Sinh, Cây Thông & Đoàn Tàu, Làng Tuyết, Phố Kẹo.
  - Đêm yên bình: Nhà Thờ, Hang Đá, Lò Sưởi.
  - Hoa xuân: Tết Sum Vầy, Chợ Hoa.
  - Trống lân: Múa Lân.
  - Êm dịu: Trung Thu.
  - Đổi mẫu thì đổi nhạc theo, trừ khi người dùng đã tự chọn bản khác. Trang xem thử mẫu cũng phát đúng nhạc của mẫu.
- **Tuyết rơi** nhẹ, liên tục trong 7 mẫu Giáng Sinh. Tự tắt khi máy bật giảm chuyển động và khi quay video.
- **Tiếng khi chạm vật** (người nhận):
  - Nhà thờ: chuông đồng ba hồi.
  - Ông già Noel, tuần lộc: lục lạc.
  - Lò sưởi: lửa lách tách.
  - Cây thông, đèn ông sao, gậy kẹo: tiếng lấp lánh.
  - Thiên thần, các em hát thánh ca: hợp âm sáng.
  - Lân, trống, Ông Địa, dây pháo: tiếng trống lân.
- **Quả cầu tuyết** (bước Bất ngờ, ô "Thêm quả cầu tuyết Giáng Sinh"; bật sẵn với 7 mẫu Noel):
  - Người gửi có thể viết câu cho tuyết tụ thành, tối đa 60 ký tự, ví dụ "Mãi bên nhau nhé". Để trống thì chọn ngẫu nhiên một câu chúc có sẵn.
  - Người nhận gặp bước "Có một quả cầu tuyết nhỏ → Lắc quả cầu tuyết".
  - Trong cầu là cảnh thu nhỏ: nhà thờ với mẫu Nhà Thờ và Hang Đá, cây thông và ngôi nhà với các mẫu khác. Đế gỗ ghi "Gửi Na".
  - Chạm hoặc lắc điện thoại (iPhone hỏi quyền ở lần chạm đầu) thì quả cầu rung, tuyết bay tung, rồi hàng nghìn bông tuyết bay về tụ thành câu chúc. Câu chúc hiện cả bằng chữ bên dưới.
  - Đóng lại thì pháo hoa giấy rơi và mạch xem đi tiếp.

**Sửa lỗi:** Không.

**Cải tiến:**
- **Mẫu "Giáng Sinh" gốc**:
  - Bỏ đèn lồng và hai bé mặc đồ Tết, thay bằng đèn ông sao, các em hát thánh ca và tuần lộc.
  - Phông mới: cực quang, dây đèn màu, rừng thông phủ tuyết, tuyết rơi.
- **Mẫu "Cây Thông & Đoàn Tàu"**: quà vẽ đẹp hơn, thêm gậy kẹo và đèn ông sao.
- Trang xem thử mẫu bật sẵn lì xì hoặc quả cầu tuyết theo mẫu, để người xem thử thấy đủ trải nghiệm.
- Nhạc nền hỗ trợ trống, chũm chọe, lục lạc theo nhịp.

**Tệp thay đổi:**
- Mới: `public/js/globe.js` (quả cầu tuyết).
- `public/js/music.js`: 4 bản nhạc, trống theo nhịp, 6 tiếng hiệu ứng mới.
- `public/js/themes.js`: nhạc theo mẫu, cờ `snow`, `globe`, đổi vật của 2 mẫu Noel cũ.
- `public/js/scene.js`: tuyết rơi, báo tên vật được chạm.
- `public/js/viewer.js`: tiếng khi chạm, quả cầu tuyết, mẫu xem thử bật đủ tính năng.
- `public/js/journey.js`: bước quả cầu tuyết.
- `public/js/main.js`, `public/studio.html`: ô quả cầu tuyết, đổi nhạc theo mẫu.
- `public/js/link.js`, `server.js`: trường `globe`, `globeText`.
- `public/js/art-season.js`: phông mới cho mẫu Giáng Sinh.
- `public/css/viewer.css`: quả cầu tuyết, hiệu ứng rung.
- `THIRD-PARTY.md`, `scripts/licenses.mjs`: nguồn hai giai điệu phạm vi công cộng.
- `public/thumbs/christmas.jpg`, `trainTree.jpg`: chụp lại.
- `scripts/test.mjs`, `scripts/e2e.mjs`: thêm 2 bài đơn vị và 1 bài giao diện. Bài "mọi bản nhạc phát ra tiếng" giờ tự lấy mọi bản đang có, thay vì danh sách ghi cứng 4 bản cũ.
- `package.json` 1.11.0.

**Kiểm thử:**
- 40 bài đơn vị và 48 bài giao diện, tổng 88 bài.
- Bài mới:
  - nhịp và nốt trầm của 4 bản nhạc khớp nhau;
  - mỗi mẫu trỏ tới bản nhạc có thật;
  - quả cầu tuyết chia dòng, câu mặc định, đi qua liên kết, dữ liệu lạ bị chặn;
  - mở thiệp Làng Tuyết ở cỡ 375px: đi tới bước quả cầu, quả cầu nằm trọn trong hộp, chạm thì hiện "Mãi bên nhau", mạch đi tiếp sang điều ước;
  - ở studio, chọn Nhà Thờ thì nhạc thành Đêm yên bình và bật quả cầu; chọn Múa Lân thì nhạc thành Trống lân và bật lì xì; nhạc tự chọn được giữ khi đổi mẫu.
- Đã xem ảnh chụp quả cầu tuyết ở cỡ 390px với mẫu Nhà Thờ và Làng Tuyết. Sau khi xem, đã đổi chữ tuyết sang nét đậm, dày hơn, đặt cao hơn để không đè lên nhà thờ.

**Giới hạn đã biết:**
- Chưa nghe thử nhạc và tiếng hiệu ứng trên loa điện thoại thật; mới kiểm tra rằng mọi bản đều phát ra tiếng.
- Lắc máy cần cảm biến chuyển động; máy tính chỉ dùng chạm hoặc bấm chuột.
- Video dọc chưa có cảnh quả cầu tuyết.

**Công khai:** chưa đẩy.

## 1.10.0 – 2026-12-04 19:07 – Thêm 3 mẫu Giáng Sinh nhiều màu: Nhà Thờ, Hang Đá, Phố Kẹo
**Tóm tắt:** thêm 3 mẫu Giáng Sinh nhiều màu, nhiều hình, có nhà thờ. Giáng Sinh giờ có 7 mẫu, toàn bộ có 26 mẫu.

**Yêu cầu:** người dùng muốn thêm nhiều mẫu Giáng Sinh đẹp, nhiều màu sắc, nhiều hình ảnh, có hình nhà thờ.

**Thêm mới:**
- **Nhà Thờ Đêm Thánh**:
  - Nhà thờ trắng ba tháp mái xanh có thánh giá vàng. Có cửa sổ hoa hồng kính màu 12 cánh cầu vồng, cửa sổ vòm kính màu ở hai tháp và hai bên. Đồng hồ tháp chuông, chuông vàng, cửa chính sáng ấm có vòng nguyệt quế, dây đèn màu viền mái.
  - Đèn ông sao đỏ, vàng, xanh treo lơ lửng.
  - Ba em hát thánh ca áo đỏ, xanh dương, xanh lá cầm sách hát, nốt nhạc bay quanh.
  - Hai cây thông trang trí, chậu hoa trạng nguyên, quà, gậy kẹo.
  - Phông: đêm tím có sao chổi, đèn mờ nhiều màu, phố đêm. Nền: quảng trường lát đá, thảm đỏ dẫn vào cửa nhà thờ.
- **Hang Đá Bê-lem**:
  - Hang đá mái rơm. Mẹ Maria áo choàng xanh, Thánh Giuse cầm gậy, Hài Nhi trong máng cỏ toả sáng, ngôi sao trên mái.
  - Thiên thần cánh trắng, vầng hào quang vàng, thổi kèn bay lơ lửng.
  - Đàn cừu, hai cây dừa, đèn ông sao, hoa trạng nguyên, quà.
  - Phông: trời chạng vạng tím hồng, ngôi sao lớn toả tia, nhà thờ nhỏ trên đồi. Nền: rơm vàng.
- **Phố Kẹo Ngọt Noel**:
  - Nhà bánh gừng phủ kem trắng, kẹo dẻo nhiều màu trên mái, cửa hồng, kẹo bạc hà.
  - Kẹo mút xoáy cầu vồng, gậy kẹo, hai chú lính đồ chơi, người tuyết, gấu ôm quà, hộp quà.
  - Phông: sọc kẹo pastel, mây, bóng bay 7 màu, cốm màu rắc khắp. Nền: ô cờ hồng trắng rắc cốm.
- Cả 3 mẫu nằm trong dịp "Lễ Tết", xếp ngay sau mẫu Giáng Sinh gốc.

**Sửa lỗi:** quầng sáng của sao, đèn ông sao, nến bị viền giấy cắt thành một đĩa tròn màu kem quanh hình. Nguyên nhân là viền giấy được cắt theo mọi điểm có màu, kể cả quầng sáng mờ. Cách sửa: trong hình cắt, quầng sáng chỉ phủ lên phần giấy đã vẽ. Sửa này áp dụng cho cả 4 mẫu của bản 1.9.0.

**Cải tiến:**
- Ảnh thu nhỏ của 7 mẫu mùa lễ được chụp lại sau khi sửa quầng sáng.
- Hạn mức gói trang người nhận nâng từ 750 KB lên 800 KB. Gói nhúng trong tệp thiệp, nay 761 KB vì có tranh của 7 mẫu mới; thêm 11 KB không ảnh hưởng đáng kể khi gửi tệp.
- Bài kiểm tra đồng bộ gói theo dõi thêm `art-season.js`.

**Tệp thay đổi:**
- `public/js/art-season.js`: thêm 11 hình mới, 3 phông, 3 nền; sửa quầng sáng.
- `public/js/themes.js`: 3 mẫu mới.
- `public/js/occasions.js`: xếp mẫu mới vào dịp Lễ Tết.
- Mới: `public/thumbs/xmasChurch.jpg`, `xmasNativity.jpg`, `xmasCandy.jpg`. Chụp lại ảnh thu nhỏ của 4 mẫu bản 1.9.0.
- `public/bang-gia.html`, `README.md`, `scripts/e2e.mjs`: 26 mẫu.
- `scripts/test.mjs`: hạn mức gói 800 KB, theo dõi `art-season.js`.
- `public/vendor/viewer.js`: dựng lại gói.
- `package.json` 1.10.0.

**Kiểm thử:**
- 38 bài đơn vị và 47 bài giao diện, tổng 85 bài, đạt hết. Bài dựng mọi mẫu chạy cả 26 mẫu: đủ sáng, đủ màu, trong giới hạn tam giác, lời chúc không bị che.
- Đã xem ảnh chụp toàn cảnh và cận cảnh của cả 3 mẫu mới.

**Giới hạn đã biết:**
- Chưa có nhạc Giáng Sinh riêng.
- Chưa thử trên điện thoại thật.

**Công khai:** đẩy lúc 2026-12-04 19:15, commit `52d5710` (gộp 1.8.0, 1.9.0, 1.10.0) – https://funpiupiu.github.io/thiep-3d/

## 1.9.0 – 2026-12-04 18:58 – Thêm 4 mẫu Giáng Sinh và Tết
**Tóm tắt:** thêm 2 mẫu Giáng Sinh và 2 mẫu Tết, nâng tổng số từ 19 lên 23 mẫu. Mỗi mẫu có cảnh, phông, nền và lời chúc riêng.

**Yêu cầu:** người dùng yêu cầu thêm các mẫu Giáng Sinh và Tết.

**Thêm mới:**
- **Làng Tuyết Đêm Noel**:
  - Phông: trời đêm có cực quang, trăng tròn, xe tuần lộc bay ngang trăng, làng nhỏ sáng đèn, tuyết rơi.
  - Cảnh: ngôi nhà mái phủ tuyết có ống khói, cửa sổ sáng ấm, vòng nguyệt quế, dây đèn màu; ba cây thông phủ tuyết; ông già Noel vác túi quà; tuần lộc mũi đỏ; gậy kẹo, chồng quà. Nền tuyết có dấu chân.
- **Đêm Noel Bên Lò Sưởi**:
  - Phông: tường xanh, cửa sổ nhìn ra đêm tuyết, dây kim tuyến và đèn.
  - Cảnh: lò sưởi gạch có lửa cháy, bốn chiếc tất, nến; cây thông lớn có ngôi sao và quả châu; ghế bành đỏ vắt chăn len kẻ ô; mèo cam ngủ trên đệm; hai cốc ca cao; hộp quà. Nền sàn gỗ có thảm tròn.
  - Nằm cả trong dịp Tình yêu.
- **Chợ Hoa Ngày Tết**:
  - Phông: dãy phố nhiều màu cắm cờ, dây đèn lồng, cánh hoa bay.
  - Cảnh: xe đạp chở đào, mai và giỏ cúc vạn thọ; cây quất treo bao lì xì; cành đào; cô gái áo dài đỏ cầm cành đào; chậu cúc vạn thọ. Nền gạch lát có cánh hoa.
  - Nằm cả trong dịp Cha mẹ.
- **Múa Lân Đón Xuân**:
  - Phông: pháo hoa, mái nhà cổ, hàng đèn lồng.
  - Cảnh: con lân có đầu, thân vảy và chân người múa; Ông Địa cầm quạt; trống lân; hai dây pháo, đèn lồng, chậu đào, dưa hấu "Lộc". Nền đỏ rắc xác pháo.
- Cả 4 mẫu nằm trong dịp "Lễ Tết". Hai mẫu Tết mới và mẫu Tết Sum Vầy bật sẵn trò bốc lì xì.
- Mọi hình vẽ bằng mã (canvas), phong cách giấy cắt viền mực, không dùng ảnh hay hình của bên khác nên an toàn bản quyền khi bán.

**Sửa lỗi:** Không.

**Cải tiến:** trò bốc lì xì không còn gắn cứng với mẫu Tết Sum Vầy mà theo cờ `lixi` của từng mẫu.

**Tệp thay đổi:**
- Mới: `public/js/art-season.js` (16 hình mới, 4 phông, 4 nền), `public/thumbs/xmasVillage.jpg`, `xmasHearth.jpg`, `tetMarket.jpg`, `tetLion.jpg`.
- `public/js/themes.js`: 4 mẫu mới, cờ `lixi`.
- `public/js/scene.js`: nạp tranh mới.
- `public/js/occasions.js`: xếp mẫu mới vào dịp Lễ Tết, Tình yêu, Cha mẹ.
- `public/js/main.js`: bật lì xì theo cờ của mẫu.
- `public/bang-gia.html`, `README.md`: 23 mẫu.
- `scripts/e2e.mjs`: bài dựng mọi mẫu đổi tên thành 23 mẫu.
- `package.json` 1.9.0.

**Kiểm thử:**
- 38 bài đơn vị và 47 bài giao diện, tổng 85 bài, đạt hết.
- Bài dựng mọi mẫu chạy cả 4 mẫu mới: đủ sáng, đủ màu, trong giới hạn tam giác, lời chúc không bị che.
- Đã xem ảnh chụp từng mẫu ở góc toàn cảnh và cận cảnh. Sau khi xem, đã sửa:
  - mũi lân, thêm râu;
  - dời đèn lồng đang che chữ ký;
  - gạch lò sưởi lòi ra mép;
  - chăn trên ghế bành.
- Trang chủ cỡ 375px, lọc "Lễ Tết": hiện đủ 8 mẫu, ảnh thu nhỏ tải đủ, không cuộn ngang.

**Giới hạn đã biết:**
- Mẫu mới nằm cuối danh sách "Tất cả" ở trang chủ.
- Chưa có nhạc Giáng Sinh riêng; mẫu Noel dùng nhạc hộp nhạc.
- Chưa thử trên điện thoại thật.

**Công khai:** đẩy lúc 2026-12-04 19:15, commit `52d5710` (gộp 1.8.0, 1.9.0, 1.10.0) – https://funpiupiu.github.io/thiep-3d/

## 1.8.0 – 2026-12-04 18:34 – Gửi riêng tên cho nhiều người, bốc lì xì đầu năm
**Tóm tắt:**
- Một mẫu thiệp gửi được cho cả danh sách: mỗi người nhận một liên kết mang đúng tên mình, lời chúc cũng gọi đúng tên. Hợp chúc Tết khách hàng, họ hàng, cả lớp.
- Thiệp có thêm trò **bốc lì xì**: người nhận chọn một trong sáu bao đỏ và nhận một câu lộc đầu năm kèm số may mắn.

**Yêu cầu:** tiếp tục cải tiến, tư duy sáng tạo. Còn khoảng 2 tháng tới Tết Đinh Mùi (6/2/2027), mùa gửi thiệp lớn nhất năm, nên hai tính năng đều nhắm vào dịp này. Gửi riêng tên cũng là lý do rõ để chủ cửa hàng mua gói trả phí.

**Thêm mới:**
- **Gửi riêng tên cho nhiều người** (bước Gửi, nút ngay dưới "Sao chép liên kết thiệp"):
  - Dán danh sách tên, mỗi dòng một tên; dấu phẩy, chấm phẩy cũng tách được. Tên trùng tự bỏ, tối đa 300 người.
  - Tên người nhận cũ trong bìa, tiêu đề và lời chúc được đổi thành tên từng người. Ví dụ thiệp viết cho "Ông Bà" thành "Chị Lan", "Anh Tú".
  - Mỗi dòng có nút **Sao chép**, và nút **Gửi** mở bảng chia sẻ của điện thoại. Dòng đã gửi chuyển xanh, "Đã chép ✓", để biết còn ai chưa gửi.
  - **Sao chép tất cả**: dạng "Tên: liên kết", mỗi người một đoạn. **Tải bảng (.csv)**: mở được bằng Excel, đúng dấu tiếng Việt.
  - Bản miễn phí làm liên kết cho 3 người đầu. Gói Trọn Vẹn không giới hạn. Bảng giá thêm dòng so sánh.
  - Chỉ dùng cho thiệp gửi được bằng liên kết, tức thiệp không có ảnh và giọng nói.
- **Bốc lì xì đầu năm** (bước Bất ngờ, ô "Thêm trò bốc lì xì đầu năm"):
  - Người gửi tự viết tối đa 8 câu lộc riêng, mỗi dòng một câu, ví dụ "Hè này cả nhà đi Đà Lạt". Để trống thì dùng 15 câu chúc có sẵn.
  - Người nhận gặp bước "Có sáu bao lì xì đầu năm → Bốc lì xì" trong mạch xem, sau quà và trước điều ước.
  - Mỗi người bốc một bao. Bao được chọn nổi lên, các bao khác mờ đi, pháo hoa nổ, hiện "Lộc đầu năm của Bà Ngoại", câu lộc và số may mắn 2 chữ số.
  - Nút **Khoe lộc** chia sẻ hoặc sao chép câu lộc để khoe lên Zalo.
  - Chọn mẫu Tết Sum Vầy thì trò này bật sẵn, bỏ được.

**Sửa lỗi:** Không.

**Cải tiến:**
- Bảng Gói Trọn Vẹn ở bước Gửi và trang Bảng giá nêu thêm quyền gửi riêng tên không giới hạn.
- Liên kết thiệp và máy chủ nhận thêm hai trường `lixi` (chỉ nhận đúng `true`) và `lucky` (tối đa 300 ký tự).

**Tệp thay đổi:**
- Mới: `public/js/many.js` (tách tên, đổi tên, bảng csv), `public/js/lixi.js` (câu lộc, chia bao, hộp bốc lì xì).
- `public/studio.html`: ô lì xì, nút và hộp "Gửi riêng tên".
- `public/js/main.js`: trường mới, bật sẵn với mẫu Tết, dựng danh sách liên kết, giới hạn 3 người cho bản miễn phí.
- `public/js/viewer.js`, `public/js/journey.js`: bước bốc lì xì.
- `public/js/link.js`, `server.js`: trường `lixi`, `lucky`.
- `public/css/viewer.css`: bao lì xì; `public/css/app.css`: danh sách gửi.
- `public/bang-gia.html`: hai dòng so sánh mới.
- `scripts/test.mjs`, `scripts/e2e.mjs`: thêm 2 bài mỗi tệp.
- `package.json` 1.8.0.

**Kiểm thử:**
- 38 bài đơn vị và 47 bài giao diện, tổng 85 bài, đạt hết.
- Bài mới: tách tên và bỏ trùng; đổi tên trong lời chúc; bảng csv có BOM và ngoặc kép; sáu bao đủ câu khác nhau; lộc riêng đi qua liên kết; dữ liệu lạ `lixi: 'yes'` bị chặn.
- Thử trên bản web tĩnh ở cỡ điện thoại 390px: chọn mẫu Tết bật lì xì; 5 tên có một tên trùng ra 3 liên kết và báo còn 1 người; mở liên kết của "Anh Tú" thì phong bì ghi "Gửi Anh Tú".
- Thử ở cỡ 360px và 375px: sáu bao nằm trọn trong hộp, chọn bao thứ năm thì hiện lộc riêng, mạch đi tiếp sang "Ước một điều".

**Giới hạn đã biết:**
- Video dọc và thiệp giấy chưa có cảnh bốc lì xì.
- Bốc lại được nếu người nhận tải lại trang; trò này để vui, không tính là lộc thật.
- Liên kết gửi riêng tên vẫn phải gửi từng người bằng tay hoặc qua bảng .csv; chưa tự gửi hàng loạt qua Zalo.
- Chưa thử trên iPhone thật.

**Công khai:** đẩy lúc 2026-12-04 19:15, commit `52d5710` (gộp 1.8.0, 1.9.0, 1.10.0) – https://funpiupiu.github.io/thiep-3d/

## 1.7.0 – 2026-12-04 16:57 – Sổ ngày quan trọng, ảnh xem trước khi gửi liên kết
**Tóm tắt:**
- Người dùng ghi được ngày sinh nhật và ngày kỷ niệm của người thân. Gần tới ngày, trang chủ nhắc và một chạm là mở sẵn thiệp đúng người, đúng dịp.
- Liên kết thiệp dán vào Zalo, Messenger, Facebook giờ hiện ảnh phong bì "Bạn có một tấm thiệp 3D" thay vì trống.

**Yêu cầu:** tiếp tục phát triển, tự chọn hướng mang lại giá trị và giữ chân người dùng.

**Thêm mới:**
- **Sổ ngày quan trọng** (trang chủ, mục "Sổ ngày"):
  - Ghi tên, dịp (sinh nhật, ngày yêu nhau, ngày cưới, ngày khác), mối quan hệ và ngày.
  - Các thẻ sắp theo số ngày còn lại, ghi tuổi sắp tròn; ngày trong 7 ngày tới có viền nổi bật.
  - Kèm ngày lễ chung trong 45 ngày tới: 8/3, 20/10, 20/11, Giáng Sinh, 14/2.
  - **Dải nhắc trên cùng trang chủ** khi có ngày riêng trong 7 ngày tới, ví dụ "Sinh nhật Mẹ Hương còn 3 ngày (7/12)", kèm nút **Làm thiệp**.
  - **Làm thiệp** mở thẳng Làm nhanh đã điền tên, quan hệ, dịp và cách gọi, ví dụ "Bà Ngoại", Ông bà, Sinh nhật, "bà".
  - **Thêm cả sổ vào lịch điện thoại**: một tệp .ics, lặp hằng năm, báo trước 3 ngày; sinh ngày 29/2 thì năm thường nhắc ngày cuối tháng 2.
  - Sổ chỉ lưu trong trình duyệt, không tài khoản, không gửi đi.
- **Ảnh xem trước khi dán liên kết**, gắn vào thẻ `og:` và `twitter:` lúc dựng web:
  - Trang người nhận và trang Mở tệp: ảnh phong bì đỏ niêm phong, chữ "Bạn có một tấm thiệp 3D – Chạm để mở". Không lộ tên hay nội dung thiệp.
  - Trang chủ, làm thiệp, bảng giá: ảnh thiệp mẫu kèm "Làm thiệp miễn phí".
  - Trang ký tên: "Mời bạn cùng ký vào tấm thiệp chung".
- Công cụ `scripts/og.mjs` dựng lại 3 ảnh 1200×630 bằng trình duyệt.

**Sửa lỗi:** Không.

**Cải tiến:**
- Làm nhanh nhận gợi ý quan hệ và dịp khi được mở từ nơi khác.
- Menu trang chủ thêm mục "Sổ ngày"; màn 320px xếp 4 mục thành lưới 2×2 để hiện đủ.

**Tệp thay đổi:**
- Mới: `public/js/dates.js`, `scripts/og.mjs`, `public/thumbs/og-thiep.jpg`, `og-home.jpg`, `og-ky.jpg`.
- `public/index.html`, `public/js/home.js`, `public/js/quick.js`, `public/js/main.js`.
- `scripts/site.mjs`: thẻ xem trước.
- `scripts/test.mjs`: thêm 1 bài.
- `scripts/e2e.mjs`: thêm 1 bài.
- `package.json` 1.7.0.

**Kiểm thử:**
- 36 bài đơn vị và 45 bài giao diện, tổng 81 bài, đạt hết.
- Thử vai trên trình duyệt cỡ điện thoại: thêm sinh nhật mẹ còn 3 ngày, dải nhắc hiện đúng; bấm làm thiệp ra Làm nhanh đúng tên, quan hệ, dịp và lời chúc gọi "mẹ".
- Thử màn 320px và xoay ngang 740×360 ở trang làm thiệp (đóng và mở bảng) và trang người nhận: không nút nào tràn.
- Tốc độ: trang chủ 2,8 s, thiệp mẫu 2,6 s, làm thiệp 5,9 s.

**Giới hạn đã biết:**
- Dải nhắc chỉ hiện khi người dùng mở trang chủ. Muốn thông báo đẩy về điện thoại thì cần máy chủ; trước mắt dùng tệp lịch.
- Ảnh xem trước giống nhau cho mọi thiệp, vì nội dung thiệp nằm sau dấu # nên máy chủ của Zalo không đọc được.
- Chưa thử dán liên kết thật vào Zalo. Zalo có thể giữ ảnh cũ của liên kết trong bộ nhớ đệm một thời gian.

**Công khai:** đẩy lúc 2026-12-04 17:12, commit `970c5b6` – https://funpiupiu.github.io/thiep-3d/

## 1.6.1 – 2026-12-04 15:30 – Giao diện điện thoại: đủ menu, không nút nào bị cắt
**Tóm tắt:** trên điện thoại, kể cả màn hẹp 320px, menu trang chủ hiện đủ; thanh nút trang làm thiệp và trang người nhận vừa khung; bản xem trước thiệp giấy không còn tràn.

**Yêu cầu:** người dùng muốn giao diện co giãn để điện thoại hiển thị đủ menu, hình đẹp, khung không vỡ.

**Thêm mới:** công cụ đo bố cục tự động: chụp 8 trang và hộp thoại ở các cỡ 320, 360, 390px, tìm phần tử tràn ngang, ảnh bị méo, chữ bị cắt, nút quá nhỏ. Thêm 1 bài kiểm thử giữ lỗi không quay lại.

**Sửa lỗi:**
- **Menu trang chủ** (Mẫu thiệp, Hỏi đáp, Bảng giá) bị ẩn hẳn trên điện thoại. Nguyên nhân: quy tắc `display: none` cho màn dưới 800px. Cách sửa: hiện thành hàng nút tròn dưới tên thương hiệu; màn 320px thì thu chữ cho vừa một hàng.
- Ở màn 320px, tên thương hiệu và nút "Làm thiệp" bị gãy thành hai dòng. Cách sửa: không cho xuống dòng và thu nhỏ.
- **Thanh nút dưới của trang làm thiệp** tràn 10px, nút "Bảng" bị cắt mép. Cách sửa: các nút chia đều bề ngang.
- Hàng góc nhìn chỉ hiện 3,5 trên 5 nút. Cách sửa: chữ nhỏ lại, chia đều, nên đủ cả 5.
- **Bản xem trước thiệp giấy** rộng cố định 298px, làm tràn hộp thoại và cắt chữ hướng dẫn. Cách sửa: co theo bề ngang màn hình, tỉ lệ thu nhỏ tính lúc mở.
- **Thanh nút trang người nhận** có 7–8 nút: chữ "Lời chúc" tràn sang nút bên. Cách sửa: chữ nhỏ lại và được xuống dòng.

**Cải tiến:** trên màn cảm ứng, nút kiểm tra ở bước Gửi, nút Đóng của Làm nhanh và các mục hỏi đáp cao tối thiểu 40px cho dễ chạm. Liên kết chân trang và "Dùng mẫu này" có thêm vùng chạm.

**Tệp thay đổi:**
- `public/index.html`: menu điện thoại, vùng chạm.
- `public/css/app.css`: thanh nút, góc nhìn, bản in, vùng chạm.
- `public/css/viewer.css`: thanh nút người nhận.
- `public/css/pricing.css`: mục hỏi đáp.
- `public/js/main.js`: tỉ lệ bản in xem trước.
- `scripts/e2e.mjs`: thêm 1 bài.
- `package.json` 1.6.1.

**Kiểm thử:**
- 35 bài đơn vị và 44 bài giao diện, tổng 79 bài, đạt hết.
- Đo tự động ở 320, 360, 390px, gồm trang chủ, làm thiệp với cả 5 bước, in thiệp giấy, bảng giá, xem thiệp, thiệp mẫu, Làm nhanh, ký tên, mở tệp: không còn tràn ngang, không ảnh méo.
- Xem ảnh chụp từng trang bằng mắt.

**Giới hạn đã biết:** chưa thử trên điện thoại thật; điện thoại xoay ngang chỉ dựa trên quy tắc cũ, chưa đo lại.

**Công khai:** đẩy lúc 2026-12-04 15:43, commit `60036e6` – https://funpiupiu.github.io/thiep-3d/

## 1.6.0 – 2026-12-04 15:08 – Bắt đầu thu tiền: Gói Trọn Vẹn, bảng giá, chuyển khoản VietQR, mã kích hoạt
**Tóm tắt:** sản phẩm có cách thu tiền thật mà không cần máy chủ. Khách chọn gói, quét VietQR chuyển khoản, nhận liên kết kích hoạt. Thiệp gửi đi bỏ dòng quảng cáo, mở khoá hẹn giờ mở thiệp, thiệp nhóm tới 20 người.

**Yêu cầu:** người dùng muốn thêm ý tưởng và chạy vòng lặp thử, nhận phản hồi, cải tiến cho tới khi sản phẩm kiếm được tiền.

**Thêm mới:**
- **Gói Trọn Vẹn**, ba mức giá chỉnh được trong `brand.json`:
  - Dịp Lễ: 29.000đ, 14 ngày.
  - Cả Năm: 149.000đ.
  - Cửa Hàng: 490.000đ.
- **Quyền lợi gói Trọn Vẹn:**
  - Không có dòng "Tạo bằng Thiệp 3D Studio", ở cả trang người nhận, video dọc và thiệp giấy.
  - Không có mã QR quảng cáo.
  - Hẹn giờ mở thiệp.
  - Thiệp nhóm ghép tới 20 lời ký, bản miễn phí 5.
- **Trang Bảng giá `bang-gia.html`:**
  - Bảng so sánh Miễn phí và Trọn Vẹn, ba thẻ gói, hỏi đáp.
  - Chọn gói thì hiện mã **VietQR** đã điền sẵn số tiền và nội dung có mã đơn (ví dụ `T3D NAM 7KQ2`), kèm nút gửi ảnh giao dịch qua Zalo.
  - Ô dán mã kích hoạt, và liên kết `#kich-hoat=…` bấm là bật gói.
- **Mã kích hoạt ký số ECDSA P-256:**
  - Web chỉ giữ khoá công khai, khoá bí mật nằm ở `ban-hang/` trên máy người bán, nên không tạo được mã giả.
  - Mã dài 117 ký tự, chịu được chữ thường, gạch nối, nhầm O với 0. Có hạn dùng.
  - Kiểm lại chữ ký mỗi lần mở trang, nên sửa localStorage không có tác dụng.
- **Công cụ người bán `scripts/ma.mjs`:**
  - `khoa`: tạo khoá.
  - `ban <gói> "<tên khách>"`: in sẵn lời nhắn kèm liên kết kích hoạt và ghi sổ `ban-hang/so-ban-hang.csv`.
  - `kiem <mã>`: kiểm một mã.
- **Trang làm thiệp:**
  - Thẻ "Gói Trọn Vẹn" ở bước Gửi; khi đã mua thì đổi sang màu xanh, ghi hạn dùng.
  - Ô hẹn giờ khoá với bản miễn phí, có nút **Xem thử màn chờ**.
  - Quay lại thẻ sau khi mua thì tự nhận gói, không cần tải lại.
- **Hướng dẫn bán hàng** `docs/BAN-HANG.md`: cài tài khoản nhận tiền, quy trình mỗi đơn, sao lưu khoá, giới hạn, ý tưởng tăng doanh thu.
- Trang chủ có thêm mục "Bảng giá" trên thanh điều hướng.

**Sửa lỗi** (từ vòng thử vai):
- Khi đang ở sẵn trang Bảng giá mà mở liên kết kích hoạt thì không có gì xảy ra. Nguyên nhân: trình duyệt chỉ đổi phần sau dấu #, không tải lại trang. Cách sửa: lắng nghe sự kiện `hashchange`.
- Ô ngày giờ bị khoá vẫn trông như đang dùng được. Cách sửa: làm mờ và đổi con trỏ.
- Bấm vào liên kết gói thì rời khỏi thiệp đang làm. Cách sửa: mở ở thẻ mới, và tự nhận gói khi quay lại.

**Cải tiến:** thiệp mang cờ `pro` trong liên kết, tệp và máy chủ. Trang xem, video và bản in dựa vào cờ này để bỏ dòng ghi công.

**Tệp thay đổi:**
- Mới:
  - `public/js/pro.js`, `public/js/vietqr.js`, `public/js/pricing.js`.
  - `public/bang-gia.html`, `public/css/pricing.css`.
  - `scripts/ma.mjs`, `docs/BAN-HANG.md`.
  - `ban-hang/`: khoá bí mật và sổ bán hàng, không đưa lên web.
- `public/js/main.js`, `viewer.js`, `film.js`, `link.js`, `server.js`.
- `public/studio.html`, `public/index.html`, `public/css/app.css`.
- `public/brand.json`: thêm `plans`, `payment` (để trống) và `proKey`.
- `scripts/site.mjs`: thêm trang Bảng giá vào bản dựng.
- `.gitignore`.
- `scripts/test.mjs`: thêm 2 bài (mã ký số, VietQR). `scripts/e2e.mjs`: thêm 1 bài (mua, kích hoạt, khoá tính năng).
- `package.json` 1.6.0.

**Kiểm thử:**
- 35 bài đơn vị và 43 bài giao diện, tổng 78 bài, đạt hết.
- CRC của VietQR khớp giá trị kiểm chuẩn (29B1).
- Thử vai trên trình duyệt cỡ điện thoại:
  - Vòng 1, người mua: xem bảng giá, chọn gói, thấy mã QR (dùng tài khoản giả, đã gỡ), bấm liên kết kích hoạt, trang làm thiệp nhận gói, thiệp gửi đi không còn dòng ghi công.
  - Vòng 2, người dùng miễn phí: thấy ô khoá, thấy nút xem thử màn chờ.
- Đã kiểm tra `dist/` không chứa khoá bí mật.
- Tốc độ: trang chủ 3,9 s, thiệp mẫu 2,5 s, làm thiệp 5,1 s.

**Giới hạn đã biết:**
- **Chưa cài tài khoản nhận tiền.** Chủ sản phẩm cần tự điền `payment` trong `brand.json`; Claude không nhập thông tin tài khoản ngân hàng.
- Duyệt đơn bằng tay. Tự động cần máy chủ và tài khoản dịch vụ thanh toán.
- Một mã dùng được trên nhiều máy. Các giới hạn quyền lợi chỉ áp ở phía trình duyệt.
- Mã VietQR chưa quét thử bằng ứng dụng ngân hàng thật.

**Công khai:** đẩy lúc 2026-12-04 15:10, commit `a2c5321` – https://funpiupiu.github.io/thiep-3d/

## 1.5.0 – 2026-12-04 14:13 – Hẹn giờ mở thiệp, thiệp giấy có mã QR, video kèm mã QR
**Tóm tắt:** hẹn được cả giờ mở thiệp và thiệp tự mở ngay khi đến giờ; in được thiệp giấy gấp tư, quét mã QR là mở bản 3D; video dọc có mã QR để người xem tự làm thiệp.

**Yêu cầu:** người dùng chọn làm ba ý đầu trong danh sách ý tưởng: thiệp hẹn giờ mở, video MP4, thiệp giấy in kèm QR. Hai ý đầu đã có từ trước ở dạng cơ bản nên bản này nâng cấp; ý thứ ba làm mới.

**Thêm mới:**
- **Giờ mở thiệp** (bước Bất ngờ, ô "Giờ mở" cạnh "Hẹn ngày mở thiệp"). Để trống là mở lúc 0 giờ. Ví dụ gửi từ tối hôm trước, mở đúng 7:30 sáng ngày sinh nhật.
- **Màn chờ mới cho người nhận:** con dấu rung nhẹ, dòng "Thiệp sẽ tự mở lúc 7:30 sáng 24/12/2026", đồng hồ đếm ngược và nút **Nhắc tôi đúng giờ mở** (tải tệp lịch .ics, báo đúng giờ). Hết giờ thì hiện "…ơi, đến giờ rồi!" kèm nút **Mở thiệp**, mở ngay tại chỗ, không tải lại trang. Trước đây trang tự tải lại nên mất thao tác chạm, nhạc không phát được.
- **In thiệp giấy** (bước Gửi):
  - Dựng trang A4 in một mặt, gấp tư thành thiệp A6. Bìa trước là ảnh thiệp 3D kèm tiêu đề bìa. Mặt sau có mã QR mở bản 3D, kèm giờ mở nếu có hẹn giờ. Mặt trong trái là ảnh ký ức đầu tiên hoặc biểu tượng mẫu. Mặt trong phải là lời chúc, chữ ký tay, tên người cùng ký.
  - Nửa trên in ngược để gấp xong thì đúng chiều. Có đường gấp nét đứt.
  - Hộp xem trước hướng dẫn 3 bước gấp và nút **In hoặc lưu PDF**.
  - Thiệp có ảnh hoặc giọng nói thì mã QR mở bản 3D không kèm ảnh và giọng nói, vì quá lớn cho một mã, và hộp thoại có ghi rõ điều này. Lời chúc quá dài cho một mã thì in không có mã và báo cách rút gọn.
- **Bộ tạo mã QR tự viết** `qr.js` (chuẩn ISO 18004, chế độ byte UTF-8, phiên bản 1–40, mức sửa lỗi M, quá dài thì hạ xuống L, chọn mặt nạ theo điểm phạt). Không dùng thư viện ngoài nên không vướng bản quyền.
- **Mã QR trong cảnh kết của video dọc**: góc dưới phải có mã trỏ tới trang web kèm dòng "Quét để làm thiệp". Chỉ hiện khi bật dòng ghi công trong `brand.json`. Mỗi video đăng lên mạng trở thành một lời mời làm thiệp.

**Sửa lỗi:** Không.

**Cải tiến:**
- Trường `openAt` nhận dạng `2026-12-24T07:30` ngoài dạng ngày cũ; thiệp cũ vẫn đọc đúng. Liên kết, tệp, máy chủ và bản xem tĩnh (iPhone xem trước) cùng dùng một cách tính giờ (`when.js`).
- Kiểm tra trước khi gửi tính số ngày theo cả giờ mở.

**Tệp thay đổi:**
- Mới: `public/js/qr.js`, `public/js/when.js`, `public/js/print.js`.
- `public/js/viewer.js` – màn chờ mới, mở tại chỗ.
- `public/js/main.js` – ô giờ mở, hộp In thiệp giấy.
- `public/js/film.js` – mã QR cảnh kết.
- `public/js/share.js` – xuất `inline`, `inlineFonts`; bản tĩnh ghi giờ mở.
- `public/js/link.js` – nhận giờ mở.
- `public/js/check.js`, `server.js` – nhận giờ mở.
- `public/studio.html`, `public/css/app.css`, `public/css/viewer.css`.
- `scripts/test.mjs` – thêm 3 bài: mã QR, hẹn giờ, thiệp giấy.
- `scripts/e2e.mjs` – thêm 2 bài: mở đúng giờ, xem trước bản in. Bài thư mục con thêm phần thử thiệp giấy.
- `package.json` 1.5.0.

**Kiểm thử:**
- 33 bài đơn vị và 42 bài giao diện, tổng 75 bài, đạt hết.
- Mã QR được giải lại bằng một bộ đọc QR độc lập (jsQR, chỉ dùng để thử, không đưa vào sản phẩm): 45 mẫu từ 1 tới 2.800 ký tự, có chữ Việt và emoji, phiên bản 2–40, đọc đúng 45/45.
- Thử tay trong trình duyệt: thiệp hẹn mở sau 1 phút hiện màn chờ, đến giờ chuyển sang "Mẹ ơi, đến giờ rồi!", bấm Mở thiệp thì ra phong bì; hộp In thiệp giấy với mẫu Bó Hồng.
- Tốc độ: trang chủ 3,3 s, thiệp mẫu 2,6 s, làm thiệp 5,6 s.

**Giới hạn đã biết:**
- Chưa in ra giấy thật và chưa quét mã bằng điện thoại thật. Lề in tuỳ máy in, nên chọn Không lề hoặc 100%.
- Giờ mở theo đồng hồ máy người nhận, đổi giờ máy là mở sớm được. Chặn hẳn cần máy chủ.
- Mã QR của thiệp có ảnh không kèm ảnh. Muốn kèm cần máy chủ lưu thiệp (ý tưởng link ngắn).
- Video dọc vẫn ra WebM trên trình duyệt không quay được MP4 (Firefox); có ghi chú hướng dẫn dùng Chrome, Edge.

**Công khai:** đẩy lúc 2026-12-04 14:54, commit `25ff916` – https://funpiupiu.github.io/thiep-3d/

## 1.4.0 – 2026-12-04 10:46 – Thiệp có ảnh xem đủ 3D trên iPhone, người trong ảnh không còn bẹt
**Tóm tắt:** thiệp có ảnh và giọng nói giờ xem được đủ hiệu ứng trên iPhone qua trang Mở tệp thiệp; ảnh người trông đúng dáng trên điện thoại.

**Yêu cầu:** tiếp tục phát triển.

**Thêm mới:**
- **Trang Mở tệp thiệp `mo.html`**: chọn (hoặc kéo thả) tệp .html đã nhận, xem đủ ảnh, giọng nói, quà, ký ức. Tệp đọc ngay trên máy, không tải lên đâu, không chạy mã trong tệp, chỉ nhận trường dữ liệu đã biết; tối đa 80 MB.
- **Sao chép lời nhắn kèm tệp** (bước Gửi, sau khi tải tệp): hướng dẫn người nhận dùng iPhone. Bản tĩnh trong tệp cũng có liên kết tới trang này.
- **Làm nhanh đoán cách gọi** từ tên ghi trên thiệp: "Ba Mẹ" → "ba mẹ", "Cô Lan" → "cô". Tự sửa rồi thì không đoán nữa.

**Sửa lỗi:**
- Người trong ảnh bị bẹt trên điện thoại → góc máy dọc nhìn xuống gần 49° → thiệp có ảnh hạ máy còn khoảng 27°.
- Làm nhanh cho "Ba Mẹ" ra bìa và lời chỉ gọi "mẹ" → cách gọi không theo tên → đoán từ tên.
- Mẫu Bó Hồng và Hoa Hồng có lời mẫu "Dành Tặng Em", "Cảm ơn em" → lạc khi tặng mẹ, bạn → đổi sang lời trung tính. (Khép lại giới hạn ghi ở 1.3.1.)

**Cải tiến:**
- Web công khai mặc định tách ảnh bằng AI trong trình duyệt (trước: theo màu, với ảnh đông người hay giữ cả căn phòng). Lần đầu tải 26 MB. AI không chạy được thì tự chuyển sang tách theo màu và báo cho khách.
- Ảnh thu nhỏ của 19 mẫu chụp lại. Mục Hỏi đáp ở trang chủ cập nhật cách gửi cho iPhone.

**Tệp thay đổi:**
- Mới: `public/mo.html`, `public/js/openfile.js`.
- `public/js/viewer.js`, `link.js` (tách `cleanCard`), `share.js`, `main.js`, `scene.js`, `compose.js`, `quick.js`, `themes.js`.
- `public/studio.html`, `public/index.html`, `public/css/viewer.css`, `public/thumbs/*`, `scripts/site.mjs`.
- `scripts/test.mjs`, `scripts/e2e.mjs` – thêm 2 bài, sửa bài theo lời mẫu mới.

**Kiểm thử:** 30 bài đơn vị + 40 bài giao diện = 70 bài. Lượt chạy đủ đạt 69/70, bài còn lại so với câu mẫu cũ; đã sửa bài và chạy riêng, đạt. Tốc độ: trang chủ 3,2 s, thiệp mẫu 2,9 s, làm thiệp 6,0 s. Thử vai người dùng cỡ 390×844 với ảnh gia đình 6 người: tách ảnh, cuộn ký ức, ảnh quà, tải tệp (3,1 MB), mở lại ở trang Mở tệp thiệp.

**Giới hạn đã biết:**
- Chưa thử trên iPhone thật (lưu tệp từ Zalo vào Tệp rồi chọn).
- Giọng nói thu dạng WebM có thể không phát được trên iPhone; máy có hỗ trợ thì app đã ưu tiên MP4.
- AI trong trình duyệt vẫn có thể sót chân hoặc dính đồ vật, cần sửa trong xưởng ảnh.
- Người nhận phải làm thêm bước chọn tệp; muốn một chạm là xem thì cần máy chủ lưu thiệp.

**Công khai:** đẩy lúc 2026-12-04 11:22, commit `7ef1617` – https://funpiupiu.github.io/thiep-3d/

## 1.3.1 – 2026-12-04 10:09 – Sửa theo thử nghiệm người dùng
**Tóm tắt:** thử vai người con làm thiệp sinh nhật tặng mẹ từ trang chủ tới lúc người nhận hồi đáp; sửa những chỗ làm thiệp kém riêng.

**Yêu cầu:** test như người dùng tạo một thiệp chúc mừng sinh nhật gửi người thân.

**Thêm mới:** "Làm nhanh" tự đặt tiêu đề bìa theo dịp và người nhận, ví dụ "Mừng Sinh Nhật Mẹ", "Tri Ân Cô". Lễ Tết giữ tên lễ của mẫu.

**Sửa lỗi:**
- Thiệp sinh nhật tặng mẹ có bìa "Dành Tặng Em" → "Làm nhanh" giữ bìa mặc định của mẫu Bó Hồng → đặt bìa theo dịp.
- Chữ ký xem trước chỉ bé bằng hạt đậu → quy tắc `svg` chung ép rộng 18 px → cho chữ ký tự giữ tỉ lệ (cả danh sách thiệp chung).
- Thiệp gọi người nhận là "bạn" ở phần quà, điều ước, lời kết và video → nay gọi bằng tên ghi trên thiệp hoặc bỏ từ "bạn".

**Cải tiến:** nút "Đổi lời khác" cao 27 → 40 px; lời chúc trong thư hạn chế rớt một chữ xuống dòng cuối.

**Tệp thay đổi:** `public/js/compose.js`, `quick.js`, `gift.js`, `viewer.js`, `film.js`, `journey.js`; `public/css/app.css`, `viewer.css`; `scripts/test.mjs`, `scripts/e2e.mjs`.

**Kiểm thử:** 29 + 39 = 68/68. Thử trọn luồng 27 màn hình cỡ 390×844 bằng chạm và gõ phím mô phỏng: lần đầu trên web công khai 1.3.0, lần sau trên bản máy 1.3.1; làm thiệp khoảng 42 giây, liên kết 817 ký tự, không lỗi. Chưa đo lại tốc độ tải.

**Giới hạn đã biết:** thử bằng trình duyệt giả lập, chưa có người thật và điện thoại thật; thiệp thử không có ảnh và giọng nói; chọn mẫu Bó Hồng theo cách thường vẫn có bìa mẫu "Dành Tặng Em", cần tự đổi.

**Công khai:** đẩy lúc 2026-12-04 10:25, commit `242d2ee` – https://funpiupiu.github.io/thiep-3d/

## 1.3.0 – 2026-12-04 09:23 – Thiệp chung cả nhóm, đèn trời mang tên
**Tóm tắt:** cả lớp, cả công ty cùng ký một tấm thiệp từ điện thoại của mỗi người, không cần tài khoản hay máy chủ. Khi người nhận ước, đèn trời mang tên từng người bay lên.

**Yêu cầu:** tiếp tục phát triển; ghi đầy đủ chi tiết mỗi bản.

**Thêm mới:**
- **Liên kết mời ký** (bước Lời chúc → Thiệp chung cả nhóm): chép liên kết, dán vào nhóm chat. Liên kết chỉ chứa tên người nhận, tên người mời và mẫu thiệp.
- **Trang ký `ky.html`**: khách ghi tên (tối đa 40 ký tự), lời chúc (160), ký tay; nhận mã `KY1...` để gửi lại qua Zalo, Messenger. Trang này không gửi dữ liệu đi đâu.
- **Dán lời ký**: dán một hay nhiều tin nhắn cùng lúc; tự nhặt mã, bỏ mã trùng, báo mã bị thiếu. Tối đa 20 người, xoá từng người, hoàn tác được.
- Lời và chữ ký của từng người hiện trong thư. Có trong thiệp gửi bằng liên kết, tệp thiệp và thiệp lưu trên máy; bản tĩnh của tệp chỉ hiện chữ.
- **Đèn trời mang tên** bay lên sau khi thổi nến, dùng tên người ký chung và các dòng "Tên: lời", tối đa 24 đèn.

**Sửa lỗi:** Không có lỗi người dùng báo. Gia cố: dữ liệu nén trong liên kết → trước đây giải nén hết rồi mới kiểm cỡ → nay dừng ngay khi vượt giới hạn.

**Cải tiến:**
- Bản chạy trên máy tạo được liên kết thiệp và liên kết mời (trước: ẩn), nhờ khai báo địa chỉ web công khai trong `brand.json`. Thiệp xuất ra từ máy nay cũng có thể hiện nút "Làm tấm của bạn" dẫn tới địa chỉ đó.
- Ô "Lời chúc của mọi người" đổi thành "Hoặc tự nhập lời của mọi người".

**Tệp thay đổi:**
- Mới: `public/ky.html`, `public/css/sign.css`, `public/js/sign.js` (trang ký), `guests.js` (mời, ký, gộp), `pack.js` (nén, giải nén có giới hạn).
- `public/js/main.js`, `public/studio.html`, `public/css/app.css` – mời, dán, danh sách.
- `public/js/viewer.js`, `public/css/viewer.css` – lời ký trong thư. `public/js/scene.js` – đèn trời.
- `public/js/link.js`, `draft.js`, `share.js`, `ink.js`, `server.js` – lưu, gửi, làm sạch dữ liệu `guests`.
- `public/brand.json` – `siteUrl`. `scripts/site.mjs` – đóng gói trang ký.
- `scripts/test.mjs`, `scripts/e2e.mjs` – thêm 2 bài.

**Kiểm thử:** 29 bài đơn vị + 39 bài giao diện = 68/68; sau đó chỉnh vị trí đèn trời và chạy lại bài thiệp chung, đạt. Tốc độ: trang chủ 3,3 s, thiệp mẫu 2,9 s, làm thiệp 5,5 s. Đã xem ảnh chụp 390×844. Thiệp 6 người ký dài 2.239 ký tự mã.

**Giới hạn đã biết:**
- Liên kết thiệp tối đa 4.000 ký tự: khoảng 10 người ký tay; đông hơn thì gửi bằng tệp.
- Mã lời ký không mã hoá: ai có mã đều đọc được lời trong đó.
- Người tổ chức phải tự dán mã; chưa có thông báo khi có người ký.
- Chưa thử gửi mã qua Zalo, Messenger thật và chưa thử trên điện thoại thật.

**Công khai:** đẩy lúc 2026-12-04 09:47, commit `112c3dc` – https://funpiupiu.github.io/thiep-3d/

## 1.2.0 – 2026-12-04 09:06 – Làm nhanh, chữ ký tay, thổi nến bằng hơi
**Tóm tắt:** người mới có một tấm thiệp trọn vẹn chỉ sau vài câu hỏi; thiệp mang nét chữ của người gửi; người nhận thổi nến và nghiêng máy như đang cầm thiệp thật.

**Yêu cầu:** tự mở rộng ý tưởng và hiệu ứng trải nghiệm, hướng tới thương mại hoá và giá trị cho người dùng.

**Thêm mới:**
- **Làm nhanh 60 giây** (trang chủ và bước Mẫu): chọn người nhận (8 nhóm), cách gọi và cách xưng, dịp, giọng điệu, một kỷ niệm riêng. Lời chúc tự viết sẵn, ghép đúng xưng hô; có "Đổi lời khác" và sửa tay; tự chọn cảnh, ánh sáng, lời bí mật. Ảnh, giọng nói, quà đang có được giữ; hoàn tác được.
- **Ký bằng tay** (bước Lời chúc): hiện trên thiệp 3D, được viết ra từng nét trong thư và trong video dọc. Lưu dạng nét tối đa 1.200 ký tự nên vẫn gửi được bằng liên kết.
- **Thổi thật vào micro** khi ước: micro chỉ bật khi người nhận bấm, không ghi âm; bị từ chối thì vẫn nhấn giữ như cũ.
- **Nghiêng điện thoại** để cảnh nghiêng theo. iPhone bỏ qua vì phải hiện hộp xin phép.
- **Nhắc dịp này hằng năm** (bước Gửi): tải tệp lịch .ics, báo trước 3 ngày, không cần tài khoản.

**Sửa lỗi:** Không.

**Cải tiến:** dịp sinh nhật của người lớn gợi ý hoa và phong cảnh thay cho đu quay trẻ em.

**Tệp thay đổi:**
- Mới: `public/js/compose.js` (lời chúc), `quick.js` (hộp làm nhanh), `ink.js` (chữ ký), `breath.js` (hơi thổi), `remind.js` (lịch).
- `public/studio.html`, `public/index.html`, `public/css/app.css`, `public/css/viewer.css` – giao diện.
- `public/js/main.js`, `home.js`, `viewer.js`, `scene.js`, `art.js`, `film.js`, `share.js`, `link.js`, `server.js` – gắn tính năng, kiểm dữ liệu chữ ký.
- `docs/quyen-rieng-tu-NHAP.md` – thêm mục micro.
- `scripts/test.mjs`, `scripts/e2e.mjs` – thêm 5 bài.

**Kiểm thử:** 28 bài đơn vị + 38 bài giao diện = 66/66. Tốc độ: trang chủ 3,2 s, thiệp mẫu 2,5 s, làm thiệp 5,0 s. Đã xem ảnh chụp màn hình 390×844.

**Giới hạn đã biết:** chưa thử micro với hơi thổi thật và chưa thử nghiêng máy trên điện thoại thật; tệp lịch chưa mở thử trong ứng dụng lịch; các câu chúc nên có người Việt đọc duyệt trước khi bán.

**Công khai:** đẩy lúc 2026-12-04 09:07, commit `74e8989` – https://funpiupiu.github.io/thiep-3d/

## 1.1.1 – 2026-12-04 08:01 – Nhật ký cập nhật chi tiết
**Tóm tắt:** mọi bản cập nhật được ghi lại đầy đủ, có thời gian và số phiên bản.

**Yêu cầu:** cần một tệp .md ghi thông tin chi tiết và thời gian của mỗi lần cập nhật.

**Thêm mới:**
- Tệp `CAP-NHAT.md`: mẫu ghi thống nhất và lịch sử ghi bù.
- `npm run site` chép nhật ký vào bản web, và cảnh báo nếu mã giao diện hoặc máy chủ mới hơn nhật ký (chỉ nhắc, không chặn).

**Sửa lỗi:** Không.

**Cải tiến:** số phiên bản trong `package.json` nay khớp với nhật ký (1.0.0 → 1.1.1).

**Tệp thay đổi:**
- `CAP-NHAT.md` – mới.
- `scripts/site.mjs` – chép nhật ký, cảnh báo khi quên ghi.
- `package.json`, `package-lock.json` – số phiên bản.

**Kiểm thử:** đóng gói thành công. Không đổi mã ứng dụng nên không chạy lại bộ kiểm thử.

**Giới hạn đã biết:** nhật ký được viết tay mỗi lần; công cụ chỉ phát hiện là chưa ghi, không tự viết nội dung.

**Công khai:** đẩy cùng bản 1.2.0.

## 1.1.0 – 2026-12-04 07:38 – Xưởng ảnh cho điện thoại
**Tóm tắt:** sửa ảnh chính xác bằng ngón tay; bỏ vật dính nhầm dễ hơn.

**Yêu cầu:** tự nghiên cứu, cải tiến rồi đẩy bản mới nhất lên GitHub.

**Thêm mới:**
- Phóng to ảnh tối đa 8 lần: chụm hai ngón, lăn chuột, nút + / − và "Vừa khung". Giữ nút giữa chuột để kéo ảnh.
- "Bớt thông minh": tô lên vật dính nhầm, máy bám mép và bỏ riêng vật đó.
- Nhãn "Có thể thiếu chân" ở từng phần: báo khi một đoạn rộng hơn 12% hình bị lơ lửng cao hơn 16% so với đáy.

**Sửa lỗi:** Không.

**Cải tiến:**
- Cỡ cọ giữ nguyên trên màn hình khi phóng to (trước đây không phóng to được).
- Ngón thứ hai chạm xuống thì nét vừa chớm tự bỏ.
- Trên màn hình tới 800 px: xưởng chiếm cả màn hình, hàng công cụ vuốt ngang ngay dưới ảnh, nút "Đưa vào thiệp" luôn hiện, nút công cụ cao ít nhất 40 px.

**Tệp thay đổi:**
- `public/js/split.js` – phóng to, hai ngón, công cụ mới, nhãn báo.
- `public/js/cutout.js` – `smartAdd` có chế độ bớt; `cutRuns`, `looksCut`.
- `public/studio.html` – nút mới, hướng dẫn.
- `public/css/app.css` – bố cục điện thoại.
- `scripts/e2e.mjs` – thêm bước thử phóng to, hai ngón, bớt thông minh.

**Kiểm thử:** 24 bài đơn vị + 37 bài giao diện = 61/61. Tốc độ: trang chủ 3,3 s, thiệp mẫu 2,5 s, làm thiệp 6,1 s (ngưỡng 6 / 6 / 9 s). Trên web công khai cỡ 390×844 giả lập: tách theo màu, AI nhanh, vẽ bù, mở thiệp mẫu, mở thiệp bằng liên kết đều chạy, không lỗi.

**Giới hạn đã biết:** chưa thử trên điện thoại thật; nhãn thiếu chân có thể báo nhầm với tư thế co chân.

**Công khai:** `bee1cae` – https://funpiupiu.github.io/thiep-3d/

## 1.0.0 – 2026-12-04 07:24 – Lên GitHub Pages lần đầu
**Tóm tắt:** sản phẩm có địa chỉ công khai.

**Yêu cầu:** đưa lên GitHub, chỉ bản web đã build.

**Thêm mới:**
- Kho công khai `funpiupiu/thiep-3d`, nhánh `main`, 112 tệp, gồm cả tính năng chống mất chân bên dưới.
- GitHub Pages phát từ thư mục gốc của nhánh `main`.

**Sửa lỗi:** đẩy bị treo → lệnh chạy nền không hiện được cửa sổ đăng nhập → đẩy từ Terminal của app.

**Cải tiến:** Không.

**Tệp thay đổi:** không đổi mã; thư mục đẩy là `Documents/thiep-3d`, tách khỏi `dist/` vì `dist/` được làm lại mỗi lần build.

**Kiểm thử:** trang chủ và trang làm thiệp mở không lỗi; trang demo, trang xem thiệp, tệp AI 25,9 MB đều tải được.

**Giới hạn đã biết:** bản web không có BiRefNet, không lưu thiệp online; thiệp có ảnh hoặc giọng nói gửi bằng tệp.

**Công khai:** `454ffac`.

---

# Trước lần công khai đầu tiên

## 2026-12-03 ~23:05 – Chống mất chân khi tách nền
**Tóm tắt:** lấy lại và nối được chân, giày bị bàn ghế che.

**Yêu cầu:** ảnh gia đình ngồi sofa sau khi cắt nền bị mất chân.

**Thêm mới:**
- "Thêm thông minh": tô đại khái, máy tự bám mép (cắt đồ thị theo màu quanh nét tô).
- "Vẽ bù": lấp phần bị che bằng vải, da của chính người đó theo ý tưởng PatchMatch, chỉ lấy mẫu cùng chất liệu và cân lại sáng tối; không dùng AI.
- "Hoa che chân": bụi hoa mọc che đoạn bị cắt.

**Sửa lỗi:** tô lại giày vẫn mất → mảnh nhỏ hơn 2,5% bị lọc bỏ → mảnh rời ở dưới tự ghép vào người phía trên.

**Cải tiến:** ảnh gốc giữ nguyên khi vẽ bù, hoàn tác được.

**Tệp thay đổi:** `public/js/inpaint.js` (mới), `cutout.js`, `grabcut.js`, `split.js`, `public/studio.html`, `scripts/site.mjs`, `scripts/test.mjs`, `scripts/e2e.mjs`.

**Kiểm thử:** 61/61; mỗi nét khoảng 0,2–0,7 s trên máy làm việc với ảnh gia đình thật.

**Giới hạn đã biết:** vẫn phải tô tay vài nét; không tự tạo được bàn tay, bàn chân, khuôn mặt.

**Công khai:** nằm trong `454ffac`.

## 2026-12-03 ~19:34 – Video dọc tự dựng
**Tóm tắt:** biến thiệp thành video dọc để đăng mạng xã hội.

**Thêm mới:** nút "Dựng video dọc" ở bước Gửi; video 720×1280 (MP4, hoặc WebM nếu trình duyệt không hỗ trợ); các cảnh phong bì, thiệp mở, lời chúc, giọng nói, cuộn ký ức, quà, thổi nến, kết; tuỳ chọn "Giấu quà và lời bí mật"; xem trước, dừng, tải, chia sẻ.

**Sửa lỗi:** vệt trắng ở mép nắp phong bì.

**Tệp thay đổi:** `public/js/film.js` (mới), `scene.js`, `music.js`, `main.js`, `studio.html`, `app.css`.

**Kiểm thử:** 58/58; dựng thật bản 50 s (28 MB) và 33 s (17,4 MB).

**Giới hạn đã biết:** quay theo thời gian thực, phải giữ trang mở; chưa nghe âm thanh bằng tai.

## 2026-12-03 ~19:20 – Cuộn ký ức
**Thêm mới:** dây đèn treo tối đa 8 ảnh kiểu polaroid, mỗi ảnh chú thích tới 60 ký tự; máy quay lia từng ảnh.

**Tệp thay đổi:** `public/js/memories.js` (mới), `scene.js`, `viewer.js`, `main.js`, `server.js`, `link.js`, `draft.js`, `share.js`.

**Giới hạn đã biết:** thiệp có ảnh ký ức không gửi được bằng liên kết.

## 2026-12-03 ~18:56 – Chuyển động và cảm xúc
- Cải tiến: máy quay mượt, ánh sáng theo cảnh, mở phong bì, thổi nến, tiếng giấy, chuyển trang nhẹ; chế độ giảm chuyển động.

## 2026-12-03 ~18:15 – Dẫn dắt theo mạch
- Thêm: làm thiệp 5 bước, hành trình cho người nhận, thẻ cào quà, hồi đáp, đếm ngược, chạm đồ vật.

## 2026-12-03 ~17:14 – Chuẩn bị lên GitHub
- Cải tiến: bản web chạy được trong thư mục con, đường dẫn tương đối.

## 2026-12-03 ~15:22 đến ~16:42 – Hướng tới thương mại
- Thêm: trang chủ, bản nháp tự lưu, kiểm thử tự động, tài liệu giấy phép và điều khoản nháp.
- Cải tiến: phù hợp máy tính và điện thoại.

## 2026-12-03 ~12:32 đến ~14:37 – Cảnh và tách nền
- Thêm: nhiều mẫu thiệp 3D, tách nền bằng MODNet, BiRefNet và công cụ tự viết không AI.

## 2026-12-03 ~11:23 – Web app chạy trên máy
- Thêm: máy chủ local, bản offline.

## 2026-12-02 ~18:50 – Khởi đầu
- Thêm: ý tưởng và bản đầu của thiệp 3D online.
