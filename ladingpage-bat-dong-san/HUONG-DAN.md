# HƯỚNG DẪN SỬ DỤNG — An Cư Land (Landing Page Bất Động Sản)

Mẫu landing page tĩnh (chỉ HTML + CSS + JavaScript thuần, không backend, không cần build).
Mở file `index.html` bằng trình duyệt là xem được ngay.

## 1. Đổi ảnh

- Ảnh nằm trong thư mục `assets/images/`.
- Muốn đổi ảnh nào thì **thay file mới vào đúng tên file cũ** (giữ nguyên tên, giữ đúng tỉ lệ ngang khoảng 3:2, dung lượng nên dưới 500KB để trang tải nhanh). Không cần sửa code.
- Ví dụ: muốn đổi ảnh hero thì thay file `hero.jpg` bằng ảnh mới (cũng đặt tên `hero.jpg`).

| File | Dùng ở đâu |
| --- | --- |
| `hero.jpg` | Ảnh lớn trang đầu (hero) |
| `dich-vu-1.jpg` → `dich-vu-6.jpg` | 6 thẻ dịch vụ |
| `can-ho-1.jpg` → `can-ho-6.jpg` | 6 bất động sản nổi bật |
| `ve-chung-toi.jpg`, `doi-ngu.jpg` | Mục "Về An Cư Land" |
| `favicon.svg` | Icon nhỏ trên tab trình duyệt |

## 2. Đổi chữ, giá, số điện thoại

- Mở file `index.html` bằng trình soạn thảo văn bản (Notepad, VS Code...), tìm đúng dòng chữ cần đổi và sửa trực tiếp rồi lưu lại.
- Số hotline `0399xxxxxx`, email `lie@xxxxxx`, địa chỉ `123 Nguyễn Văn Linh xxxxxx` xuất hiện ở header, mục liên hệ và footer — nhớ đổi đủ các chỗ (dùng tìm-kiếm-thay-thế toàn file).
- **Che thông tin liên hệ trong mẫu demo:** địa chỉ chỉ giữ 2–3 từ đầu rồi thêm `xxxxxx` (ví dụ `123 Nguyễn Văn Linh, Quận 7, TP.HCM` → `123 Nguyễn Văn Linh xxxxxx`); email chỉ giữ 2–3 ký tự đầu trước `@` rồi `@xxxxxx` (ví dụ `lienhe@anculand.vn` → `lie@xxxxxx`); điện thoại để dạng `0399xxxxxx`. Thay bằng thông tin thật của bạn trước khi dùng.
- Giá bất động sản: sửa trong từng thẻ `.listing-card` (cả chữ giá hiển thị và thuộc tính `data-listing-price` của nút "Xem chi tiết").
- Số liệu thống kê (2.500+, 98%, 350+, 8 năm): sửa thuộc tính `data-counter` và `data-suffix` trong mục `#thong-ke`.

## 3. Đổi màu

- Mở file `assets/css/style.css`, sửa các biến màu ở đầu file trong khối `:root`:
  - `--mau-chinh`: màu chủ đạo (xanh đậm)
  - `--mau-phu`: màu nhấn (vàng kim)
  - `--mau-nen`: màu nền trang
  - `--mau-chu`: màu chữ chính
  - `--mau-do`: màu giá tiền
- Chỉ cần đổi giá trị màu ở đó, toàn trang sẽ đổi theo.

## 4. Form tư vấn & các nút bấm

- Form "Nhận Tư Vấn Miễn Phí" hiện chỉ là **bản demo**: gửi hợp lệ sẽ hiện thông báo cảm ơn, **không gửi đi thật**.
- Muốn nhận form thật thì nối form tới dịch vụ nhận form (ví dụ Formspree, Google Forms) hoặc backend riêng.
- Các nút "Tư vấn miễn phí" điền sẵn form "Nhận Tư Vấn Miễn Phí" (ghi chú đã điền sẵn) rồi cuộn tới form; nút "Xem chi tiết" mở hộp thoại chi tiết tin đăng đó kèm nút "Đăng ký tư vấn tin này" (bấm sẽ điền sẵn form với đúng tin đăng); nút "Tìm hiểu thêm" ở thẻ dịch vụ mở hộp thoại chi tiết dịch vụ kèm nút đăng ký tư vấn. Nội dung hộp thoại sửa trong file `assets/js/main.js` (hàm `openModal`, `prefillConsultForm`).
- Link "Chính sách bảo mật" / "Điều khoản dịch vụ" ở cuối trang mở hộp thoại với nội dung demo ngắn — thay bằng nội dung thật trong `assets/js/main.js` (biến `policyTexts`).
- Icon mạng xã hội (Facebook, TikTok, YouTube) ở footer chưa gắn link thật — bấm sẽ mở hộp thoại nhắc thay link; để gắn link thật, thay nút đó bằng thẻ `<a href="https://...">` trong `index.html`.

## 5. Nguồn ảnh

Tất cả ảnh đều là ảnh thật, miễn phí từ Unsplash (giấy phép Unsplash License — dùng tự do, không cần ghi nguồn):

- `hero.jpg` — https://images.unsplash.com/photo-1560518883-ce09059eeffa (mô hình nhà & chìa khóa)
- `dich-vu-1.jpg` — https://images.unsplash.com/photo-1600596542815-ffad4c1539a9 (biệt thự sang trọng)
- `dich-vu-2.jpg` — https://images.unsplash.com/photo-1600585154340-be6161a56a0c (nhà hiện đại)
- `dich-vu-3.jpg` — https://images.unsplash.com/photo-1600607687939-ce8a6c25118c (nội thất)
- `dich-vu-4.jpg` — https://images.unsplash.com/photo-1580587771525-78b9dba3b914 (nhà phố)
- `dich-vu-5.jpg` — https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde (nhà ngoại ô)
- `dich-vu-6.jpg` — https://images.unsplash.com/photo-1560185007-cde436f6a4d0 (nội thất phòng khách)
- `can-ho-1.jpg` — https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea (nội thất căn hộ)
- `can-ho-2.jpg` — https://images.unsplash.com/photo-1600210492486-724fe5c67fb0 (nội thất)
- `can-ho-3.jpg` — https://images.unsplash.com/photo-1600573472592-401b489a3cdc (nhà vườn)
- `can-ho-4.jpg` — https://images.unsplash.com/photo-1512917774080-9991f1c4c750 (biệt thự hồ bơi)
- `can-ho-5.jpg` — https://images.unsplash.com/photo-1600607687920-4e2a09cf159d (nội thất bếp)
- `can-ho-6.jpg` — https://images.unsplash.com/photo-1600585154526-990dced4db0d (nhà hiện đại)
- `ve-chung-toi.jpg` — https://images.unsplash.com/photo-1560185127-6ed189bf02f4 (phòng khách)
- `doi-ngu.jpg` — https://images.unsplash.com/photo-1600880292203-757bb62b4baf (đội ngũ bắt tay)

## 6. Cấu trúc thư mục

```
ladingpage-bat-dong-san/
├── index.html              (nội dung trang)
├── assets/
│   ├── css/style.css       (toàn bộ giao diện, màu ở :root đầu file)
│   ├── js/main.js          (menu, bộ đếm, lọc/tìm kiếm, FAQ, form, modal)
│   └── images/             (ảnh thật + favicon.svg)
├── demoweb/                (ảnh chụp màn hình demo)
└── HUONG-DAN.md            (file này)
```
