# HƯỚNG DẪN — ViVu Travel

Mẫu landing page tĩnh cho công ty du lịch (không backend, không cần build).
Mở file `index.html` bằng trình duyệt là xem được ngay.

## Cấu trúc thư mục

```
ladingpage-du-lich/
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
| `dich-vu-1.jpg` | Thẻ Tour Đà Lạt |
| `dich-vu-2.jpg` | Thẻ Tour Phú Quốc |
| `dich-vu-3.jpg` | Thẻ Tour Hạ Long |
| `dich-vu-4.jpg` | Thẻ Tour Hội An – Đà Nẵng |
| `dich-vu-5.jpg` | Thẻ Tour Tây Bắc |
| `dich-vu-6.jpg` | Thẻ Tour riêng & Team building |
| `ve-chung-toi.jpg` | Mục "Vì sao chọn ViVu" |
| `gallery-1.jpg` | Bộ sưu tập ảnh cuối trang |
| `gallery-2.jpg` | Bộ sưu tập ảnh cuối trang |
| `gallery-3.jpg` | Bộ sưu tập ảnh cuối trang |
| `gallery-4.jpg` | Bộ sưu tập ảnh cuối trang |

Nguồn ảnh hiện tại (Unsplash, miễn phí dùng cho mục đích thương mại):
- hero.jpg — https://images.unsplash.com/photo-1469854523086-cc02fe5d8800
- dich-vu-1.jpg — https://images.unsplash.com/photo-1503220317375-aaad61436b1b
- dich-vu-2.jpg — https://images.unsplash.com/photo-1507525428034-b723cf961d3e
- dich-vu-3.jpg — https://images.unsplash.com/photo-1520250497591-112f2f40a3f4
- dich-vu-4.jpg — https://images.unsplash.com/photo-1528127269322-539801943592
- dich-vu-5.jpg — https://images.unsplash.com/photo-1506905925346-21bda4d32df4
- dich-vu-6.jpg — https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1
- ve-chung-toi.jpg — https://images.unsplash.com/photo-1488646953014-85cb44e25828
- gallery-1.jpg — https://images.unsplash.com/photo-1501785888041-af3ef285b470
- gallery-2.jpg — https://images.unsplash.com/photo-1544551763-46a013bb70d5
- gallery-3.jpg — https://images.unsplash.com/photo-1530789253388-582c481c54b0
- gallery-4.jpg — https://images.unsplash.com/photo-1559592413-7cec4d0cae2b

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
--mau-chinh: #0077B6;   /* xanh biển — màu chủ đạo */
--mau-phu: #FFB703;     /* vàng nắng — điểm nhấn */
```

Đổi các dòng này là đổi màu toàn trang, không cần sửa chỗ khác.

## Lưu ý

- Form đặt tour là **bản demo**: bấm gửi chỉ hiện thông báo thành công, không gửi dữ liệu đi đâu. Muốn nhận đặt tour thật, cần nối backend/Zalo OA.
- Font chữ tải từ Google Fonts, cần có mạng mới hiển thị đúng font;
  mất mạng trang vẫn hiện bằng font hệ thống.
