# HƯỚNG DẪN — PetCare — Chăm Sóc Thú Cưng

Mẫu landing page tĩnh cho dịch vụ chăm sóc thú cưng (không backend, không cần build).
Mở file `index.html` bằng trình duyệt là xem được ngay.

## Cấu trúc thư mục

```
ladingpage-thu-cung/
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
| `dich-vu-1.jpg` | Thẻ Tắm & Spa |
| `dich-vu-2.jpg` | Thẻ Cắt tỉa lông |
| `dich-vu-3.jpg` | Thẻ Khách sạn thú cưng |
| `dich-vu-4.jpg` | Thẻ Khám & Tiêm phòng |
| `dich-vu-5.jpg` | Thẻ Thức ăn & Phụ kiện |
| `dich-vu-6.jpg` | Thẻ Huấn luyện cơ bản |
| `ve-chung-toi.jpg` | Mục "Vì sao chọn PetCare" |
| `gallery-1.jpg` | Bộ sưu tập ảnh cuối trang |
| `gallery-2.jpg` | Bộ sưu tập ảnh cuối trang |
| `gallery-3.jpg` | Bộ sưu tập ảnh cuối trang |
| `gallery-4.jpg` | Bộ sưu tập ảnh cuối trang |

Nguồn ảnh hiện tại (Unsplash, miễn phí dùng cho mục đích thương mại):
- hero.jpg — https://images.unsplash.com/photo-1548199973-03cce0bbc87b
- dich-vu-1.jpg — https://images.unsplash.com/photo-1517849845537-4d257902454a
- dich-vu-2.jpg — https://images.unsplash.com/photo-1558788353-f76d92427f16
- dich-vu-3.jpg — https://images.unsplash.com/photo-1548767797-d8c844163c4c
- dich-vu-4.jpg — https://images.unsplash.com/photo-1583337130417-3346a1be7dee
- dich-vu-5.jpg — https://images.unsplash.com/photo-1587300003388-59208cc962cb
- dich-vu-6.jpg — https://images.unsplash.com/photo-1552053831-71594a27632d
- ve-chung-toi.jpg — https://images.unsplash.com/photo-1601758228041-f3b2795255f1
- gallery-1.jpg — https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba
- gallery-2.jpg — https://images.unsplash.com/photo-1592194996308-7b43878e84a6
- gallery-3.jpg — https://images.unsplash.com/photo-1573865526739-10659fec78a5
- gallery-4.jpg — https://images.unsplash.com/photo-1425082661705-1834bfd09dca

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
--mau-chinh: #D96C47;   /* cam đất — màu chủ đạo */
--mau-phu: #F2B705;     /* vàng nắng — điểm nhấn */
```

Đổi các dòng này là đổi màu toàn trang, không cần sửa chỗ khác.

## Lưu ý

- Form đặt lịch là **bản demo**: bấm gửi chỉ hiện thông báo thành công, không gửi dữ liệu đi đâu. Muốn nhận đặt lịch thật, cần nối backend/Zalo OA.
- Font chữ tải từ Google Fonts, cần có mạng mới hiển thị đúng font;
  mất mạng trang vẫn hiện bằng font hệ thống.
