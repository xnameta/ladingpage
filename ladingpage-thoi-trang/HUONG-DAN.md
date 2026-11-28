# HƯỚNG DẪN — Mira Fashion

Mẫu landing page tĩnh cho shop thời trang nữ (không backend, không cần build).
Mở file `index.html` bằng trình duyệt là xem được ngay.

## Cấu trúc thư mục

```
ladingpage-thoi-trang/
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
| `dich-vu-1.jpg` | Thẻ Áo & Sơ mi |
| `dich-vu-2.jpg` | Thẻ Váy & Đầm |
| `dich-vu-3.jpg` | Thẻ Quần & Chân váy |
| `dich-vu-4.jpg` | Thẻ Phụ kiện |
| `dich-vu-5.jpg` | Thẻ Đồ đôi & Gia đình |
| `dich-vu-6.jpg` | Thẻ Đặt may theo yêu cầu |
| `ve-chung-toi.jpg` | Mục "Vì sao chọn Mira" |
| `gallery-1.jpg` | Bộ sưu tập ảnh cuối trang |
| `gallery-2.jpg` | Bộ sưu tập ảnh cuối trang |
| `gallery-3.jpg` | Bộ sưu tập ảnh cuối trang |
| `gallery-4.jpg` | Bộ sưu tập ảnh cuối trang |

Nguồn ảnh hiện tại (Unsplash, miễn phí dùng cho mục đích thương mại):
- hero.jpg — https://images.unsplash.com/photo-1445205170230-053b83016050
- dich-vu-1.jpg — https://images.unsplash.com/photo-1523381210434-271e8be1f52b
- dich-vu-2.jpg — https://images.unsplash.com/photo-1595777457583-95e059d581b8
- dich-vu-3.jpg — https://images.unsplash.com/photo-1594633312681-425c7b97ccd1
- dich-vu-4.jpg — https://images.unsplash.com/photo-1543163521-1bf539c55dd2
- dich-vu-5.jpg — https://images.unsplash.com/photo-1483985988355-763728e1935b
- dich-vu-6.jpg — https://images.unsplash.com/photo-1558769132-cb1aea458c5e
- ve-chung-toi.jpg — https://images.unsplash.com/photo-1441986300917-64674bd600d8
- gallery-1.jpg — https://images.unsplash.com/photo-1490481651871-ab68de25d43d
- gallery-2.jpg — https://images.unsplash.com/photo-1529139574466-a303027c1d8b
- gallery-3.jpg — https://images.unsplash.com/photo-1509631179647-0177331693ae
- gallery-4.jpg — https://images.unsplash.com/photo-1434389677669-e08b4cac3105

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
--mau-chinh: #2B2B2B;   /* đen — màu chủ đạo */
--mau-phu: #C89B3C;     /* vàng đồng — điểm nhấn */
```

Đổi các dòng này là đổi màu toàn trang, không cần sửa chỗ khác.

## Lưu ý

- Form đặt lịch là **bản demo**: bấm gửi chỉ hiện thông báo thành công, không gửi dữ liệu đi đâu. Muốn nhận đặt lịch thật, cần nối backend/Zalo OA.
- Font chữ tải từ Google Fonts, cần có mạng mới hiển thị đúng font;
  mất mạng trang vẫn hiện bằng font hệ thống.
