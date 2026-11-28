# Hướng dẫn sử dụng mẫu Điện Máy TechHome

Mẫu landing page Điện máy & Đồ gia dụng — HTML + CSS + JavaScript thuần, không cần backend.
Mở file `index.html` bằng trình duyệt là xem được ngay.

## Ý tưởng thiết kế: "Tech Grid"

- Hero 2 cột: bên trái là thông số nổi bật của sản phẩm mới nhất (Smart TV QLED 65" 4K),
  bên phải là ảnh lớn + lưới 3×3 ảnh sản phẩm nhỏ.
- Di chuột (hoặc chạm trên điện thoại) vào ảnh sản phẩm sẽ hiện **giá + tình trạng kho**.
- Nền lưới chấm (dot-grid), tông màu xám than + xanh công nghệ + trắng.
- Thứ tự mục: Danh mục → Vì sao chọn → So sánh nhanh → Bảng giá → Khuyến mãi →
  Về TechHome → Sửa chữa (form) → Hỗ trợ kỹ thuật → Bộ sưu tập → FAQ.

## 1. Đổi ảnh (dễ nhất)

Tất cả ảnh nằm trong thư mục `assets/images/`. Muốn đổi ảnh nào, chỉ cần
**chép ảnh mới đè lên file cũ, giữ nguyên tên file** — không cần sửa code.

| File | Dùng ở đâu | Gợi ý |
|---|---|---|
| `hero.jpg` | Ảnh lớn ở đầu trang (TV trong phòng khách) | Ảnh ngang, tối thiểu 1400×900 px |
| `dich-vu-1.jpg` | Thẻ "Tivi & Âm thanh" + ô lưới hero | Ảnh ngang hoặc dọc đều được (tự cắt vừa khung) |
| `dich-vu-2.jpg` | Thẻ "Tủ lạnh & Tủ đông" + ô lưới hero | Như trên |
| `dich-vu-3.jpg` | Thẻ "Máy giặt & Máy sấy" + ô lưới hero | Như trên |
| `dich-vu-4.jpg` | Thẻ "Điều hòa & Làm mát" + ô lưới hero | Như trên |
| `dich-vu-5.jpg` | Thẻ "Gia dụng nhà bếp" + ô lưới hero | Như trên |
| `dich-vu-6.jpg` | Thẻ "Sửa chữa & Bảo trì" + ô lưới hero | Như trên |
| `ve-chung.jpg` | Mục "Về TechHome" | Ảnh ngang, tối thiểu 1200×800 px |
| `khong-gian-1.jpg` | Bộ sưu tập: Điện thoại 5G | Ảnh vuông hoặc ngang |
| `khong-gian-2.jpg` | Bộ sưu tập: Laptop 14" | Như trên |
| `khong-gian-3.jpg` | Bộ sưu tập: Tai nghe chống ồn | Như trên |
| `khong-gian-4.jpg` | Bộ sưu tập: Đồng hồ thông minh | Như trên |
| `favicon.svg` | Icon nhỏ trên tab trình duyệt | Giữ nguyên hoặc thay bằng logo của bạn |

Lưu ý:

- Dùng ảnh JPG, dung lượng mỗi ảnh nên dưới 300 KB để trang tải nhanh.
- Ảnh dọc hay ngang đều hiển thị đẹp vì khung ảnh tự cắt vừa (`object-fit: cover`).
- Muốn đổi tên file ảnh thì phải sửa cả đường dẫn `src="assets/images/..."` trong `index.html`.
- Ảnh `dich-vu-4.jpg` (điều hòa) chụp phòng ngủ mát mẻ có máy lạnh cửa sổ ở góc phải —
  máy lạnh hơi nhỏ trong khung hình, nên thay bằng ảnh điều hòa cận cảnh nếu có.

## 2. Đổi chữ và nội dung

Mở `index.html` bằng trình soạn thảo văn bản (Notepad, VS Code...) và sửa trực tiếp:

- Tên cửa hàng, số điện thoại, địa chỉ: tìm `TechHome`, `0399xxxxxx`, `128 Nguyễn Huệ xxxxxx`.
- Số điện thoại trong mẫu đang để dạng che `0399xxxxxx` — thay bằng số thật của bạn trước khi dùng.
- **Che thông tin liên hệ (mẫu demo):** địa chỉ chỉ giữ 2–3 từ đầu, phần còn lại thay bằng `xxxxxx` (ví dụ `128 Nguyễn Huệ xxxxxx`); email chỉ giữ 2–3 ký tự đầu trước `@`, phần còn lại thay bằng `xxxxxx` (ví dụ `hel@xxxxxx`); số điện thoại để dạng `0399xxxxxx`. Khi dùng thật, thay cả ba bằng thông tin thật của bạn (cả chữ hiển thị lẫn `href="tel:..."` / `href="mailto:..."`).
- Tên sản phẩm, giá tiền: tìm trong phần `Bảng giá` và các thẻ danh mục.
- Câu hỏi thường gặp: tìm trong phần `FAQ`.
- **Lưu ý:** giá trong mẫu chỉ là giá minh họa cho bản demo.

## 3. Đổi màu sắc

Mở `assets/css/style.css`, sửa các biến màu ở đầu file, trong khối `:root`:

- `--color-charcoal: #1f2937` — màu chủ đạo (xám than)
- `--color-charcoal-dark: #111827` — màu than đậm (nền tối, header, footer)
- `--color-tech: #0284c7` — màu nhấn (xanh công nghệ)
- `--color-tech-light: #38bdf8` — màu xanh sáng (điểm nhấn, hover)
- `--bg-page: #ffffff` — màu nền trang (trắng)
- `--bg-gray: #f1f5f9` — màu nền xám nhạt cho section xen kẽ
- `--text-primary: #1f2937` — màu chữ chính
- `--text-secondary: #64748b` — màu chữ phụ

Đổi mã màu ở đây là đổi toàn bộ trang, không cần sửa từng chỗ.

## 4. Tính năng có sẵn

- Menu mobile, lưới sản phẩm hero hiện giá + tồn kho khi hover.
- Bảng giá lọc theo nhóm + tìm kiếm theo tên sản phẩm.
- Bảng so sánh nhanh 3 mẫu TV, nút "Chọn mẫu này" điền sẵn vào form.
- Form đặt lịch sửa chữa / tư vấn có kiểm tra họ tên / số điện thoại / dịch vụ (bản demo, chưa gửi đi thật).
- FAQ mở/đóng, bộ đếm số liệu chạy khi cuộn tới, nút quay lại đầu trang.
- Modal chi tiết sản phẩm, modal chính sách, toast thông báo — mọi nút/link đều có phản hồi.

## Nguồn ảnh

Ảnh thật từ Unsplash (giấy phép Unsplash License, dùng miễn phí):

| File | Nguồn |
|---|---|
| `hero.jpg` | https://unsplash.com/photos/1593359677879-a4bb92f829d1 |
| `dich-vu-1.jpg` | https://unsplash.com/photos/1593784991095-a205069470b6 |
| `dich-vu-2.jpg` | https://unsplash.com/photos/1571175443880-49e1d25b2bc5 |
| `dich-vu-3.jpg` | https://unsplash.com/photos/1626806787461-102c1bfaaea1 |
| `dich-vu-4.jpg` | https://unsplash.com/photos/1615874959474-d609969a20ed |
| `dich-vu-5.jpg` | https://unsplash.com/photos/1556911220-bff31c812dba |
| `dich-vu-6.jpg` | https://unsplash.com/photos/1621905251189-08b45d6a269e |
| `ve-chung.jpg` | https://unsplash.com/photos/1498049794561-7780e7231661 |
| `khong-gian-1.jpg` | https://unsplash.com/photos/1511707171634-5f897ff02aa9 |
| `khong-gian-2.jpg` | https://unsplash.com/photos/1593642702821-c8da6771f0c6 |
| `khong-gian-3.jpg` | https://unsplash.com/photos/1583394838336-acd977736f90 |
| `khong-gian-4.jpg` | https://unsplash.com/photos/1546868871-7041f2a55e12 |
