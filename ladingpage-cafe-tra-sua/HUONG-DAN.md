# HƯỚNG DẪN — An Nhiên Coffee & Tea

Mẫu landing page tĩnh cho quán cà phê & trà sữa (không backend, không cần build).
Mở file `index.html` bằng trình duyệt là xem được ngay.

## Cấu trúc thư mục

```
ladingpage-cafe-tra-sua/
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
| `dich-vu-1.jpg` | Thẻ Cà phê |
| `dich-vu-2.jpg` | Thẻ Trà sữa |
| `dich-vu-3.jpg` | Thẻ Trà trái cây |
| `dich-vu-4.jpg` | Thẻ Bánh ngọt |
| `dich-vu-5.jpg` | Thẻ Combo làm việc |
| `dich-vu-6.jpg` | Thẻ Đặt tiệc & sự kiện |
| `ve-chung-toi.jpg` | Mục "Vì sao chọn An Nhiên" |
| `gallery-1.jpg` | Bộ sưu tập ảnh cuối trang |
| `gallery-2.jpg` | Bộ sưu tập ảnh cuối trang |
| `gallery-3.jpg` | Bộ sưu tập ảnh cuối trang |
| `gallery-4.jpg` | Bộ sưu tập ảnh cuối trang |

Nguồn ảnh hiện tại (Unsplash, miễn phí dùng cho mục đích thương mại):
- hero.jpg — https://images.unsplash.com/photo-1554118811-1e0d58224f24
- dich-vu-1.jpg — https://images.unsplash.com/photo-1509042239860-f550ce710b93
- dich-vu-2.jpg — https://images.unsplash.com/photo-1558857563-b371033873b8
- dich-vu-3.jpg — https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9
- dich-vu-4.jpg — https://images.unsplash.com/photo-1509440159596-0249088772ff
- dich-vu-5.jpg — https://images.unsplash.com/photo-1521017432531-fbd92d768814
- dich-vu-6.jpg — https://images.unsplash.com/photo-1519671482749-fd09be7ccebf
- ve-chung-toi.jpg — https://images.unsplash.com/photo-1559925393-8be0ec4767c8
- gallery-1.jpg — https://images.unsplash.com/photo-1445116572660-236099ec97a0
- gallery-2.jpg — https://images.unsplash.com/photo-1495474472287-4d71bcdd2085
- gallery-3.jpg — https://images.unsplash.com/photo-1541167760496-1628856ab772
- gallery-4.jpg — https://images.unsplash.com/photo-1453614512568-c4024d13c247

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
--mau-chinh: #6B4226;   /* nâu cà phê — màu chủ đạo */
--mau-phu: #D9A441;     /* vàng mật ong — điểm nhấn */
```

Đổi các dòng này là đổi màu toàn trang, không cần sửa chỗ khác.

## Lưu ý

- Form đặt bàn là **bản demo**: bấm gửi chỉ hiện thông báo thành công, không gửi dữ liệu đi đâu. Muốn nhận đặt bàn thật, cần nối backend/Zalo OA.
- Font chữ tải từ Google Fonts, cần có mạng mới hiển thị đúng font;
  mất mạng trang vẫn hiện bằng font hệ thống.
