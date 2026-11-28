# HƯỚNG DẪN SỬ DỤNG — Ngựa Thép Motor Landing Page

Mẫu landing page tĩnh cho cửa hàng xe máy: **Ngựa Thép Motor** (Hà Nội).
Chỉ gồm HTML + CSS + JavaScript thuần, không backend, không framework.
Mở file `index.html` bằng trình duyệt là chạy.

## Phong cách thiết kế — "Dark Garage"

Hero là ảnh xe lớn với vệt sáng neon đỏ quét ngang, chỉ có **một nút kêu gọi
hành động duy nhất** ("Xem bảng giá"). Thứ tự các mục: mẫu xe mới → tính năng
an toàn → bảng giá trả góp → đặt lịch lái thử (3 bước) → cam kết bảo hành.
Màu chủ đạo: đen, đỏ đậm, bạc kim loại. Mọi góc đều vát chéo, **không bo tròn**
ở bất cứ đâu — cảm giác thô, khỏe, như trong garage xe máy.

## Cách xem thử

- Mở trực tiếp `index.html` bằng trình duyệt, hoặc chạy server tĩnh trong thư mục này:
  `python3 -m http.server 8000` rồi mở `http://localhost:8000`.

## Đổi ảnh (dễ nhất)

Ảnh nằm trong thư mục `assets/images/`. Muốn đổi ảnh nào, chỉ cần **thay file
cùng tên** (giữ nguyên tên file và đuôi `.jpg`) là xong, không cần sửa code:

| File | Dùng ở đâu |
| --- | --- |
| `hero.jpg` | Ảnh lớn khu hero đầu trang (xe thể thao đỏ trong hầm xe) |
| `dich-vu-1.jpg` | Mẫu xe: Ngựa Thép R150 (côn tay, xe đỏ trong garage) |
| `dich-vu-2.jpg` | Mẫu xe: Sấm Sét 160 ABS (tay ga điện màu cam) |
| `dich-vu-3.jpg` | Mẫu xe: Bão Tố 155 (tay ga thể thao màu vàng) |
| `dich-vu-4.jpg` | Mẫu xe: Lửa Thiêng 110 (xe số trắng cam) |
| `dich-vu-5.jpg` | Mẫu xe: Hắc Báo 155R (côn tay đen trong garage) |
| `dich-vu-6.jpg` | Mẫu xe: Điện Quang E2 Pro (xe điện đen chạy đường trường) |
| `ve-chung-toi.jpg` | Mục cam kết bảo hành (xe thể thao tại showroom) |
| `gallery-1.jpg` | Gallery: xe đua Kawasaki xanh lá tại garage |
| `gallery-2.jpg` | Gallery: xe cổ điển đen chạy đường trường |
| `gallery-3.jpg` | Gallery: xe naked đen lúc hoàng hôn |
| `gallery-4.jpg` | Gallery: cận cảnh bánh sau Harley (ảnh dọc) |
| `favicon.svg` | Icon trên tab trình duyệt |

Lưu ý: ảnh nên là JPG, tỉ lệ ngang (khuyến nghị 1200×800 trở lên cho ảnh
mẫu xe, 1600×1000 cho ảnh hero). Tên file có dấu gạch ngang, không dấu,
không khoảng trắng.

## Đổi chữ / nội dung

Mở `index.html` bằng trình soạn thảo văn bản và sửa trực tiếp:

- Tên thương hiệu, hotline, địa chỉ: tìm `Ngựa Thép Motor`, `0399xxxxxx`,
  `128 Nguyễn Văn xxxxxx` (xuất hiện ở header, hero, form đặt lịch và footer — nhớ đổi hết các chỗ).
- Số điện thoại trong mẫu đang để dạng che `0399xxxxxx` — thay bằng số thật của bạn trước khi dùng.
- Tiêu đề từng mục: tìm theo chữ trong trang (ví dụ `XE MỚI VỪA CẬP BẾN...`).
- Giá xe và mức trả góp: sửa trong mục Bảng giá (`#pricing`), mỗi xe là một khối
  `<article class="pricing-item">` — nhớ sửa cả giá trong thẻ mẫu xe (`#models`) cho khớp.
- Câu hỏi FAQ: sửa trong mục `#faq`, mỗi câu là một khối `<div class="faq-item">`.

## Đổi màu

Mở `assets/css/style.css`, sửa các biến ở đầu file trong khối `:root`
(có ghi chú tiếng Việt bên cạnh từng dòng):

- `--color-primary` — màu đỏ đậm chủ đạo (nút bấm, điểm nhấn).
- `--color-accent` — màu đỏ neon (vệt sáng hero, giá tiền).
- `--color-silver` / `--color-steel` — màu bạc kim loại, thép xám.
- `--bg-primary` / `--bg-secondary` / `--bg-card` — màu nền đen của trang và của thẻ.
- `--text-primary` / `--text-secondary` — màu chữ chính và chữ phụ.
- `--cut` / `--cut-sm` — độ vát của góc (đổi số `14px`/`9px` để vát nhiều hay ít).

Đổi 1 biến là đổi màu cả trang, không cần sửa từng chỗ.

## Tính năng có sẵn

- Menu mobile (nút hamburger), cuộn mượt, header đổi màu khi cuộn.
- Hero có vệt sáng neon đỏ quét ngang liên tục (tắt khi người dùng bật giảm chuyển động).
- Lọc xe theo dòng (Tay ga / Xe số / Côn tay / Xe điện) + tìm kiếm theo từ khóa (mục Bảng giá).
- Nút "Xem giá" ở thẻ mẫu xe sẽ tự lọc đúng dòng xe và cuộn tới bảng giá;
  nút "Đặt lịch lái thử" ở bảng giá sẽ tự chọn sẵn xe vào form đặt lịch.
- Form đặt lịch lái thử: kiểm tra họ tên / số điện thoại / mẫu xe;
  gửi thành công chỉ hiện thông báo Demo (không gửi dữ liệu đi đâu).
- FAQ dạng accordion (mở 1 câu tại 1 thời điểm).
- Bộ đếm số liệu chạy khi cuộn tới (12.000+ xe đã giao, 4,9/5, 15 năm, 98%).
- Bấm ảnh gallery mở hộp thoại xem tên ảnh; nút mạng xã hội hiện toast;
  nút "Xem chi tiết bảo hành" và "Chính sách / Điều khoản" mở hộp thoại Demo.
- Nút quay lại đầu trang.

## Nguồn ảnh

Ảnh thật, miễn phí từ Unsplash (giấy phép Unsplash License — dùng tự do,
không cần ghi nguồn, nhưng giữ lại bảng này để tiện thay ảnh sau này).
Tất cả 12 ảnh đã được xem trực tiếp trước khi đưa vào mẫu để chắc chắn
đúng chủ đề xe máy:

| File | Nguồn (Unsplash) |
| --- | --- |
| `hero.jpg` | https://images.unsplash.com/photo-1615172282427-9a57ef2d142e |
| `dich-vu-1.jpg` | https://images.unsplash.com/photo-1568772585407-9361f9bf3a87 |
| `dich-vu-2.jpg` | https://images.unsplash.com/photo-1558981403-c5f9899a28bc |
| `dich-vu-3.jpg` | https://images.unsplash.com/photo-1609630875171-b1321377ee65 |
| `dich-vu-4.jpg` | https://images.unsplash.com/photo-1449426468159-d96dbf08f19f |
| `dich-vu-5.jpg` | https://images.unsplash.com/photo-1558981285-6f0c94958bb6 |
| `dich-vu-6.jpg` | https://images.unsplash.com/photo-1591637333184-19aa84b3e01f |
| `ve-chung-toi.jpg` | https://images.unsplash.com/photo-1547549082-6bc09f2049ae |
| `gallery-1.jpg` | https://images.unsplash.com/photo-1580310614729-ccd69652491d |
| `gallery-2.jpg` | https://images.unsplash.com/photo-1622185135505-2d795003994a |
| `gallery-3.jpg` | https://images.unsplash.com/photo-1508357941501-0924cf312bbd |
| `gallery-4.jpg` | https://images.unsplash.com/photo-1558981396-5fcf84bdf14d |

## Lưu ý

- Thông tin liên hệ trong mẫu đang được CHE để tránh lộ dữ liệu thật: địa chỉ chỉ giữ 2–3 từ đầu rồi thêm `x` (ví dụ: `128 Nguyễn Văn xxxxxx`), email chỉ giữ 2–3 ký tự đầu trước `@` rồi thêm `x` (ví dụ: `sal@xxxxxx`, cả phần hiển thị lẫn `href="mailto:..."`), số điện thoại để dạng `0399xxxxxx` (cả chữ hiển thị lẫn `href="tel:..."`). Trước khi dùng thật, thay tất cả các chuỗi đã che trong `index.html` bằng thông tin thật của bạn — nhớ đổi cả `href` lẫn chữ hiển thị.
- Đây là bản Frontend Demo: form đặt lịch và các nút "Chính sách / Điều khoản"
  chỉ hiển thị thông báo demo, chưa kết nối backend hay lưu dữ liệu thật.
- Giá xe và mức trả góp hiển thị trên trang chỉ mang tính minh họa.
- Font chữ tải từ Google Fonts (Be Vietnam Pro + Oswald) — cần mạng khi xem
  lần đầu; mất mạng vẫn hiển thị bằng font hệ thống.
