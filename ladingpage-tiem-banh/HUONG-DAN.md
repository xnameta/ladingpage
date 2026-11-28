# Hướng dẫn sử dụng mẫu Tiệm Bánh Ngọt Ngào

Mẫu landing page Tiệm Bánh — HTML + CSS + JavaScript thuần, không cần backend.
Mở file `index.html` bằng trình duyệt là xem được ngay.

Phong cách: **"Appetizing Pop"** — nền kem, thẻ bánh nổi bật với bóng mềm,
điểm nhấn hồng — cam — nâu socola. Ảnh hero là bánh kem cắt lát (thấy rõ lớp
kem và dâu bên trong), di chuột lên ảnh bánh sẽ phóng to nhẹ.

## 1. Đổi ảnh (dễ nhất)

Tất cả ảnh nằm trong thư mục `assets/images/`. Muốn đổi ảnh nào, chỉ cần
**chép ảnh mới đè lên file cũ, giữ nguyên tên file** — không cần sửa code.

| File | Dùng ở đâu | Gợi ý |
|---|---|---|
| `hero.jpg` | Ảnh lớn ở đầu trang (bánh kem dâu cắt lát) | Ảnh ngang hoặc dọc đều được, tối thiểu 1200×900 px |
| `dich-vu-1.jpg` | Thẻ "Bánh kem sinh nhật" | Ảnh bánh kem nhiều tầng |
| `dich-vu-2.jpg` | Thẻ "Bánh ngọt Pháp" | Ảnh bánh kem socola |
| `dich-vu-3.jpg` | Thẻ "Croissant & bánh mì bơ" | Ảnh croissant mới nướng |
| `dich-vu-4.jpg` | Thẻ "Cupcake & bánh mini" | Ảnh cupcake |
| `dich-vu-5.jpg` | Thẻ "Bánh mì tươi mỗi ngày" | Ảnh bánh mì nguyên ổ |
| `dich-vu-6.jpg` | Thẻ "Bánh theo yêu cầu" | Ảnh quầy bánh của tiệm |
| `ve-chung-toi.jpg` | Mục "Nguyên liệu tươi mỗi ngày" | Ảnh thợ làm bánh / bếp bánh |
| `gallery-1.jpg` | Thư viện: Bánh mì tươi mỗi sáng | Ảnh ngang |
| `gallery-2.jpg` | Thư viện: Bánh quy socola chip | Ảnh ngang |
| `gallery-3.jpg` | Thư viện: Panna cotta dâu tươi | Ảnh ngang |
| `gallery-4.jpg` | Thư viện: Bánh kem cưới & kỷ niệm | Ảnh ngang |
| `favicon.svg` | Icon nhỏ trên tab trình duyệt | Giữ nguyên hoặc thay bằng logo của bạn |

Lưu ý:

- Dùng ảnh JPG, dung lượng mỗi ảnh nên dưới 300 KB để trang tải nhanh.
- Ảnh dọc hay ngang đều hiển thị đẹp vì khung ảnh tự cắt vừa (`object-fit: cover`).
- Muốn đổi tên file ảnh thì phải sửa cả đường dẫn `src="assets/images/..."` trong `index.html`.

## 2. Đổi chữ và nội dung

Mở `index.html` bằng trình soạn thảo văn bản (Notepad, VS Code...) và sửa trực tiếp:

- Tên tiệm, số điện thoại, địa chỉ: tìm `Ngọt Ngào`, `0399xxxxxx`, `78 Lê Thánh Tôn xxxxxx`.
- Số điện thoại trong mẫu đang để dạng che `0399xxxxxx` — thay bằng số thật của bạn trước khi dùng.
- **Che thông tin liên hệ (mẫu demo):** địa chỉ chỉ giữ 2–3 từ đầu, phần còn lại thay bằng `xxxxxx` (ví dụ `78 Lê Thánh Tôn xxxxxx`); email chỉ giữ 2–3 ký tự đầu trước `@`, phần còn lại thay bằng `xxxxxx` (ví dụ `ng@xxxxxx`); số điện thoại để dạng `0399xxxxxx`. Khi dùng thật, thay cả ba bằng thông tin thật của bạn (cả chữ hiển thị lẫn `href="tel:..."` / `href="mailto:..."`).
- Tên bánh, giá tiền: tìm trong phần `Bảng giá` và trong danh sách chọn bánh của form đặt bánh (hai chỗ phải khớp nhau).
- Phí giao hàng: sửa trong bảng ở phần `Phí giao hàng`.
- Câu hỏi thường gặp: tìm trong phần `FAQ`.
- **Lưu ý:** giá trong mẫu chỉ là giá minh họa cho bản demo.

## 3. Đổi màu sắc

Mở `assets/css/style.css`, sửa các biến màu ở đầu file, trong khối `:root`:

- `--mau-hong: #E75480` — hồng chủ đạo
- `--mau-hong-dam: #C7436B` — hồng đậm khi hover
- `--mau-cam: #F57C00` — cam điểm nhấn
- `--mau-socola: #4E342E` — nâu socola (chữ chính, nền thống kê)
- `--mau-nen: #FFF8EE` — nền trang màu kem
- `--mau-nen-trang: #FFFFFF` — nền thẻ

Đổi mã màu ở đây là đổi toàn bộ trang, không cần sửa từng chỗ.

## 4. Tính năng có sẵn

- Menu mobile, bảng giá lọc theo loại bánh (ngọt / mặn) + tìm kiếm, nút "Xem giá" lọc theo nhóm bánh.
- Nút "Xem chi tiết" ở mỗi thẻ dịch vụ mở cửa sổ mô tả chi tiết món bánh.
- Form đặt bánh có chọn bánh, ngày / giờ nhận, số lượng, kiểm tra họ tên / số điện thoại / bánh đã chọn (bản demo, chưa gửi đi thật). Nút "Đặt ngay" ở bảng giá tự điền sẵn bánh vào form.
- Bảng phí giao hàng theo khoảng cách, miễn phí đơn từ 500.000đ trong bán kính 5km.
- Nút mạng xã hội ở footer hiện thông báo (toast); link "Chính sách bảo mật" / "Điều khoản" mở cửa sổ nội dung.
- FAQ mở/đóng, bộ đếm số liệu chạy khi cuộn tới, nút quay lại đầu trang.

## Nguồn ảnh

Ảnh thật từ Unsplash (miễn phí, dùng cho demo). Nguồn từng ảnh:

- `hero.jpg` — https://unsplash.com/photos/1565958011703-44f9829ba187 (bánh kem dâu cắt lát)
- `dich-vu-1.jpg` — https://unsplash.com/photos/1464349095431-e9a21285b5f3 (bánh kem sinh nhật nhiều tầng)
- `dich-vu-2.jpg` — https://unsplash.com/photos/1578985545062-69928b1d9587 (bánh kem socola)
- `dich-vu-3.jpg` — https://unsplash.com/photos/1555507036-ab1f4038808a (croissant mới nướng)
- `dich-vu-4.jpg` — https://unsplash.com/photos/1486427944299-d1955d23e34d (cupcake kem xanh)
- `dich-vu-5.jpg` — https://unsplash.com/photos/1509440159596-0249088772ff (bánh mì nguyên ổ)
- `dich-vu-6.jpg` — https://unsplash.com/photos/1517433670267-08bbd4be890f (quầy bánh trong tiệm)
- `ve-chung-toi.jpg` — https://unsplash.com/photos/1556910103-1c02745aae4d (người nấu ăn trong bếp)
- `gallery-1.jpg` — https://unsplash.com/photos/1608198093002-ad4e005484ec (giỏ bánh mì tươi)
- `gallery-2.jpg` — https://unsplash.com/photos/1558961363-fa8fdf82db35 (bánh quy socola chip)
- `gallery-3.jpg` — https://unsplash.com/photos/1488477181946-6428a0291777 (panna cotta dâu)
- `gallery-4.jpg` — https://unsplash.com/photos/1535141192574-5d4897c12636 (bánh kem trắng dâu & việt quất)

## Đổi màu

Mở `assets/css/style.css`, sửa các biến ở đầu file trong `:root`:

```css
--mau-hong: #E75480;   /* hồng chủ đạo */
--mau-cam: #F57C00;    /* cam điểm nhấn */
--mau-socola: #4E342E; /* nâu socola */
```

Đổi các dòng này là đổi màu toàn trang, không cần sửa chỗ khác.

## Lưu ý

- Form đặt bánh là **bản demo**: bấm gửi chỉ hiện thông báo thành công, không gửi dữ liệu đi đâu. Muốn nhận đặt bánh thật, cần nối backend/Zalo OA.
- Font chữ tải từ Google Fonts, cần có mạng mới hiển thị đúng font;
  mất mạng trang vẫn hiện bằng font hệ thống.
