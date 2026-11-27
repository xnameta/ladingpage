# Hướng dẫn sử dụng mẫu Sen Spa

Mẫu landing page Spa & Làm đẹp — HTML + CSS + JavaScript thuần, không cần backend.
Mở file `index.html` bằng trình duyệt là xem được ngay.

## 1. Đổi ảnh (dễ nhất)

Tất cả ảnh nằm trong thư mục `assets/images/`. Muốn đổi ảnh nào, chỉ cần
**chép ảnh mới đè lên file cũ, giữ nguyên tên file** — không cần sửa code.

| File | Dùng ở đâu | Gợi ý |
|---|---|---|
| `hero.jpg` | Ảnh lớn ở đầu trang | Ảnh ngang, tối thiểu 1400×900 px |
| `dich-vu-1.jpg` | Thẻ "Chăm sóc da mặt" | Ảnh ngang hoặc dọc đều được (tự cắt vừa khung) |
| `dich-vu-2.jpg` | Thẻ "Massage thư giãn" | Như trên |
| `dich-vu-3.jpg` | Thẻ "Gội đầu dưỡng sinh" | Như trên |
| `dich-vu-4.jpg` | Thẻ "Triệt lông công nghệ mới" | Như trên |
| `dich-vu-5.jpg` | Thẻ "Dưỡng thể & tắm trắng" | Như trên |
| `dich-vu-6.jpg` | Thẻ "Chăm sóc móng" | Như trên |
| `khong-gian-1.jpg` | Mục "Không gian Sen Spa" | Ảnh ngang, tối thiểu 900×600 px |
| `khong-gian-2.jpg` | Mục "Không gian Sen Spa" | Như trên |
| `khong-gian-3.jpg` | Mục "Không gian Sen Spa" | Như trên |
| `favicon.svg` | Icon nhỏ trên tab trình duyệt | Giữ nguyên hoặc thay bằng logo của bạn |

Lưu ý:

- Dùng ảnh JPG, dung lượng mỗi ảnh nên dưới 300 KB để trang tải nhanh.
- Ảnh dọc hay ngang đều hiển thị đẹp vì khung ảnh tự cắt vừa (`object-fit: cover`).
- Muốn đổi tên file ảnh thì phải sửa cả đường dẫn `src="assets/images/..."` trong `index.html`.

## 2. Đổi chữ và nội dung

Mở `index.html` bằng trình soạn thảo văn bản (Notepad, VS Code...) và sửa trực tiếp:

- Tên spa, số điện thoại, địa chỉ: tìm `Sen Spa`, `0399xxxxxx`, `128 Nguyễn Huệ xxxxxx`.
- Số điện thoại trong mẫu đang để dạng che `0399xxxxxx` — thay bằng số thật của bạn trước khi dùng.
- **Che thông tin liên hệ (mẫu demo):** địa chỉ chỉ giữ 2–3 từ đầu, phần còn lại thay bằng `xxxxxx` (ví dụ `128 Nguyễn Huệ xxxxxx`); email chỉ giữ 2–3 ký tự đầu trước `@`, phần còn lại thay bằng `xxxxxx` (ví dụ `hel@xxxxxx`); số điện thoại để dạng `0399xxxxxx`. Khi dùng thật, thay cả ba bằng thông tin thật của bạn (cả chữ hiển thị lẫn `href="tel:..."` / `href="mailto:..."`).
- Tên dịch vụ, giá tiền: tìm trong phần `Dịch vụ` và `Bảng giá`.
- Câu hỏi thường gặp: tìm trong phần `FAQ`.
- **Lưu ý:** giá trong mẫu chỉ là giá minh họa cho bản demo.

## 3. Đổi màu sắc

Mở `assets/css/style.css`, sửa các biến màu ở đầu file, trong khối `:root`:

- `--color-primary: #2F5D50` — màu chủ đạo (xanh lá sen)
- `--color-secondary: #C08A5E` — màu nhấn (nâu đồng)
- `--color-accent: #B76E79` — màu nhấn phụ (hồng sen)
- `--bg-primary: #FBF7F1` — màu nền trang
- `--text-primary: #2B2B26` — màu chữ chính

Đổi mã màu ở đây là đổi toàn bộ trang, không cần sửa từng chỗ.

## 4. Tính năng có sẵn

- Menu mobile, bảng giá lọc + tìm kiếm, nút "Xem giá" lọc theo nhóm dịch vụ.
- Form đặt lịch có kiểm tra họ tên / số điện thoại / dịch vụ (bản demo, chưa gửi đi thật).
- FAQ mở/đóng, bộ đếm số liệu chạy khi cuộn tới, nút quay lại đầu trang.

## Nguồn ảnh

Ảnh trong mẫu lấy từ Unsplash (miễn phí dùng cho mục đích thương mại,
không cần ghi nguồn). Nên thay bằng ảnh thật của spa khi đưa vào sử dụng.

- `hero.jpg` — https://images.unsplash.com/photo-1544161515-4ab6ce6db874
- `dich-vu-1.jpg` — https://images.unsplash.com/photo-1570172619644-dfd03ed5d881
- `dich-vu-2.jpg` — https://images.unsplash.com/photo-1600334129128-685c5582fd35
- `dich-vu-3.jpg` — https://images.unsplash.com/photo-1560066984-138dadb4c035
- `dich-vu-4.jpg` — https://images.unsplash.com/photo-1540555700478-4be289fbecef
- `dich-vu-5.jpg` — https://images.unsplash.com/photo-1571781926291-c477ebfd024b
- `dich-vu-6.jpg` — https://images.unsplash.com/photo-1604654894610-df63bc536371
- `khong-gian-1.jpg` — https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2
- `khong-gian-2.jpg` — https://images.unsplash.com/photo-1519823551278-64ac92734fb1
- `khong-gian-3.jpg` — https://images.unsplash.com/photo-1515377905703-c4788e51af15
