# Hướng dẫn sử dụng mẫu Salon Lụa

Mẫu landing page Salon Tóc & Tạo Mẫu theo phong cách "Editorial Magazine"
— ảnh bìa tạp chí, bố cục bất đối xứng, chữ serif lớn. HTML + CSS +
JavaScript thuần, không cần backend. Mở file `index.html` bằng trình
duyệt là xem được ngay.

## 1. Đổi ảnh (dễ nhất)

Tất cả ảnh nằm trong thư mục `assets/images/`. Muốn đổi ảnh nào, chỉ cần
**chép ảnh mới đè lên file cũ, giữ nguyên tên file** — không cần sửa code.

| File | Dùng ở đâu | Gợi ý |
|---|---|---|
| `hero.jpg` | Ảnh bìa tạp chí ở đầu trang | Ảnh dọc (chân dung người mẫu tóc), tối thiểu 1200×1400 px |
| `dich-vu-1.jpg` | Thẻ "Cắt tóc tạo kiểu" | Ảnh dọc, stylist đang làm tóc |
| `dich-vu-2.jpg` | Thẻ "Uốn xoăn sóng nước" | Ảnh dọc, mái tóc xoăn |
| `dich-vu-3.jpg` | Thẻ "Nhuộm tóc thời trang" | Ảnh dọc, tóc nhuộm màu sáng |
| `dich-vu-4.jpg` | Thẻ "Duỗi & sấy tạo kiểu" | Ảnh dọc, stylist đang sấy tóc |
| `dich-vu-5.jpg` | Thẻ "Gội đầu dưỡng sinh" | Ảnh dọc, gội đầu tại bồn gội |
| `dich-vu-6.jpg` | Thẻ "Tạo kiểu dự tiệc & makeup" | Ảnh dọc, trang điểm / làm tóc cô dâu |
| `ve-chung-toi.jpg` | Mục "Câu chuyện" về salon | Ảnh ngang, không gian salon |
| `bo-suu-tap-1.jpg` | Mục "Bộ sưu tập" — Không gian salon | Ảnh ngang |
| `bo-suu-tap-2.jpg` | Mục "Bộ sưu tập" — Đội ngũ stylist | Ảnh ngang |
| `bo-suu-tap-3.jpg` | Mục "Bộ sưu tập" — Góc cắt tóc nam | Ảnh ngang |
| `bo-suu-tap-4.jpg` | Mục "Bộ sưu tập" — Dụng cụ tạo kiểu | Ảnh dọc hoặc ngang |
| `favicon.svg` | Icon nhỏ trên tab trình duyệt | Giữ nguyên hoặc thay bằng logo của bạn |

Lưu ý:

- Dùng ảnh JPG, dung lượng mỗi ảnh nên dưới 300 KB để trang tải nhanh
  (ảnh `hero.jpg` trong mẫu nặng ~530 KB — nên nén lại trước khi dùng thật).
- Ảnh dọc hay ngang đều hiển thị đẹp vì khung ảnh tự cắt vừa (`object-fit: cover`).
- Muốn đổi tên file ảnh thì phải sửa cả đường dẫn `src="assets/images/..."` trong `index.html`.

## 2. Đổi chữ và nội dung

Mở `index.html` bằng trình soạn thảo văn bản (Notepad, VS Code...) và sửa trực tiếp:

- Tên salon, số điện thoại, địa chỉ: tìm `Salon Lụa`, `0399xxxxxx`, `86 Hai Bà Trưng xxxxxx`.
- Số điện thoại trong mẫu đang để dạng che `0399xxxxxx` — thay bằng số thật của bạn trước khi dùng.
- **Che thông tin liên hệ (mẫu demo):** địa chỉ chỉ giữ 2–3 từ đầu, phần còn lại thay bằng `xxxxxx` (ví dụ `86 Hai Bà Trưng xxxxxx`); email chỉ giữ 2–3 ký tự đầu trước `@`, phần còn lại thay bằng `xxxxxx` (ví dụ `sal@xxxxxx`); số điện thoại để dạng `0399xxxxxx`. Khi dùng thật, thay cả ba bằng thông tin thật của bạn (cả chữ hiển thị lẫn `href="tel:..."` / `href="mailto:..."`).
- Tên dịch vụ, giá tiền: tìm trong phần `Dịch vụ` và `Bảng giá`.
- Tên stylist, đánh giá khách hàng: tìm trong phần `Đội ngũ` và `Khách hàng nói gì`.
- Câu hỏi thường gặp: tìm trong phần `FAQ`.
- **Lưu ý:** giá trong mẫu chỉ là giá minh họa cho bản demo.

## 3. Đổi màu sắc

Mở `assets/css/style.css`, sửa các biến màu ở đầu file, trong khối `:root`:

- `--color-primary: #2E1440` — màu chủ đạo (tím đậm)
- `--color-secondary: #E9D9A6` — màu nhấn (vàng kim, dùng trên nền tím)
- `--color-accent: #C9A7E0` — màu nhấn phụ (tím nhạt)
- `--bg-primary: #FAF4E8` — màu nền trang (kem trắng)
- `--bg-dark: #2E1440` — màu nền các mục tối
- `--text-primary: #1D141B` — màu chữ chính

Đổi mã màu ở đây là đổi toàn bộ trang, không cần sửa từng chỗ.

## 4. Tính năng có sẵn

- Menu mobile, bảng giá lọc + tìm kiếm, nút "Xem giá" lọc theo nhóm dịch vụ.
- Nút "Đặt lịch" trên thẻ dịch vụ và bảng giá tự điền sẵn dịch vụ vào phiếu đặt lịch; nút stylist tự chọn sẵn stylist yêu thích.
- Form đặt lịch có kiểm tra họ tên / số điện thoại / dịch vụ (bản demo, chưa gửi đi thật).
- FAQ mở/đóng, bộ đếm số liệu chạy khi cuộn tới, nút quay lại đầu trang.
- Hiệu ứng hiện dần khi cuộn trang (tự tắt nếu máy bật "giảm chuyển động").

## Nguồn ảnh

Ảnh trong mẫu lấy từ Unsplash (miễn phí dùng cho mục đích thương mại,
không cần ghi nguồn). Nên thay bằng ảnh thật của salon khi đưa vào sử dụng.

- `hero.jpg` — https://images.unsplash.com/photo-1492106087820-71f1a00d2b11
- `dich-vu-1.jpg` — https://images.unsplash.com/photo-1605497788044-5a32c7078486
- `dich-vu-2.jpg` — https://images.unsplash.com/photo-1519699047748-de8e457a634e
- `dich-vu-3.jpg` — https://images.unsplash.com/photo-1595959183082-7b570b7e08e2
- `dich-vu-4.jpg` — https://images.unsplash.com/photo-1580618672591-eb180b1a973f
- `dich-vu-5.jpg` — https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1
- `dich-vu-6.jpg` — https://images.unsplash.com/photo-1487412947147-5cebf100ffc2
- `ve-chung-toi.jpg` — https://images.unsplash.com/photo-1600948836101-f9ffda59d250
- `bo-suu-tap-1.jpg` — https://images.unsplash.com/photo-1560066984-138dadb4c035
- `bo-suu-tap-2.jpg` — https://images.unsplash.com/photo-1559599101-f09722fb4948
- `bo-suu-tap-3.jpg` — https://images.unsplash.com/photo-1512690459411-b9245aed614b
- `bo-suu-tap-4.jpg` — https://images.unsplash.com/photo-1522338140262-f46f5913618a
