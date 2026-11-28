# Hướng dẫn sử dụng mẫu Mộc Lan — Shop Hoa Tươi

Mẫu landing page Shop Hoa Tươi — HTML + CSS + JavaScript thuần, không cần backend.
Mở file `index.html` bằng trình duyệt là xem được ngay.

Ý tưởng thiết kế: **"Organic Scroll"** — hero toàn màn hình với ảnh hoa thật,
zoom chậm + parallax khi cuộn; tông kem pastel, hồng nhạt, xanh lá; thẻ bo cong
mềm, không góc vuông. Thứ tự mục: bộ sưu tập theo mùa → bảng giá → gói quà →
đặt hoa / giao hoa → FAQ.

## 1. Đổi ảnh (dễ nhất)

Tất cả ảnh nằm trong thư mục `assets/images/`. Muốn đổi ảnh nào, chỉ cần
**chép ảnh mới đè lên file cũ, giữ nguyên tên file** — không cần sửa code.

| File | Dùng ở đâu | Gợi ý |
|---|---|---|
| `hero.jpg` | Ảnh hoa toàn màn hình ở đầu trang | Ảnh ngang, tối thiểu 1800×1200 px |
| `dich-vu-1.jpg` | Thẻ "Bó hoa trái tim" | Ảnh ngang hoặc dọc đều được (tự cắt vừa khung) |
| `dich-vu-2.jpg` | Thẻ "Tulip mùa xuân" | Như trên |
| `dich-vu-3.jpg` | Thẻ "Tulip hồng pastel" | Như trên |
| `dich-vu-4.jpg` | Thẻ "Hồng đơn cành" | Như trên |
| `dich-vu-5.jpg` | Thẻ "Anh đào mùa hoa" | Như trên |
| `dich-vu-6.jpg` | Thẻ "Hoa đồng nội" | Như trên |
| `gioi-thieu.jpg` | Mục "Câu chuyện Mộc Lan" | Ảnh dọc, tối thiểu 900×1100 px |
| `bo-suu-tap-1.jpg` | Gallery "Hoa cưới cầm tay" | Ảnh dọc hoặc vuông |
| `bo-suu-tap-2.jpg` | Gallery "Hồng đỏ rực rỡ" | Như trên |
| `bo-suu-tap-3.jpg` | Gallery "Hồng cầu vồng" | Như trên |
| `bo-suu-tap-4.jpg` | Gallery "Ly hồng thanh khiết" | Như trên |
| `favicon.svg` | Icon nhỏ trên tab trình duyệt | Giữ nguyên hoặc thay bằng logo của bạn |

Lưu ý:

- Dùng ảnh JPG, dung lượng mỗi ảnh nên dưới 300 KB để trang tải nhanh
  (ảnh trong mẫu có vài ảnh trên 300 KB — nên nén lại trước khi dùng thật).
- Ảnh dọc hay ngang đều hiển thị đẹp vì khung ảnh tự cắt vừa (`object-fit: cover`).
- Muốn đổi tên file ảnh thì phải sửa cả đường dẫn `src="assets/images/..."` trong `index.html`.

## 2. Đổi chữ và nội dung

Mở `index.html` bằng trình soạn thảo văn bản (Notepad, VS Code...) và sửa trực tiếp:

- Tên shop, số điện thoại, địa chỉ: tìm `Mộc Lan`, `0399xxxxxx`, `45 Lê Lợi xxxxxx`.
- Số điện thoại trong mẫu đang để dạng che `0399xxxxxx` — thay bằng số thật của bạn trước khi dùng.
- **Che thông tin liên hệ (mẫu demo):** địa chỉ chỉ giữ 2–3 từ đầu, phần còn lại thay bằng `xxxxxx` (ví dụ `45 Lê Lợi xxxxxx`); email chỉ giữ 2–3 ký tự đầu trước `@`, phần còn lại thay bằng `xxxxxx` (ví dụ `moc@xxxxxx`); số điện thoại để dạng `0399xxxxxx`. Khi dùng thật, thay cả ba bằng thông tin thật của bạn (cả chữ hiển thị lẫn `href="tel:..."` / `href="mailto:..."`).
- Tên mẫu hoa, giá tiền: tìm trong phần `Bộ sưu tập` và `Bảng giá`.
- Câu hỏi thường gặp: tìm trong phần `FAQ`.
- **Lưu ý:** giá trong mẫu chỉ là giá minh họa cho bản demo.

## 3. Đổi màu sắc

Mở `assets/css/style.css`, sửa các biến màu ở đầu file, trong khối `:root`:

- `--color-primary: #E86A92` — màu chủ đạo (hồng hoa)
- `--color-primary-dark: #C94F77` — hồng đậm (hover, giá tiền)
- `--color-secondary: #5C7A4E` — màu nhấn (xanh lá)
- `--color-secondary-dark: #3E5C34` — xanh lá đậm
- `--bg-primary: #FFF8F0` — màu nền trang (kem pastel)
- `--bg-alt: #FDEEF2` — màu nền xen kẽ (hồng kem nhạt)
- `--text-primary: #3A2E33` — màu chữ chính

Đổi mã màu ở đây là đổi toàn bộ trang, không cần sửa từng chỗ.

## 4. Tính năng có sẵn

- Menu mobile, hero zoom chậm + parallax khi cuộn, hiệu ứng hiện dần khi cuộn.
- Bảng giá lọc theo loại hoa + tìm kiếm; nút "Xem giá" ở thẻ dịch vụ lọc bảng giá.
- Nút "Đặt hoa" điền sẵn mẫu hoa vào form; nút "Chọn gói này" thêm gói quà vào ghi chú.
- Form đặt hoa có kiểm tra họ tên / số điện thoại Việt Nam / mẫu hoa (bản demo, chưa gửi đi thật).
- FAQ mở/đóng, bộ đếm số liệu chạy khi cuộn tới, bấm ảnh gallery xem chú thích, nút quay lại đầu trang.

## Nguồn ảnh

Ảnh trong mẫu lấy từ Unsplash (miễn phí dùng cho mục đích thương mại,
không cần ghi nguồn). Nên thay bằng ảnh thật của shop khi đưa vào sử dụng.

- `hero.jpg` — https://images.unsplash.com/photo-1490750967868-88aa4486c946
- `dich-vu-1.jpg` — https://images.unsplash.com/photo-1526047932273-341f2a7631f9
- `dich-vu-2.jpg` — https://images.unsplash.com/photo-1561181286-d3fee7d55364
- `dich-vu-3.jpg` — https://images.unsplash.com/photo-1520763185298-1b434c919102
- `dich-vu-4.jpg` — https://images.unsplash.com/photo-1518895949257-7621c3c786d7
- `dich-vu-5.jpg` — https://images.unsplash.com/photo-1522383225653-ed111181a951
- `dich-vu-6.jpg` — https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07
- `gioi-thieu.jpg` — https://images.unsplash.com/photo-1457089328109-e5d9bd499191
- `bo-suu-tap-1.jpg` — https://images.unsplash.com/photo-1487530811176-3780de880c2d
- `bo-suu-tap-2.jpg` — https://images.unsplash.com/photo-1494972308805-463bc619d34e
- `bo-suu-tap-3.jpg` — https://images.unsplash.com/photo-1508610048659-a06b669e3321
- `bo-suu-tap-4.jpg` — https://images.unsplash.com/photo-1502977249166-824b3a8a4d6d
