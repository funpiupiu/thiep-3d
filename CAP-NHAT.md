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

## 1.18.0 – 2026-12-05 18:40 – Hộp Ký Ức Tết
**Tóm tắt:**
- Sản phẩm quà tặng số đầu tiên ngoài thiệp: **Hộp Ký Ức Tết**. Cả nhà góp ảnh cũ, lời kể và giọng nói vào một hộp sơn mài 3D.
- Người nhận chạm mở nắp: nơ tự tháo, bụi vàng trào lên, từng tấm ký ức bay ra xếp theo năm tháng, có giọng người thân đọc kèm. Cuối hộp có lá thư, pháo hoa, bao lì xì, và nút gửi lời cảm ơn bằng giọng nói.

**Yêu cầu:** định hướng mới là quà tặng số mang trải nghiệm sâu sắc về kỷ niệm, bán cho cá nhân. Hộp Ký Ức Tết là sản phẩm đầu tiên, kịp mùa Tết 2027.

**Thêm mới:**
- **Trang làm hộp** `hop.html` (`hop-studio.js`):
  - gửi tới, ký tên, tên hộp, lá thư cuối, nhạc nền (Hoa xuân, Trống lân…), bật hoặc tắt lì xì;
  - thêm ký ức: ảnh (tự thu nhỏ còn 1280px), năm, người kể, tên ký ức, lời kể, ghi âm tối đa 60 giây;
  - sửa, xoá, đưa lên xuống, "Xếp theo năm";
  - bản nháp tự lưu trong máy (IndexedDB);
  - "Xem thử như người nhận", "Xem hộp mẫu", "Tải hộp để gửi".
- **Mời cả nhà góp** (`gop.html`, `hop-gop.js`):
  - nút gửi lời mời mở chia sẻ sang Zalo kèm đường dẫn `gop.html#cho=Tên`;
  - mỗi người thêm tối đa 4 ký ức trên điện thoại rồi gửi lại một tệp `.json` nhỏ;
  - người làm hộp bấm "Nhận tệp góp", chọn nhiều tệp một lúc. Tệp lạ thì báo lỗi dễ hiểu.
- **Cảnh 3D mở hộp** (`hop-scene.js`):
  - hộp sơn mài đỏ có viền vàng, hoạ tiết mây và hoa mai; nắp có bản lề in chữ "Xuân", năm Tết âm lịch (tự tính, ví dụ Đinh Mùi 2027) và tên người nhận;
  - bàn gỗ có tấm lót đỏ, bánh chưng, quýt, 4 đèn lồng treo, cánh mai và đào rơi;
  - ký ức là tấm ảnh polaroid có dấu năm đỏ; ký ức không có ảnh là mảnh giấy viết tay;
  - vuốt, chạm hoặc dùng phím mũi tên để chuyển ký ức. Khi đọc thư, các tấm xếp thành vòng cung và pháo hoa bắn phía sau;
  - camera tự chỉnh cho điện thoại dọc;
  - hoạt ảnh tính theo đồng hồ thật, máy chậm cũng không lỡ nhịp.
- **Giao diện xem hộp** (`hop-view.js`):
  - màn chào "Mở hộp" ghi số ký ức và tên người góp;
  - bảng dưới hiện người kể, năm, lời kể, nút nghe giọng; nhạc tự nhỏ lại khi phát giọng;
  - lá thư cuối, bốc lì xì (dùng lại `lixi.js`), ghi âm lời cảm ơn rồi chia sẻ ngay.
- **Tệp hộp tự chạy** (`hop-export.js`, gói `vendor/hop-viewer.js` khoảng 525 KB):
  - một tệp HTML chứa ảnh, giọng nói, phông chữ; mở được khi không có mạng; hộp mẫu nặng khoảng 1,3 MB;
  - có bản xem tĩnh cho iPhone hoặc Zalo khi không chạy được JavaScript.
- **Trang mở tệp hộp** `hop-mo.html`: chọn tệp để xem đủ 3D trên iPhone. `hop-mo.html#demo` là hộp mẫu "Bà Nội" với 6 ký ức; tranh vẽ bằng mã, không dùng ảnh người thật.
- **Gói và giới hạn:** miễn phí tối đa 8 ký ức; người có Gói Trọn Vẹn tối đa 24 ký ức.
- **Trang chủ:** thêm mục "Mới: Hộp Ký Ức Tết" có ảnh hộp đang mở, và liên kết trên thanh menu.

**Sửa lỗi:** Lúc thử, nắp hộp không mở hết khi khung hình bị chậm. Nguyên nhân là hoạt ảnh cộng dồn theo từng khung hình. Đã sửa: hoạt ảnh tính theo đồng hồ thật.

**Cải tiến:** Không.

**Tệp thay đổi:**
- Mới: `public/hop.html`, `public/gop.html`, `public/hop-mo.html`, `public/css/hop.css`.
- Mới: `public/js/hop.js` (dữ liệu, kiểm tra, tệp góp, tệp hộp, năm Tết), `hop-scene.js`, `hop-view.js`, `hop-studio.js`, `hop-gop.js`, `hop-export.js`, `hop-demo.js`.
- Mới: `public/thumbs/hop-ky-uc.jpg`, `hop-ky-uc-dong.jpg`.
- Sửa: `scripts/build-viewer.mjs` (thêm gói `hop-viewer.js`); `scripts/site.mjs` (3 trang mới: đường dẫn tương đối, gộp mã, xem trước khi dán link, chạy khi mất mạng).
- Sửa: `public/index.html`, `scripts/test.mjs`, `scripts/e2e.mjs`, `package.json` (1.18.0).

**Kiểm thử:**
- 1 bài đơn vị: dữ liệu lạ bị kẹp, xếp theo năm, tệp góp, tệp hộp, năm can chi, gói không quá 700 KB.
- 1 bài e2e:
  - góp ký ức trên điện thoại, nhận tệp góp ở trang làm hộp, xuất tệp;
  - mở tệp từ ổ đĩa khi mất mạng ở cỡ điện thoại và máy tính;
  - đi hết 7 ký ức, có nút nghe giọng, mở thư, bốc lì xì;
  - không gọi mạng, không lỗi.
- Đã xem trong trình duyệt ở cỡ máy tính và điện thoại.
- Toàn bộ: 46 bài đơn vị và 53 bài e2e đều đạt. Bài kiểm tra "ảnh trang chủ quá tối" được miễn cho ảnh hộp, vì ảnh này cố ý dùng tông đỏ đêm Tết.

**Giới hạn đã biết:**
- Chưa thử trên điện thoại thật. Tệp hộp lớn (nhiều ảnh và giọng nói, có thể 10–20 MB) có thể khó gửi qua Zalo.
- Góp ký ức qua tệp `.json` cần một bước gửi tay. Khi có máy chủ lưu trữ, nên chuyển sang góp trực tiếp bằng đường dẫn.
- Hộp chưa có hẹn giờ mở.

**Công khai:** chưa đẩy.

---

## 1.17.0 – 2026-12-05 09:49 – Ảnh người xoá phông thành khối kirigami dáng người
**Tóm tắt:**
- Trong mẫu kirigami, ảnh người đã tách nền (xoá phông) giờ thành **một khối dáng người xẻ ra từ chính tờ giấy**, có ảnh in lên, đứng trước một ngôi nhà. Mở thiệp là người dựng lên, gấp lại là nằm phẳng; bản in vẫn một tờ.
- Mỗi ảnh có nút chuyển sang **Đứng rời** (to hơn, đặt đâu cũng được, khi in là mảnh dán rời).

**Yêu cầu:** người dùng muốn ảnh tự xoá phông rồi hiện trong thiệp, hoặc hiện trực tiếp trong hình, thay vì chỉ đính ảnh lên.

**Thêm mới:**
- **Dò dáng người** (`silhouette.js`):
  - lấy mặt nạ từ ảnh đã tách nền, giữ mảng lớn nhất, khép kẽ nhỏ;
  - nới 2 điểm ảnh làm viền trắng như giấy cắt, làm phẳng chân;
  - dò đường viền ngoài, làm gọn đường, ra "mái" của khối từ chân trái vòng qua đầu về chân phải;
  - tính khung in ảnh khớp đúng đường viền.
- **Tự tìm chỗ đứng hợp lệ trên tờ giấy** (`placePerson` trong `kiri.js`):
  - chọn khối nhà phía sau làm điểm neo;
  - chân không vướng cửa, lỗ khoét hay khối đã có;
  - đủ sâu để gấp phẳng;
  - thử từ chiều cao mong muốn nhỏ dần tới 0,8 đơn vị, ưu tiên người to và gần chỗ người dùng đặt.

  Khối người phải qua bộ kiểm tra thiết kế mới được nhận. Không có chỗ thì người đứng rời như cũ.
- **Nút "Đứng rời" / "Cắt liền tờ"** cho từng ảnh người trong danh sách lớp ở studio, chỉ hiện với mẫu kirigami. Máy chủ lưu lựa chọn này.
- **Trang xem thử:**
  - `?nguoi=ten-tep`: ảnh người đã tách nền trong `public/_local`;
  - thêm `&roi=1`: xem kiểu đứng rời;
  - `?anh=ten-tep`: ảnh khung polaroid.
- **Demo trên máy:**
  - ảnh gia đình từ Unsplash (Kelly Sikkema, Unsplash License), tải với sự đồng ý của người dùng;
  - xoá phông bằng chính bộ tách nền MODNet của Xưởng ảnh;
  - lưu ở `public/_local/` và luôn bị loại khỏi bản web.

  Ví dụ: `demo.html?mau=kiriTet&nguoi=gia-dinh-cutout`.

**Sửa lỗi:** Không.

**Cải tiến:**
- Mẫu Cổng Tết bỏ lỗ khoét ở chậu mai, chậu đào (chậu đã vẽ màu sẵn), để chân cây có chỗ cho người đứng.
- 5/6 mẫu kirigami có chỗ cho khối người cao 1–1,8 đơn vị. Lâu Đài Tình Yêu không còn chỗ trống ở chân khối nên người đứng rời.

**Tệp thay đổi:**
- Mới: `public/js/silhouette.js`.
- `public/js/kiri.js`: `placePerson`.
- `public/js/kiri-paint.js`: in ảnh lên khối.
- `public/js/scene.js`: ảnh người thành khối kirigami hoặc đứng rời.
- `public/js/main.js`: nút Đứng rời / Cắt liền tờ.
- `server.js`: lưu lựa chọn đứng rời.
- `public/js/viewer.js`: tham số xem thử `nguoi`, `roi`, `anh`.
- `public/js/kiri-themes.js`: chậu cây mẫu Tết.
- `scripts/site.mjs`: loại `public/_local`.
- `scripts/test.mjs`, `scripts/e2e.mjs`: thêm bài.
- `package.json` 1.17.0.

**Kiểm thử:**
- 44 bài đơn vị và 52 bài giao diện, tổng 96 bài, đạt hết.
- Bài mới:
  - làm gọn đường;
  - dò viền dáng người giả (đầu tròn và thân);
  - chỗ đứng tìm được thì cắt gấp được, ít nhất 4/6 mẫu có chỗ;
  - ảnh người thành đúng một khối thêm và không thành hình đứng; chọn đứng rời thì ngược lại.
- Đã xem ảnh chụp: khối gia đình ở Phố Hội, Nhà Thờ, Phố Noel, Cổng Tết; kiểu đứng rời ở Phố Noel.

**Giới hạn đã biết:**
- Khối người liền tờ nhỏ hơn kiểu đứng rời, vì phải nằm gọn trước một ngôi nhà và đủ sâu để gấp phẳng.
- Ảnh bị cắt ngang người (không thấy chân) thì chân khối là đường cắt thẳng.
- Chưa kéo được khối người trong studio. Muốn đổi chỗ thì đặt lại vị trí ảnh hoặc chuyển sang đứng rời.

**Công khai:** đẩy lúc 2026-12-05 09:57, commit `b11fed8` (gộp 1.12.0–1.17.0) – https://funpiupiu.github.io/thiep-3d/

## 1.16.0 – 2026-12-05 09:08 – Ảnh của người dùng trong thiệp kirigami
**Tóm tắt:**
- Thiệp kirigami giờ nhận ảnh của người dùng theo cách liền mạch: ảnh khung được **in thẳng lên tờ giấy** thành một tấm polaroid kẹp trên dây đèn màu, kèm dòng "Gửi …". Không cần dán thêm mảnh nào.
- Ảnh người đã tách nền vẫn đứng trong cảnh như các mẫu khác.
- Có trang xem thử để thấy ngay.

**Yêu cầu:** người dùng hỏi thiệp kirigami có linh động thêm ảnh người dùng tải lên không, và muốn có một bản ví dụ.

**Thêm mới:**
- **Ảnh in trên tờ kirigami:**
  - Trong Xưởng ảnh, chọn "Thêm ảnh gốc dạng khung". Với mẫu kirigami, ảnh khung đầu tiên tự đặt vào chỗ treo ảnh riêng của mẫu, ở khoảng trời trống không bị khối che.
  - Khung polaroid giấy trắng có bóng đổ, nghiêng nhẹ, có kẹp gỗ và dây đèn 5 màu phía trên, ghi "Gửi Mẹ" (theo tên người nhận) hoặc "Kỷ niệm của chúng mình".
  - Sao, tim khoét trùng chỗ ảnh tự bỏ, để ảnh liền mạch.
  - Bản in tờ cắt có luôn ảnh này: vẫn một tờ, cắt gấp như cũ.
  - Cả 6 mẫu kirigami có chỗ treo ảnh, khổ khoảng 1,5 × 1,8 đơn vị (khoảng 2,8 × 3,4 cm khi in).
- **Trang xem thử có ảnh:** thêm `?anh=1` vào đường dẫn xem thử. Trang dùng ảnh mẫu của dự án thay cho ảnh người dùng, người nhận là "Mẹ". Ví dụ: `demo.html?mau=kiriMarket&anh=1`.

**Sửa lỗi:** Không.

**Cải tiến:** ảnh người tách nền (lớp người, đồ vật) trong mẫu kirigami vẫn đứng trên dải đỡ theo cơ học gấp giấy; bản in tự gấp in chúng thành mảnh cắt rời.

**Tệp thay đổi:**
- `public/js/art.js`: khung polaroid, lọc lỗ khoét trùng ảnh.
- `public/js/scene.js`: lấy ảnh khung đầu tiên in lên tờ giấy, không dựng thành hình đứng.
- `public/js/kiri-themes.js`: chỗ treo ảnh của 6 mẫu.
- `public/js/viewer.js`: trang xem thử `?anh=1`.
- `scripts/e2e.mjs`: thêm 1 bài.
- `public/thumbs/kiri*.jpg`.
- `package.json` 1.16.0.

**Kiểm thử:**
- Bài mới:
  - mẫu Phố Noel có ảnh: sao trùng chỗ ảnh bị bỏ, không có ảnh thì giữ đủ;
  - ảnh khung không thành hình đứng rời;
  - trang xem thử Cổng Tết có ảnh mở được, không lỗi.
- Đã xem ảnh chụp trang xem thử có ảnh của Phố Noel, Cổng Tết, Nhà Thờ. Sau khi xem, đã phóng to khung ảnh vì ban đầu ảnh hơi nhỏ.

**Giới hạn đã biết:**
- Mỗi mẫu có một chỗ treo ảnh cố định, người dùng chưa kéo đổi chỗ được. Thêm nhiều ảnh khung thì chỉ ảnh đầu tiên in lên tờ, các ảnh sau thành hình đứng.
- Ảnh mẫu trong trang xem thử là ảnh minh hoạ của dự án, không phải ảnh người thật.

**Công khai:** đẩy lúc 2026-12-05 09:57, commit `b11fed8` (gộp 1.12.0–1.17.0) – https://funpiupiu.github.io/thiep-3d/

## 1.15.0 – 2026-12-05 09:02 – Kirigami phức tạp hơn: 2 mẫu phố nhiều lớp, khối mới, trang trí chi tiết
**Tóm tắt:**
- Thêm **Phố Noel Rực Rỡ** (11 khối) và **Phố Hội Đèn Lồng** (7 khối), nhiều lớp, nhiều màu, nhiều hình ảnh.
- 4 mẫu kirigami cũ được thêm chi tiết:
  - dây đèn màu viền mái, kim tuyến, vòng nguyệt quế;
  - cửa chớp, bậu tuyết, chậu hoa;
  - liễn chữ, biển hiệu, cờ trên tháp, người tuyết.
- Vẫn cắt gấp từ một tờ giấy, mọi thiết kế qua bộ kiểm tra.

**Yêu cầu:** người dùng muốn các mẫu phức tạp hơn, chi tiết hơn, nhiều màu sắc và đa dạng hình ảnh trên từng mẫu.

**Thêm mới:**
- **Khối mới** (`kiri.js`):
  - đầu hồi bậc thang kiểu phố Âu, mái vòm củ hành, mái vòm tròn có chóp;
  - chùa nhiều tầng mái;
  - cột đèn đường;
  - người tuyết đội mũ;
  - hộp quà có nơ;
  - thuyền có cột đèn lồng;
  - tháp chóp cắm cờ;
  - lưới cửa sổ.
- **Trang trí chi tiết vẽ lên khối** (`kiri-paint.js`):
  - biển hiệu có chữ (Tiệm Bánh, Hoa Tươi, Kẹo Ngọt, Đồ Chơi, Lụa, Trà, Chúc Xuân);
  - mái che sọc vỏ kẹo, cửa sơn có tay nắm, vòng nguyệt quế nơ đỏ;
  - dây kim tuyến có bóng đèn, dây đèn màu chạy theo mép mái và chóp;
  - chậu hoa dưới cửa sổ, cửa chớp, bậu cửa phủ tuyết;
  - liễn đỏ chữ vàng ("An Khang", "Thịnh Vượng"), dây đèn lồng nhiều màu;
  - mặt đồng hồ tháp, lan can ban công, quà nhiều màu dưới gốc cây;
  - đèn đường sáng, mắt, mũi, khăn, mũ người tuyết.
- **Phố Noel Rực Rỡ:**
  - tiệm bánh đỏ đầu hồi bậc thang;
  - tiệm hoa xanh mái củ hành vàng;
  - nhà gỗ vàng có ống khói;
  - tháp đồng hồ mái vòm;
  - tiệm kẹo tím mái che sọc;
  - tiệm đồ chơi xanh ngọc;
  - cây thông lớn treo quả châu, quà dưới gốc;
  - quầy hàng, người tuyết, cột đèn, hộp quà phía trước.

  Trời cực quang, tuyết rơi; đáy tuyết lát đá.
- **Phố Hội Đèn Lồng:**
  - nhà ống vàng, cam có ban công và cửa chớp, nhà hai tầng mái chùa;
  - cầu mái che sơn son có vòm và dây đèn lồng nhiều màu;
  - hai thuyền đèn lồng trên sông đêm có ánh đèn loang;
  - trăng tròn, đốm sáng mờ.
- Kiểu đáy mới: **sông đêm**.

**Sửa lỗi:** Không.

**Cải tiến:**
- **Làng Tuyết:** thêm người tuyết phía trước nhà xanh; nhà có cửa chớp, bậu tuyết, chậu hoa, vòng nguyệt quế, dây đèn, kim tuyến.
- **Nhà Thờ:** dây đèn viền mái và chóp, kim tuyến, vòng nguyệt quế quanh cửa sổ hoa hồng, bậu tuyết; hàng thông có đèn và quà.
- **Cổng Tết:** liễn "An Khang", "Thịnh Vượng"; biển "Chúc Xuân" thay ô khoét; dây đèn lồng dưới mái.
- **Lâu Đài:** tháp cắm cờ, dây đèn, kim tuyến, chậu hoa.
- Dịp Lễ Tết có Phố Noel Rực Rỡ đứng đầu và Phố Hội. Phố Hội có cả trong dịp Tình yêu.
- Bảng giá: 32 mẫu (có 6 mẫu kirigami một tờ).

**Tệp thay đổi:**
- `public/js/kiri.js`: 9 khối mới.
- `public/js/kiri-paint.js`: bộ trang trí chi tiết.
- `public/js/kiri-themes.js`: 2 mẫu mới, nâng cấp 4 mẫu.
- `public/js/art.js`: đáy sông đêm.
- `public/js/art-season.js`: tấm lót 2 mẫu mới.
- `public/js/occasions.js`, `public/bang-gia.html`, `README.md`.
- `public/thumbs/kiri*.jpg`: chụp lại.
- `scripts/test.mjs`, `scripts/e2e.mjs`: 6 mẫu kirigami, 32 mẫu.
- `package.json` 1.15.0.

**Kiểm thử:**
- Bộ kiểm tra thiết kế bắt và đã sửa 4 lỗi khi vẽ: mái quầy hàng che hết đoạn ngang, vòm cầu sát mép, hai lá cờ làm đoạn ngang quá hẹp. Cả 6 mẫu qua bộ kiểm tra.
- Đã xem ảnh 4 mẫu (Phố Noel, Phố Hội, Làng Tuyết, Cổng Tết) trên web.
- Kết quả chạy toàn bộ bài kiểm tra: xem dòng cập nhật ngay dưới đây khi chạy xong.

**Giới hạn đã biết:**
- Chi tiết càng nhỏ càng khó cắt tay. Thánh giá, que đèn rộng khoảng 1,5–2 mm cần dao sắc. Có thể cắt bằng máy cắt giấy (Cricut, Silhouette) nếu xuất được tệp SVG; tính năng này chưa có.
- Chưa in và gấp thử bằng giấy thật.

**Công khai:** đẩy lúc 2026-12-05 09:57, commit `b11fed8` (gộp 1.12.0–1.17.0) – https://funpiupiu.github.io/thiep-3d/

## 1.14.0 – 2026-12-05 08:40 – Kirigami in màu: khối nhiều màu, hoạ tiết, nền trời rực rỡ
**Tóm tắt:** 4 mẫu kirigami một tờ giờ in màu và hoạ tiết lên chính các khối của tờ giấy:
- nhà thờ tường đá kem, chóp xanh lam, thánh giá vàng;
- nhà gạch đỏ, xanh, vàng mái phủ tuyết;
- cổng son viền vàng, mai vàng, đào hồng;
- lâu đài hồng tím, chóp vàng.

Nền trời có cực quang, trăng, pháo hoa, đèn lồng, tim bay; đáy có sân đá, thảm đỏ, tuyết, gạch hoa, cánh hoa. Vẫn là một tờ liền mạch, cắt gấp không dán hình rời.

**Yêu cầu:** thiệp kirigami cần nhiều màu sắc và đẹp hơn.

**Thêm mới:**
- **Bộ vẽ màu khối kirigami** (`kiri-paint.js`). Mỗi khối có bảng màu riêng, cùng một tranh dùng cho web và bản in.
  - **Thân khối:**
    - màu chuyển nhẹ từ chân lên mái;
    - hoạ tiết theo kiểu: vân đá, gạch, ván gỗ, hàng rào lá, chậu sứ, sơn son viền vàng, pastel lấm tấm;
    - viền mái, viền chân tường;
    - khung và bậu quanh mọi cửa sổ khoét.
  - **Mái và chóp:** ngói nhiều hàng, chóp mạ vàng có thánh giá vàng, tuyết phủ theo mép mái, bờ nóc vàng (cổng Tết).
  - **Cây thông:** lá nhiều sắc, quả châu 6 màu, sao vàng trên ngọn.
  - **Tán hoa:** thân cây nâu, hàng trăm bông 5 cánh (mai vàng, đào hồng, hoa trắng).
  - **Mặt trên khối:** mái bằng phủ tuyết, ngói, cỏ xanh.
- **Nền trời in trên tờ giấy:** cực quang 3 màu, trăng sáng, sao li ti, đồi tuyết, tuyết rơi, pháo hoa 5 chùm, dãy đèn lồng, tim bay, đốm sáng mờ.
- **Đáy in trên tờ giấy:** sân đá lát, thảm đỏ dẫn vào nhà thờ, tuyết có vết xanh, gạch hoa đỏ vàng, cánh hoa rơi.
- **Bản in tờ cắt:** in đúng tranh màu của từng khối vào đúng vị trí trên tờ trải phẳng (đoạn ngang ở dưới, thân và mái đè lên), cùng nền trời và đáy. Nét cắt có viền trắng để dễ nhìn trên nền màu.

**Sửa lỗi:**
- Đổi từ mẫu kirigami sang mẫu thường thì trang báo lỗi. Nguyên nhân: lời chúc bị vẽ lại lên tờ giấy kirigami cũ. Cách sửa: chỉ vẽ khi mẫu hiện tại là kirigami.
- Hai mẫu nhiều vật (Sen Ngọc, Sinh Nhật) vượt 250 lệnh vẽ. Nguyên nhân: mỗi dải đỡ là một lệnh vẽ riêng. Cách sửa:
  - gộp mọi dải đỡ và que treo vào hai khối vẽ chung (instancing), từ khoảng 2 lệnh mỗi vật còn 4 lệnh cho cả cảnh;
  - gộp 4 mặt của mỗi bậc thềm thành một khối vẽ tô màu theo đỉnh.

  Điện thoại cũng nhẹ hơn.

**Cải tiến:**
- Bài kiểm tra đồng bộ gói theo dõi thêm `kiri.js`, `kiri-themes.js`, `kiri-paint.js`. Bài lọc dịp Cưới cập nhật thành 4 mẫu.
- Hạn mức gói trang người nhận nâng từ 800 KB lên 900 KB. Gói nhúng trong tệp thiệp nay khoảng 820 KB vì có thêm bộ máy kirigami, bộ vẽ màu và cơ học gấp giấy.

**Tệp thay đổi:**
- Mới: `public/js/kiri-paint.js`.
- `public/js/art.js`: trang trí nền trời, đáy kirigami.
- `public/js/kiri-themes.js`: bảng màu từng khối, kiểu trang trí nền trời, kiểu đáy.
- `public/js/scene.js`: dán tranh màu lên thân và mặt trên khối, đáy có hoạ tiết; gộp dải đỡ; sửa lỗi đổi mẫu.
- `public/js/kirigami.js`, `public/js/main.js`: bản in tờ cắt in màu.
- `public/thumbs/kiri*.jpg`: chụp lại.
- `scripts/test.mjs`, `scripts/e2e.mjs`.
- `package.json` 1.14.0.

**Kiểm thử:** 43 bài đơn vị và 50 bài giao diện. Đã xem ảnh cả 4 mẫu trên web và tờ cắt in màu mẫu Cổng Làng Đón Tết.

**Giới hạn đã biết:**
- Chưa in thử trên máy in thật để so màu.
- Tranh màu khối vẽ bằng mã nên phong cách phẳng kiểu giấy cắt, chưa có chi tiết như tranh vẽ tay.

**Công khai:** đẩy lúc 2026-12-05 09:57, commit `b11fed8` (gộp 1.12.0–1.17.0) – https://funpiupiu.github.io/thiep-3d/

## 1.13.0 – 2026-12-05 08:25 – Thiệp kirigami một tờ: 4 mẫu cắt gấp liền mạch từ một tờ giấy
**Tóm tắt:**
- Thêm kiểu thiệp mới: **kirigami một tờ** (origamic architecture). Cả cảnh cắt và gấp từ một tờ giấy duy nhất, không dán hình rời. Mở ra là kiến trúc tự dựng, gấp lại là phẳng.
- Có 4 mẫu: Nhà Thờ Cắt Giấy, Làng Tuyết Cắt Giấy, Cổng Làng Đón Tết, Lâu Đài Tình Yêu.
- Trên web dựng đúng cơ học một tờ. Bản in là một tờ cắt có nét gấp lồi lõm, kèm một tấm lót màu.

**Yêu cầu:** tạo thêm nhiều mẫu dạng kirigami đặc sắc, liền mạch thành một tấm thiệp.

**Thêm mới:**
- **Bộ máy kirigami** (`kiri.js`):
  - Mỗi khối là một dải hộp gấp xẻ ra từ chính tờ giấy, neo vào trang sau hoặc vào thân khối phía sau (bậc nối bậc).
  - Mái, chóp, ngọn cây được khoét từ đoạn ngang và đứng lên cùng thân khối.
  - Cửa sổ, cửa vòm, sao, tim là lỗ khoét.
  - Trang sau và đáy chừa ô trống đúng chỗ khối đã xẻ ra.
  - Bộ hình dựng sẵn:
    - mái tam giác, ống khói;
    - tháp chóp có thánh giá;
    - cây thông nhiều tầng;
    - mái cong đầu đao;
    - tán hoa mai đào;
    - tường thành răng cưa;
    - lỗ khoét vòm, tròn, sao, tim.
  - **Bộ kiểm tra thiết kế** (`checkKiri`) báo lỗi bằng tiếng Việt khi một thiết kế không cắt gấp được từ một tờ. Ví dụ: mái che hết đoạn ngang (khối sẽ đứt rời), khối không gấp phẳng, hai khối chồng nhau, khối con đè lỗ khoét của khối cha. Nó đã bắt 7 lỗi trong lúc vẽ 4 mẫu.
- **4 mẫu kirigami**:
  - **Nhà Thờ Cắt Giấy** (Noel):
    - gian giữa có gác chuông và thánh giá, hai tháp chóp nhọn;
    - cửa sổ hoa hồng khoét tròn có sao, các cửa vòm;
    - hai hàng thông;
    - hang đá nhỏ phía trước xẻ ra từ chân nhà thờ;
    - trời khoét 7 ngôi sao.
  - **Làng Tuyết Cắt Giấy** (Noel): ba nhà mái dốc có ống khói, cửa sổ, cửa vòm, trái tim; cây thông hai bên và cây thông nhỏ trước nhà; trăng và bông tuyết khoét trên trời.
  - **Cổng Làng Đón Tết**: cổng tam quan ba gian mái cong đầu đao, cửa vòm, đèn lồng khoét tròn, hai cây mai đào tán hoa, pháo hoa khoét sao. Bật sẵn bốc lì xì.
  - **Lâu Đài Tình Yêu** (Tình yêu, Cưới): thân lâu đài răng cưa có trái tim lớn, bốn tháp chóp, hai cây hoa, cổng nhỏ phía trước, trái tim bay trên trời.
- **Trên web**:
  - Tờ giấy in màu trời ở trang sau và màu đáy, có lời chúc in ở dải trên cùng.
  - Các khối giữ màu giấy trắng, nổi bật trên nền.
  - Cửa sổ, sao, tim khoét lộ tấm lót màu vàng ấm phía sau, như có đèn sáng.
  - Mặt trên của khối hơi đậm hơn mặt đứng để mái và ngọn cây nổi rõ.
- **In thiệp kirigami một tờ** (cùng nút "In thiệp giấy 3D tự gấp"):
  - **Trang 1, tờ cắt:** nền in màu, phần sẽ thành khối để trắng. Nét cắt liền, nét gấp lõm đỏ, nét gấp lồi xanh, có chú giải.
  - **Trang 2, tấm lót màu:** dán sau tờ cắt.
  - **Trang 3, hướng dẫn:** 6 bước cắt gấp, hình vẽ mặt cắt, mẹo, thẻ mã QR mở bản 3D có nhạc.

**Sửa lỗi:**
- Bài dựng mọi mẫu báo hai lỗi sau bản 1.12.0. Nguyên nhân thứ nhất: đoạn đứng của dải đỡ luôn khuất sau hình nhưng vẫn được vẽ và đổ bóng, làm 3 mẫu nhiều vật vượt hạn mức 250 lệnh vẽ. Cách sửa: chỉ vẽ đoạn đứng cho que treo. Nguyên nhân thứ hai: hình ngả 14° theo trang sau như giấy thật nên che nhẹ mép khung lời chúc (93–96% vẫn thấy). Ngưỡng hạ từ 97% xuống 92%, có ghi lý do trong bài kiểm tra.

**Cải tiến:**
- Ảnh thu nhỏ của mọi mẫu được chụp lại theo dáng gấp giấy mới.
- Dịp Lễ Tết đưa 3 mẫu kirigami lên đầu. Lâu Đài Tình Yêu nằm trong dịp Tình yêu và Cưới.
- Bảng giá: "30 mẫu thiệp 3D (có 4 mẫu kirigami một tờ)".

**Tệp thay đổi:**
- Mới: `public/js/kiri.js` (hình học kirigami, kiểm tra thiết kế, nét cắt gấp), `public/js/kiri-themes.js` (4 mẫu).
- `public/js/themes.js`: đăng ký mẫu kirigami.
- `public/js/scene.js`: dựng tờ giấy khoét ô, khối xẻ ra, chuyển động theo góc mở, dữ liệu bản in; bớt lệnh vẽ của dải đỡ.
- `public/js/art.js`: tờ giấy có lời chúc; bỏ khung lời chúc ở tấm lót.
- `public/js/art-season.js`: tấm lót màu cho 4 mẫu.
- `public/js/kirigami.js`: bản in kirigami một tờ.
- `public/js/main.js`: nút in chọn đúng loại bản in.
- `public/js/occasions.js`, `public/bang-gia.html`, `README.md`.
- `public/thumbs/*.jpg`: chụp lại toàn bộ.
- `scripts/test.mjs`, `scripts/e2e.mjs`: thêm 1 bài đơn vị, 1 bài giao diện; bài dựng mọi mẫu chạy 30 mẫu.
- `package.json` 1.13.0.

**Kiểm thử:**
- 43 bài đơn vị và 50 bài giao diện.
- Bài mới:
  - cả 4 mẫu qua bộ kiểm tra thiết kế;
  - mọi khối gấp phẳng được;
  - đủ nét cắt, nét gấp lõm, nét gấp lồi;
  - bộ kiểm tra bắt đúng 3 kiểu lỗi cố ý;
  - mái răng cưa được tính đúng phần đoạn ngang còn nối;
  - xuất tờ cắt mẫu Nhà Thờ ra 3 trang, có đủ ba loại nét.
- Đã xem ảnh chụp cả 4 mẫu trên web và trang tờ cắt của mẫu Nhà Thờ.
- Sau khi xem, đã sửa:
  - khối trắng trên nền trắng khó nhìn: đổi sang in màu trời, khối trắng, lót vàng ấm;
  - ngọn cây chìm vào mặt trên: tô mặt trên đậm hơn.

**Giới hạn đã biết:**
- **Chưa cắt gấp thử bằng giấy thật.** Một số chi tiết nhỏ như thánh giá (rộng khoảng 1,5 mm) cần dao sắc.
- Mẫu kirigami chưa có video dọc riêng; video vẫn quay cảnh 3D như thường.
- Người dùng chưa tự thiết kế được khối kirigami trong studio. Có thể thêm ảnh tách nền, nhưng ảnh sẽ là hình dán rời.

**Công khai:** đẩy lúc 2026-12-05 09:57, commit `b11fed8` (gộp 1.12.0–1.17.0) – https://funpiupiu.github.io/thiep-3d/

## 1.12.0 – 2026-12-05 08:10 – Gấp giấy thật: thiệp 3D theo cơ học kirigami, in ra tự cắt gấp được
**Tóm tắt:** "Một thiết kế, hai phiên bản".
- Trên web, mỗi hình đứng trên một dải giấy đỡ gấp hình hộp, luôn song song với trang sau, và nằm rạp khi gấp thiệp, đúng như thiệp pop-up giấy thật.
- Cùng thiết kế đó xuất ra bản in A4 gồm đế thiệp, hình để cắt, dải để gấp và trang hướng dẫn. In ra cắt, gấp, dán là thành thiệp giấy 3D thật, kèm mã QR mở bản 3D có nhạc.

**Yêu cầu:** người dùng đưa ý tưởng "1 thiết kế – 2 phiên bản". Lý do: thiệp 3D trên web còn đơn sơ vì các vật dựng tự do, không theo cơ học gấp giấy thật (paper engineering, kirigami).

**Thêm mới:**
- **Cơ học hộp gấp trên web** (mô-đun mới `paper.js`, dùng chung cho web và bản in):
  - Mỗi hình gắn với một dải đỡ gồm đoạn ngang nối từ trang sau ra và đoạn đứng sau lưng hình, chân dán xuống đáy. Bốn nếp gấp tạo hình bình hành.
  - Mở thiệp tới đâu, hình ngả theo trang sau tới đó. Thiệp mở 104° thì hình nghiêng 14° như thiệp giấy thật. Đóng thiệp thì hình nằm rạp về phía mép trước.
  - **Luật gấp phẳng:** độ sâu cộng độ cao của hình không vượt chiều sâu thiệp. 27/218 vật của các mẫu cũ vượt luật nên tự lùi về gần gáy, hoặc thu nhỏ khi cần.
  - **Đặt dải đỡ thông minh:**
    - Dải đặt thấp, hẹp, sát đáy cho kín đáo.
    - Tránh xuyên qua hình khác.
    - Khi trang sau bị hình phía trước che thì nối vào mặt trước của hình phía sau (bậc nối bậc), như thiệp kirigami nhiều lớp.
  - Đồ treo (đèn lồng, đèn ông sao, mây) đứng trên que mảnh màu tre.
  - Bậc thềm (mẫu Tết Sum Vầy, Sân Trường, Sinh Nhật) thành hộp gấp bình hành nối với trang sau, thay cho khối đặc nhô lên.
  - Chạm vào hình thì hình gật nhún như giấy dán chặt, không còn nhấc bổng khỏi thiệp.
- **In thiệp giấy 3D tự gấp** (bước Gửi):
  - **Trang 1, đế thiệp:** trang sau và đáy in liền một tờ, nét gấp ở giữa. Có ô nét đứt đánh số chỗ dán từng dải ("3A" trên trang sau, "3B" trên đáy) và vạch đậm chỗ đặt chân hình.
  - **Các trang hình:** từng hình in đúng cỡ, có viền xám để cắt, đánh số từ trong ra ngoài.
  - **Dải gấp:** mỗi hình một dải, chia mép dán A, đoạn ngang, đoạn đứng, mép dán B, nét gấp đỏ. Đồ treo có vạch đỏ đánh dấu chỗ đặt chân hình. Bậc thềm in sẵn màu.
  - **Trang hướng dẫn:**
    - 6 bước;
    - hình vẽ mặt cắt dải chữ Z;
    - bảng cách dán kèm ảnh nhỏ từng hình, ví dụ "Dán đầu A vào mặt trước hình 2, cao 0,5 cm tính từ chân hình";
    - thẻ mã QR cắt dán mặt ngoài thiệp để mở bản 3D có nhạc.
  - Thiệp gấp lại cỡ 18,5 × 13 cm, in vừa giấy A4 dọc tỉ lệ 100%.
  - Bản miễn phí có chữ mờ "Bản xem thử". Gói Trọn Vẹn in bản sạch, không dòng quảng cáo.
  - Mẫu có khối 3D đặc biệt (đu quay, lâu đài, khinh khí cầu, cổng vòm, bàn học…) báo chưa in gấp được.

**Sửa lỗi:** Không.

**Cải tiến:**
- Hộp xem trước bản in dùng chung cho thiệp gấp tư và thiệp 3D tự gấp; tiêu đề và các bước đổi theo loại.
- Bài kiểm tra đồng bộ gói theo dõi thêm `paper.js`.

**Tệp thay đổi:**
- Mới: `public/js/paper.js` (cơ học gấp, đặt dải đỡ, luật gấp phẳng), `public/js/kirigami.js` (dựng bản in A4).
- `public/js/scene.js`: hình chuyển động theo cơ học hộp gấp, dải đỡ, bậc thềm hình bình hành, chạm thì gật nhún, xuất dữ liệu bản in.
- `public/js/main.js`, `public/studio.html`: nút và hộp "In thiệp giấy 3D tự gấp".
- `public/vendor/viewer.js`: dựng lại gói.
- `scripts/test.mjs`: thêm 2 bài; `scripts/e2e.mjs`: thêm 1 bài.
- `package.json` 1.12.0.

**Kiểm thử:**
- 42 bài đơn vị và 49 bài giao diện.
- Bài mới:
  - với cả 26 mẫu: mọi hình gấp phẳng được;
  - dải đỡ không xuyên hình nào, tính cả que của đồ treo;
  - đoạn ngang luôn nằm ngang, đoạn đứng luôn song song trang sau ở 10°, 60°, 90°, 104°, 125°;
  - xếp trang in không tràn khổ;
  - độ dài dải theo mm;
  - xuất bản in mẫu Nhà Thờ ra đủ 4 trang, 10 hình, 10 dải, bảng hướng dẫn 10 dòng;
  - mẫu đu quay báo chưa in được.
- Bài kiểm tra mới đã bắt được một lỗi thật trước khi phát hành: ở mẫu Khinh Khí Cầu, dải đỡ của bó hoa xuyên qua que đỡ đám mây. Đã sửa bằng cách tính chính xác vùng chắn.
- Đã xem ảnh chụp cảnh 3D (Nhà Thờ, Tết) và từng trang bản in (Nhà Thờ, Tết).
- Sau khi xem, đã sửa:
  - dải đỡ quá to, lộ: đổi sang dải thấp, hẹp, cùng tông màu nền; đồ treo dùng que tre;
  - chữ chú thích dải gấp đè nhau;
  - vạch chân hình lòi ra ngoài thiệp;
  - trang hướng dẫn tràn mất thẻ QR;
  - số thứ tự chưa theo thứ tự dán.

**Giới hạn đã biết:**
- **Chưa in và gấp thử bằng giấy thật.** Cần một lần gấp thử để chỉnh độ rộng mép dán và độ dày giấy.
- Hình cắt theo khung chữ nhật bao quanh khi tính va chạm, nên đôi khi dải đỡ đi vòng hơn cần thiết.
- In gấp được 11 mẫu: 6 mẫu Giáng Sinh (trừ Cây Thông & Đoàn Tàu), cả 3 mẫu Tết, Biển Hoàng Hôn, Sân Trường Phượng. 15 mẫu còn lại có khối 3D đặc biệt hoặc cổng vòm, bàn học nên chưa có bản in gấp.
- Ảnh tự tách của người dùng được in như hình đứng, nhưng chưa thử với ảnh thật.

**Công khai:** đẩy lúc 2026-12-05 09:57, commit `b11fed8` (gộp 1.12.0–1.17.0) – https://funpiupiu.github.io/thiep-3d/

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

**Công khai:** đẩy lúc 2026-12-04 19:50, commit `eea1867` – https://funpiupiu.github.io/thiep-3d/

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
