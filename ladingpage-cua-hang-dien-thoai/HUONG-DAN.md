# Hướng dẫn sử dụng mẫu Nova Mobile — Cửa Hàng Điện Thoại

Mẫu landing page Cửa Hàng Điện Thoại — HTML + CSS + JavaScript thuần, không cần backend.
Mở file `index.html` bằng trình duyệt là xem được ngay.

**Ý tưởng thiết kế — "Spec Comparison" (So sánh cấu hình):** nền đen tối giản,
điểm nhấn gradient tím–hồng–xanh; điện thoại hero nghiêng 3D (xoay theo chuột/chạm),
bảng so sánh 3 dòng máy tự tô sáng ô khác biệt, rồi tới phụ kiện, máy tính giá thu cũ,
form đặt hàng và vị trí cửa hàng.

## 1. Đổi ảnh (dễ nhất)

Tất cả ảnh nằm trong thư mục `assets/images/`. Muốn đổi ảnh nào, chỉ cần
**chép ảnh mới đè lên file cũ, giữ nguyên tên file** — không cần sửa code.

| File | Dùng ở đâu | Gợi ý |
|---|---|---|
| `hero.jpg` | Ảnh trong màn hình điện thoại hero | Ảnh dọc, tối thiểu 800×1200 px |
| `dich-vu-1.jpg` | Thẻ "Điện thoại chính hãng" | Ảnh ngang hoặc dọc đều được (tự cắt vừa khung) |
| `dich-vu-2.jpg` | Thẻ "Thu cũ đổi mới" | Như trên |
| `dich-vu-3.jpg` | Thẻ "Sửa chữa lấy ngay" | Như trên |
| `dich-vu-4.jpg` | Thẻ "Phụ kiện chính hãng" | Như trên |
| `dich-vu-5.jpg` | Thẻ "Trả góp 0%" | Như trên |
| `dich-vu-6.jpg` | Thẻ "Bảo hành 24 tháng" | Như trên |
| `ve-chung-toi.jpg` | Mục "Về Nova Mobile" | Ảnh ngang, tối thiểu 900×600 px |
| `gallery-1.jpg` | Thư viện — Nova X1 Pro | Ảnh vuông hoặc ngang |
| `gallery-2.jpg` | Thư viện — Nova X1 Ultra | Như trên |
| `gallery-3.jpg` | Thư viện — Nova X1 | Như trên |
| `gallery-4.jpg` | Thư viện — Phụ kiện Nova | Như trên |
| `favicon.svg` | Icon nhỏ trên tab trình duyệt | Giữ nguyên hoặc thay bằng logo của bạn |

Lưu ý:

- Dùng ảnh JPG, dung lượng mỗi ảnh nên dưới 300 KB để trang tải nhanh.
- Ảnh dọc hay ngang đều hiển thị đẹp vì khung ảnh tự cắt vừa (`object-fit: cover`).
- Muốn đổi tên file ảnh thì phải sửa cả đường dẫn `src="assets/images/..."` trong `index.html`.

## 2. Đổi chữ và nội dung

Mở `index.html` bằng trình soạn thảo văn bản (Notepad, VS Code...) và sửa trực tiếp:

- Tên cửa hàng, số điện thoại, địa chỉ: tìm `Nova Mobile`, `0399xxxxxx`, `128 Nguyễn Huệ xxxxxx`.
- Số điện thoại trong mẫu đang để dạng che `0399xxxxxx` — thay bằng số thật của bạn trước khi dùng.
- **Che thông tin liên hệ (mẫu demo):** địa chỉ chỉ giữ 2–3 từ đầu, phần còn lại thay bằng `xxxxxx` (ví dụ `128 Nguyễn Huệ xxxxxx`); email chỉ giữ 2–3 ký tự đầu trước `@`, phần còn lại thay bằng `xxxxxx` (ví dụ `hel@xxxxxx`); số điện thoại để dạng `0399xxxxxx`. Khi dùng thật, thay cả ba bằng thông tin thật của bạn (cả chữ hiển thị lẫn `href="tel:..."` / `href="mailto:..."`).
- Tên máy, giá tiền: tìm trong phần `So sánh`, `Bảng giá` và `Thu cũ đổi mới`.
- Câu hỏi thường gặp: tìm trong phần `FAQ`.
- **Lưu ý:** giá trong mẫu chỉ là giá minh họa cho bản demo.

## 3. Đổi màu sắc

Mở `assets/css/style.css`, sửa các biến màu ở đầu file, trong khối `:root` (đã có chú thích tiếng Việt từng biến):

- `--color-primary: #a855f7` — màu chủ đạo (tím)
- `--color-pink: #ec4899` — màu nhấn (hồng)
- `--color-blue: #3b82f6` — màu nhấn (xanh dương)
- `--bg-primary: #0b0b12` — màu nền trang (đen)
- `--text-primary: #f4f4f8` — màu chữ chính

Đổi mã màu ở đây là đổi toàn bộ trang, không cần sửa từng chỗ.

## 4. Tính năng có sẵn

- Hero: điện thoại nghiêng 3D xoay theo chuột/chạm; bấm vào nhãn thông số (màn hình, camera, pin) để xem chi tiết.
- Bảng so sánh 3 dòng máy: ô khác nhau tự tô sáng; nút "Chọn máy này" điền sẵn vào đơn đặt hàng.
- Bảng giá 10 món: lọc theo nhóm (Điện thoại / Phụ kiện / Dịch vụ) + tìm kiếm theo tên.
- Máy tính giá thu cũ: chọn hãng, đời máy, tình trạng, năm mua → giá thu ước tính; nút "Đặt lịch thu cũ" điền sẵn vào đơn.
- Form đặt hàng có kiểm tra họ tên / số điện thoại / sản phẩm (bản demo, chưa gửi đi thật).
- FAQ mở/đóng, bộ đếm số liệu chạy khi cuộn tới, thư viện ảnh xem lớn, nút quay lại đầu trang.
- Mọi nút/link đều có phản hồi: modal chi tiết, điền sẵn form, modal chính sách hoặc thông báo (toast) — không có nút chết.

## Nguồn ảnh

Ảnh trong mẫu lấy từ Unsplash (miễn phí dùng cho mục đích thương mại,
không cần ghi nguồn). Nên thay bằng ảnh thật của cửa hàng khi đưa vào sử dụng.

- `hero.jpg` — https://images.unsplash.com/photo-1511707171634-5f897ff02aa9
- `dich-vu-1.jpg` — https://images.unsplash.com/photo-1592750475338-74b7b21085ab
- `dich-vu-2.jpg` — https://images.unsplash.com/photo-1512499617640-c74ae3a79d37
- `dich-vu-3.jpg` — https://images.unsplash.com/photo-1518770660439-4636190af475
- `dich-vu-4.jpg` — https://images.unsplash.com/photo-1590658268037-6bf12165a8df
- `dich-vu-5.jpg` — https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2
- `dich-vu-6.jpg` — https://images.unsplash.com/photo-1580910051074-3eb694886505
- `ve-chung-toi.jpg` — https://images.unsplash.com/photo-1533228100845-08145b01de14
- `gallery-1.jpg` — https://images.unsplash.com/photo-1605236453806-6ff36851218e
- `gallery-2.jpg` — https://images.unsplash.com/photo-1616348436168-de43ad0db179
- `gallery-3.jpg` — https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5
- `gallery-4.jpg` — https://images.unsplash.com/photo-1583394838336-acd977736f90
