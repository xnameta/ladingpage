# HƯỚNG DẪN — Nhà Hàng Hương Việt

Mẫu landing page tĩnh cho nhà hàng (không backend, không cần build).
Mở file `index.html` bằng trình duyệt là xem được ngay.

## Cấu trúc thư mục

```
ladingpage-nha-hang/
├── index.html              — toàn bộ nội dung trang
├── assets/css/style.css    — giao diện (màu, font, bố cục)
├── assets/js/main.js       — menu mobile, FAQ, lọc món, form đặt bàn, bộ đếm
├── assets/images/          — ảnh thật của trang
└── demoweb/                — ảnh chụp màn hình demo
```

## Đổi ảnh (dễ nhất)

Ảnh nằm trong `assets/images/`. Muốn đổi ảnh nào, chỉ cần **thay file mới
cùng tên** (giữ nguyên tên file, nên dùng ảnh JPG, tỉ lệ ngang):

| File | Dùng ở đâu |
|---|---|
| `hero.jpg` | Ảnh lớn trang đầu |
| `dich-vu-1.jpg` … `dich-vu-6.jpg` | 6 thẻ nhóm món (khai vị, món chính, lẩu, nướng, tráng miệng, đặt tiệc) |
| `ve-chung-toi.jpg` | Mục "Vì sao chọn Hương Việt" |
| `gallery-1.jpg` … `gallery-4.jpg` | Bộ sưu tập ảnh cuối trang |
| `favicon.svg` | Icon nhỏ trên tab trình duyệt |

Nguồn ảnh hiện tại (Unsplash, miễn phí dùng cho mục đích thương mại):
- hero.jpg — https://images.unsplash.com/photo-1517248135467-4c7edcad34c4 (không gian nhà hàng)
- dich-vu-1.jpg — https://images.unsplash.com/photo-1541014741259-de529411b96a (khai vị)
- dich-vu-2.jpg — https://images.unsplash.com/photo-1504674900247-0877df9cc836 (món chính)
- dich-vu-3.jpg — https://images.unsplash.com/photo-1547592180-85f173990554 (lẩu)
- dich-vu-4.jpg — https://images.unsplash.com/photo-1555939594-58d7cb561ad1 (nướng)
- dich-vu-5.jpg — https://images.unsplash.com/photo-1551024506-0bccd828d307 (tráng miệng)
- dich-vu-6.jpg — https://images.unsplash.com/photo-1519671482749-fd09be7ccebf (tiệc/sự kiện)
- ve-chung-toi.jpg — https://images.unsplash.com/photo-1414235077428-338989a2e8c0 (fine dining)
- gallery-1.jpg — https://images.unsplash.com/photo-1552566626-52f8b828add9
- gallery-2.jpg — https://images.unsplash.com/photo-1544025162-d76694265947
- gallery-3.jpg — https://images.unsplash.com/photo-1565299624946-b28f40a0ae38
- gallery-4.jpg — https://images.unsplash.com/photo-1466978913421-dad2ebd01d17

## Đổi chữ / giá / thông tin liên hệ

Mở `index.html` bằng trình soạn thảo, tìm và sửa trực tiếp:
tên nhà hàng, địa chỉ, số điện thoại `0399xxxxxx`, tên món, giá tiền,
câu hỏi FAQ. Lưu file rồi tải lại trình duyệt là thấy ngay.

- Số điện thoại trong mẫu đang để dạng che `0399xxxxxx` — thay bằng số thật của bạn trước khi dùng.

## Che thông tin liên hệ (mẫu demo)

Thông tin liên hệ trong mẫu đang được **che một phần** để không lộ thông tin
thật khi chia sẻ mẫu công khai — trước khi dùng thật, hãy thay bằng thông tin
thật của bạn theo đúng cách che dưới đây:

- **Địa chỉ:** giữ 2–3 từ đầu, phần còn lại thay bằng `xxxxxx`.
  Ví dụ: `123 Nguyễn Huệ, Q.1, TP.HCM` → `123 Nguyễn Huệ xxxxxx`.
  (Áp dụng ở mục liên hệ trong form đặt bàn và ở footer.)
- **Email:** giữ 2–3 ký tự đầu trước `@`, phần còn lại thay bằng `xxxxxx`.
  Ví dụ: `lienhe@huongviet.vn` → `lie@xxxxxx` (cả chữ hiển thị lẫn `href="mailto:..."`).
- **Điện thoại:** che thành `0399xxxxxx` ở mọi nơi (chữ hiển thị và `href="tel:..."`).

Khi thay bằng thông tin thật, nhớ sửa **cả hai chỗ** ở mỗi mục: chữ hiển thị
và đường link `tel:` / `mailto:` tương ứng.

## Đổi màu

Mở `assets/css/style.css`, sửa các biến ở đầu file trong `:root`:

```css
--mau-chinh: #8B1E1E;   /* đỏ rượu — màu chủ đạo */
--mau-phu: #C89B3C;     /* vàng đồng — điểm nhấn */
--mau-nen: #FFF8F0;     /* nền trang — kem ấm */
--mau-chu: #2B2118;     /* chữ chính */
```

Đổi 4 dòng này là đổi màu toàn trang, không cần sửa chỗ khác.

## Lưu ý

- Form đặt bàn là **bản demo**: bấm gửi chỉ hiện thông báo thành công,
  không gửi dữ liệu đi đâu. Muốn nhận đặt bàn thật, cần nối backend/Zalo OA.
- Font chữ tải từ Google Fonts, cần có mạng mới hiển thị đúng font;
  mất mạng trang vẫn hiện bằng font hệ thống.
