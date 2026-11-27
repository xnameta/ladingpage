# HƯỚNG DẪN SỬ DỤNG — NHA KHOA NỤ CƯỜI

Mẫu landing page tĩnh cho phòng khám nha khoa (chỉ HTML + CSS + JS thuần, không backend, không cần build). Mở file `index.html` bằng trình duyệt là xem được ngay.

## Đổi ảnh

Ảnh nằm trong thư mục `assets/images/`. Muốn đổi ảnh nào, chỉ cần **thay file mới vào đúng tên file cũ** (giữ nguyên tên, nên dùng ảnh JPG ngang, rộng khoảng 1200px):

| File | Vị trí trên trang |
|---|---|
| `hero.jpg` | Ảnh lớn ở đầu trang |
| `dich-vu-1.jpg` | Khám tổng quát & lấy cao răng |
| `dich-vu-2.jpg` | Tẩy trắng răng |
| `dich-vu-3.jpg` | Niềng răng |
| `dich-vu-4.jpg` | Cấy ghép Implant |
| `dich-vu-5.jpg` | Trám răng thẩm mỹ |
| `dich-vu-6.jpg` | Nhổ răng khôn |
| `bac-si.jpg` | Đội ngũ bác sĩ |
| `phong-kham.jpg` | Không gian phòng khám |

## Đổi chữ / nội dung

Mở file `index.html` bằng trình soạn thảo (Notepad, VS Code...), tìm đoạn chữ cần đổi và sửa trực tiếp: tên phòng khám, địa chỉ, số điện thoại `0399xxxxxx`, giá trong bảng giá, câu hỏi FAQ... Lưu file rồi tải lại trang.
- Số điện thoại trong mẫu đang để dạng che `0399xxxxxx` — thay bằng số thật của bạn trước khi dùng.
- **Che thông tin liên hệ (mẫu demo):** địa chỉ chỉ giữ 2–3 từ đầu, phần còn lại thay bằng `xxxxxx` (vd `256 Lê Lợi xxxxxx`); email giữ 2–3 ký tự đầu trước `@`, phần còn lại thay bằng `xxxxxx` (vd `hel@xxxxxx`, kể cả trong link `mailto:`); số điện thoại để dạng `0399xxxxxx`. Khi dùng thật, thay cả 3 bằng thông tin thật của phòng khám ở mọi chỗ xuất hiện (header, mục liên hệ, footer, form đặt lịch).

Lưu ý: số điện thoại xuất hiện ở nhiều chỗ (header, form đặt lịch, footer) — nhớ đổi hết. Giá trong bảng giá và trong thẻ dịch vụ là 2 chỗ riêng, đổi cả 2 cho khớp nhau.

## Đổi màu

Mở file `assets/css/style.css`, sửa các biến màu ở đầu file trong khối `:root` (mỗi biến đều có ghi chú tiếng Việt bên cạnh):

- `--color-primary` — màu chính (xanh ngọc)
- `--color-secondary` — màu phụ (xanh mint)
- `--color-accent` — màu nhấn (vàng, dùng cho sao đánh giá, ưu đãi)
- `--bg-primary` / `--bg-secondary` — màu nền trang / nền trắng
- `--text-primary` / `--text-secondary` — màu chữ chính / chữ phụ

Đổi giá trị màu ở đó là toàn trang đổi theo, không cần sửa từng chỗ.

## Lưu ý

- Form đặt lịch chỉ là **bản demo**: bấm "Gửi đặt lịch" sẽ hiện thông báo thành công mẫu, không gửi dữ liệu đi đâu. Muốn nhận lịch thật cần nối thêm backend / Google Form / Zalo OA.
- Giá trong bảng giá chỉ mang tính minh họa, cần cập nhật theo giá thật của phòng khám.

## Nguồn ảnh (Unsplash — ảnh miễn phí)

- `hero.jpg` — https://images.unsplash.com/photo-1588776814546-1ffcf47267a5
- `dich-vu-1.jpg` — https://images.unsplash.com/photo-1598256989800-fe5f95da9787
- `dich-vu-2.jpg` — https://images.unsplash.com/photo-1606811841689-23dfddce3e95
- `dich-vu-3.jpg` — https://images.unsplash.com/photo-1629909613654-28e377c37b09
- `dich-vu-4.jpg` — https://images.unsplash.com/photo-1629909615184-74f495363b67
- `dich-vu-5.jpg` — https://images.unsplash.com/photo-1588776813677-77aaf5595b83
- `dich-vu-6.jpg` — https://images.unsplash.com/photo-1606265752439-1f18756aa5fc
- `bac-si.jpg` — https://images.unsplash.com/photo-1559839734-2b71ea197ec2
- `phong-kham.jpg` — https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d
