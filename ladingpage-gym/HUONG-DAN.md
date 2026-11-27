# HƯỚNG DẪN SỬ DỤNG — PowerFit Gym Landing Page

Mẫu landing page tĩnh cho phòng gym / fitness: **PowerFit Gym** (Hà Nội).
Chỉ gồm HTML + CSS + JavaScript thuần, không backend, không framework.
Mở file `index.html` bằng trình duyệt là chạy.

## Cách xem thử

- Mở trực tiếp `index.html` bằng trình duyệt, hoặc chạy server tĩnh trong thư mục này:
  `python3 -m http.server 8000` rồi mở `http://localhost:8000`.

## Đổi ảnh (dễ nhất)

Ảnh nằm trong thư mục `assets/images/`. Muốn đổi ảnh nào, chỉ cần **thay file
cùng tên** (giữ nguyên tên file và đuôi `.jpg`) là xong, không cần sửa code:

| File | Dùng ở đâu |
| --- | --- |
| `hero.jpg` | Ảnh lớn khu hero đầu trang |
| `dich-vu-1.jpg` | Thẻ dịch vụ: Tập Gym Tự Do |
| `dich-vu-2.jpg` | Thẻ dịch vụ: Yoga & Pilates |
| `dich-vu-3.jpg` | Thẻ dịch vụ: PT 1-1 Kèm Riêng |
| `dich-vu-4.jpg` | Thẻ dịch vụ: Cardio & Giảm Cân |
| `dich-vu-5.jpg` | Thẻ dịch vụ: Boxing & Võ Thuật |
| `dich-vu-6.jpg` | Thẻ dịch vụ: Tư Vấn Dinh Dưỡng |
| `phong-tap.jpg` | Gallery: khu máy tập |
| `lop-hoc.jpg` | Gallery: lớp học nhóm |
| `huan-luyen-vien-1.jpg` | HLV Nguyễn Văn Hùng |
| `huan-luyen-vien-2.jpg` | HLV Trần Thu Hà |
| `huan-luyen-vien-3.jpg` | HLV Lê Minh Quân |
| `favicon.svg` | Icon trên tab trình duyệt |

Lưu ý: ảnh nên là JPG, tỉ lệ ngang (khuyến nghị 1200×800 trở lên cho ảnh
dịch vụ, 1600×1000 cho ảnh hero). Tên file có dấu gạch ngang, không dấu,
không khoảng trắng.

## Đổi chữ / nội dung

Mở `index.html` bằng trình soạn thảo văn bản và sửa trực tiếp:

- Tên thương hiệu, hotline, địa chỉ: tìm `PowerFit Gym`, `0399xxxxxx`,
  `88 Trần Duy xxxxxx` (xuất hiện ở header, hero, form đăng ký và footer —
  nhớ đổi hết các chỗ).
- Số điện thoại trong mẫu đang để dạng che `0399xxxxxx` — thay bằng số thật của bạn trước khi dùng.
- Tiêu đề từng mục: tìm theo chữ trong trang (ví dụ `TẬP LUYỆN ĐA DẠNG...`).
- Giá gói tập: sửa trong mục Bảng giá (`#pricing`), mỗi gói là một khối
  `<article class="pricing-item">`.
- Câu hỏi FAQ: sửa trong mục `#faq`, mỗi câu là một khối `<div class="faq-item">`.

## Đổi màu

Mở `assets/css/style.css`, sửa các biến ở đầu file trong khối `:root`
(có ghi chú tiếng Việt bên cạnh từng dòng):

- `--color-primary` — màu cam chủ đạo (nút bấm, điểm nhấn).
- `--color-secondary` — màu vàng nhấn.
- `--bg-primary` / `--bg-secondary` — màu nền tối của trang và của thẻ.
- `--text-primary` / `--text-secondary` — màu chữ chính và chữ phụ.

Đổi 1 biến là đổi màu cả trang, không cần sửa từng chỗ.

## Tính năng có sẵn

- Menu mobile (nút hamburger), cuộn mượt, header đổi màu khi cuộn.
- Lọc gói tập theo nhóm + tìm kiếm theo từ khóa (mục Bảng giá).
- Nút "Xem giá" ở thẻ dịch vụ sẽ tự lọc đúng nhóm giá và cuộn tới bảng giá;
  nút "Đăng ký" ở bảng giá sẽ tự chọn sẵn gói vào form đăng ký.
- Form đăng ký tập thử: kiểm tra họ tên / số điện thoại / mục tiêu;
  gửi thành công chỉ hiện thông báo Demo (không gửi dữ liệu đi đâu).
- FAQ dạng accordion (mở 1 câu tại 1 thời điểm).
- Bộ đếm số liệu chạy khi cuộn tới (5.000+ hội viên, 4,9/5, 30+ HLV, 7 năm).
- Nút quay lại đầu trang, hộp thoại Demo cho Chính sách bảo mật / Điều khoản.

## Nguồn ảnh

Ảnh thật, miễn phí từ Unsplash (giấy phép Unsplash License — dùng tự do,
không cần ghi nguồn, nhưng giữ lại bảng này để tiện thay ảnh sau này):

| File | Nguồn (Unsplash) |
| --- | --- |
| `hero.jpg` | https://images.unsplash.com/photo-1534438327276-14e5300c3a48 |
| `dich-vu-1.jpg` | https://images.unsplash.com/photo-1517836357463-d25dfeac3438 |
| `dich-vu-2.jpg` | https://images.unsplash.com/photo-1544367567-0f2fcb009e0b |
| `dich-vu-3.jpg` | https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b |
| `dich-vu-4.jpg` | https://images.unsplash.com/photo-1538805060514-97d9cc17730c |
| `dich-vu-5.jpg` | https://images.unsplash.com/photo-1549719386-74dfcbf7dbed |
| `dich-vu-6.jpg` | https://images.unsplash.com/photo-1490645935967-10de6ba17061 |
| `phong-tap.jpg` | https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5 |
| `lop-hoc.jpg` | https://images.unsplash.com/photo-1518611012118-696072aa579a |
| `huan-luyen-vien-1.jpg` | https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb |
| `huan-luyen-vien-2.jpg` | https://images.unsplash.com/photo-1594381898411-846e7d193883 |
| `huan-luyen-vien-3.jpg` | https://images.unsplash.com/photo-1583454110551-21f2fa2afe61 |

## Lưu ý

- Thông tin liên hệ trong mẫu đang được CHE để tránh lộ dữ liệu thật: địa chỉ chỉ giữ 2–3 từ đầu rồi thêm `x` (ví dụ: `88 Trần Duy xxxxxx`), email chỉ giữ 2–3 ký tự đầu trước `@` rồi thêm `x` (ví dụ: `hel@xxxxxx`, cả phần hiển thị lẫn `href="mailto:..."`), số điện thoại để dạng `0399xxxxxx` (cả chữ hiển thị lẫn `href="tel:..."`). Trước khi dùng thật, thay tất cả các chuỗi đã che trong `index.html` bằng thông tin thật của bạn — nhớ đổi cả `href` lẫn chữ hiển thị.
- Đây là bản Frontend Demo: form đăng ký và các nút "Chính sách / Điều khoản"
  chỉ hiển thị thông báo demo, chưa kết nối backend hay lưu dữ liệu thật.
- Giá gói tập hiển thị trên trang chỉ mang tính minh họa.
- Font chữ tải từ Google Fonts (Be Vietnam Pro + Oswald) — cần mạng khi xem
  lần đầu; mất mạng vẫn hiển thị bằng font hệ thống.
