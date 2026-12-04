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

**Công khai:** đẩy lúc 2026-12-04 09:07, commit "Ban 1.2.0" – https://funpiupiu.github.io/thiep-3d/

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
