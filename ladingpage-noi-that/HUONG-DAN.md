# HƯỚNG DẪN — An Gia Interior

Mẫu landing page tĩnh cho công ty thiết kế & thi công nội thất (không backend, không cần build).
Mở file `index.html` bằng trình duyệt là xem được ngay.

## Cấu trúc thư mục

```
ladingpage-noi-that/
├── index.html              — toàn bộ nội dung trang
├── assets/css/style.css    — giao diện (màu, font, bố cục)
├── assets/js/main.js       — menu mobile, FAQ, lọc, form đặt lịch, bộ đếm
├── assets/images/          — ảnh thật của trang
└── demoweb/                — ảnh chụp màn hình demo
```

## Đổi ảnh (dễ nhất)

Ảnh nằm trong `assets/images/`. Muốn đổi ảnh nào, chỉ cần **thay file mới
cùng tên** (giữ nguyên tên file, nên dùng ảnh JPG, tỉ lệ ngang):

| File | Dùng ở đâu |
|---|---|
| `hero.jpg` | Ảnh lớn trang đầu |
| `dich-vu-1.jpg` | Thẻ Phòng khách |
| `dich-vu-2.jpg` | Thẻ Phòng ngủ |
| `dich-vu-3.jpg` | Thẻ Phòng bếp |
| `dich-vu-4.jpg` | Thẻ Văn phòng |
| `dich-vu-5.jpg` | Thẻ Chung cư trọn gói |
| `dich-vu-6.jpg` | Thẻ Thiết kế 3D & Thi công |
| `ve-chung-toi.jpg` | Mục "Vì sao chọn An Gia" |
| `gallery-1.jpg` | Bộ sưu tập ảnh cuối trang |
| `gallery-2.jpg` | Bộ sưu tập ảnh cuối trang |
| `gallery-3.jpg` | Bộ sưu tập ảnh cuối trang |
| `gallery-4.jpg` | Bộ sưu tập ảnh cuối trang |

Nguồn ảnh hiện tại (Unsplash, miễn phí dùng cho mục đích thương mại):
- hero.jpg — https://images.unsplash.com/photo-1616486338812-3dadae4b4ace
- dich-vu-1.jpg — https://images.unsplash.com/photo-1586023492125-27b2c045efd7
- dich-vu-2.jpg — https://images.unsplash.com/photo-1616594039964-ae9021a400a0
- dich-vu-3.jpg — https://images.unsplash.com/photo-1556911220-bff31c812dba
- dich-vu-4.jpg — https://images.unsplash.com/photo-1524758631624-e2822e304c36
- dich-vu-5.jpg — https://images.unsplash.com/photo-1600585154340-be6161a56a0c
- dich-vu-6.jpg — https://images.unsplash.com/photo-1618221195710-dd6b41faaea6
- ve-chung-toi.jpg — https://images.unsplash.com/photo-1615873968403-89e068629265
- gallery-1.jpg — https://images.unsplash.com/photo-1600210492486-724fe5c67fb0
- gallery-2.jpg — https://images.unsplash.com/photo-1617806118233-18e1de247200
- gallery-3.jpg — https://images.unsplash.com/photo-1600607687939-ce8a6c25118c
- gallery-4.jpg — https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea

## Đổi chữ / giá / thông tin liên hệ

Mở `index.html` bằng trình soạn thảo, tìm và sửa trực tiếp:
tên thương hiệu, địa chỉ, số điện thoại `0399xxxxxx`, tên món/dịch vụ, giá tiền,
câu hỏi FAQ. Lưu file rồi tải lại trình duyệt là thấy ngay.

- Số điện thoại trong mẫu đang để dạng che `0399xxxxxx` — thay bằng số thật của bạn trước khi dùng.

## Che thông tin liên hệ (mẫu demo)

Thông tin liên hệ trong mẫu đang được **che một phần** để không lộ thông tin
thật khi chia sẻ mẫu công khai — trước khi dùng thật, hãy thay bằng thông tin
thật của bạn theo đúng cách che dưới đây:

- **Địa chỉ:** giữ 2–3 từ đầu, phần còn lại thay bằng `xxxxxx`.
  Ví dụ: `123 Nguyễn Huệ, Q.1, TP.HCM` → `123 Nguyễn Huệ xxxxxx`.
  (Áp dụng ở mục liên hệ trong form đặt lịch và ở footer.)
- **Email:** giữ 2–3 ký tự đầu trước `@`, phần còn lại thay bằng `xxxxxx`.
  Ví dụ: `lienhe@an-nhien.vn` → `lie@xxxxxx` (cả chữ hiển thị lẫn `href="mailto:..."`).
- **Điện thoại:** che thành `0399xxxxxx` ở mọi nơi (chữ hiển thị và `href="tel:..."`).

Khi thay bằng thông tin thật, nhớ sửa **cả hai chỗ** ở mỗi mục: chữ hiển thị
và đường link `tel:` / `mailto:` tương ứng.

## Đổi màu

Mở `assets/css/style.css`, sửa các biến ở đầu file trong `:root`:

```css
--mau-chinh: #5D4037;   /* nâu gỗ — màu chủ đạo */
--mau-phu: #A67C52;     /* nâu nhạt — điểm nhấn */
```

Đổi các dòng này là đổi màu toàn trang, không cần sửa chỗ khác.

## Lưu ý

- Form đặt lịch là **bản demo**: bấm gửi chỉ hiện thông báo thành công, không gửi dữ liệu đi đâu. Muốn nhận đặt lịch thật, cần nối backend/Zalo OA.
- Font chữ tải từ Google Fonts, cần có mạng mới hiển thị đúng font;
  mất mạng trang vẫn hiện bằng font hệ thống.
