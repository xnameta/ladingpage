# Hướng dẫn sử dụng mẫu Mầm Non Cầu Vồng

Mẫu landing page Trường mầm non — HTML + CSS + JavaScript thuần, không cần backend.
Mở file `index.html` bằng trình duyệt là xem được ngay.

Phong cách thiết kế: **"Playful & Rounded"** — ảnh thật của các bé trong khung tròn
lớn, tiêu đề kiểu chữ viết tay vui nhộn, mọi thẻ bo tròn lớn (~50px), màu vàng chanh –
cam nhạt – xanh lá tươi xen kẽ nền pastel. Thứ tự mục: thời khóa biểu → cơ sở vật chất
→ thực đơn → tuyển sinh → hỏi đáp.

## 1. Đổi ảnh (dễ nhất)

Tất cả ảnh nằm trong thư mục `assets/images/`. Muốn đổi ảnh nào, chỉ cần
**chép ảnh mới đè lên file cũ, giữ nguyên tên file** — không cần sửa code.

| File | Dùng ở đâu | Gợi ý |
|---|---|---|
| `hero.jpg` | Ảnh tròn lớn ở đầu trang | Ảnh chân dung bé, tối thiểu 900×900 px |
| `dich-vu-1.jpg` | Thẻ "Chơi sáng tạo & xếp hình" | Ảnh ngang, tối thiểu 900×600 px |
| `dich-vu-2.jpg` | Thẻ "Kể chuyện & đọc sách" | Ảnh ngang, tối thiểu 900×600 px |
| `dich-vu-3.jpg` | Thẻ "Vận động ngoài trời" | Ảnh ngang, tối thiểu 900×600 px |
| `dich-vu-4.jpg` | Thẻ "Làm quen chữ & số" | Ảnh ngang, tối thiểu 900×600 px |
| `dich-vu-5.jpg` | Thẻ "Âm nhạc & múa" | Ảnh ngang, tối thiểu 900×600 px |
| `dich-vu-6.jpg` | Thẻ "Mỹ thuật & thủ công" | Ảnh ngang, tối thiểu 900×600 px |
| `khong-gian.jpg` | Ảnh tròn nhỏ ở đầu trang | Ảnh nhóm bé, tối thiểu 600×600 px |
| `gallery-1.jpg` | Mục "Cơ sở vật chất" — Lớp học | Ảnh vuông hoặc ngang đều được (tự cắt tròn) |
| `gallery-2.jpg` | Mục "Cơ sở vật chất" — Góc học tập | Như trên |
| `gallery-3.jpg` | Mục "Cơ sở vật chất" — Góc truyền cảm hứng | Như trên |
| `gallery-4.jpg` | Mục "Cơ sở vật chất" — Bé khỏe mỗi ngày | Như trên |
| `favicon.svg` | Icon nhỏ trên tab trình duyệt | Giữ nguyên hoặc thay bằng logo của bạn |

Lưu ý:

- Dùng ảnh JPG, dung lượng mỗi ảnh nên dưới 300 KB để trang tải nhanh.
- Ảnh dọc hay ngang đều hiển thị đẹp vì khung ảnh tự cắt vừa (`object-fit: cover`).
- Muốn đổi tên file ảnh thì phải sửa cả đường dẫn `src="assets/images/..."` trong `index.html`.

## 2. Đổi chữ và nội dung

Mở `index.html` bằng trình soạn thảo văn bản (Notepad, VS Code...) và sửa trực tiếp:

- Tên trường, số điện thoại, địa chỉ: tìm `Mầm Non Cầu Vồng`, `0399xxxxxx`, `123 Nguyễn Huệ xxxxxx`.
- Số điện thoại trong mẫu đang để dạng che `0399xxxxxx` — thay bằng số thật của bạn trước khi dùng.
- **Che thông tin liên hệ (mẫu demo):** địa chỉ chỉ giữ 2–3 từ đầu, phần còn lại thay bằng `xxxxxx` (ví dụ `123 Nguyễn Huệ xxxxxx`); email chỉ giữ 2–3 ký tự đầu trước `@`, phần còn lại thay bằng `xxxxxx` (ví dụ `hel@xxxxxx`); số điện thoại để dạng `0399xxxxxx`. Khi dùng thật, thay cả ba bằng thông tin thật của bạn (cả chữ hiển thị lẫn `href="tel:..."` / `href="mailto:..."`).
- Tên chương trình, học phí, thực đơn: tìm trong phần `Chương trình`, `Thực đơn`, `Bảng học phí`.
- Câu hỏi thường gặp: tìm trong phần `FAQ`.
- **Lưu ý:** giá và thực đơn trong mẫu chỉ là giá minh họa cho bản demo.

## 3. Đổi màu sắc

Mở `assets/css/style.css`, sửa các biến màu ở đầu file, trong khối `:root` (đã ghi chú tiếng Việt từng biến):

- `--vang-chanh: #FFD93D` — màu chủ đạo (vàng chanh)
- `--cam-nhat: #FFB26B` — màu nhấn (cam nhạt)
- `--xanh-la: #7BC950` — màu phụ (xanh lá tươi)
- `--xanh-la-dam: #3E8E4D` — màu chữ nhấn
- `--nen-trang: #FFFDF5` — màu nền trang
- `--chu-chinh: #4A3F35` — màu chữ chính
- `--bo-tron-lon: 50px` — độ bo tròn lớn đặc trưng của mẫu

Đổi mã màu ở đây là đổi toàn bộ trang, không cần sửa từng chỗ.

## 4. Tính năng có sẵn

- Menu mobile, bộ đếm số liệu chạy khi cuộn tới, nút quay lại đầu trang.
- Bảng học phí lọc theo nhóm + tìm kiếm; nút "Đăng ký" điền sẵn lớp vào phiếu tuyển sinh.
- Nút "Xem chi tiết" mở modal mô tả chương trình; ảnh cơ sở vật chất bấm vào xem lớn.
- Form đăng ký tham quan có kiểm tra họ tên / số điện thoại / tên bé / tuổi (bản demo, chưa gửi đi thật).
- FAQ mở/đóng, icon mạng xã hội và nút chính sách mở modal/toast — không có nút chết.

## Nguồn ảnh

Ảnh thật từ Unsplash (miễn phí, dùng được cho mục đích demo):

- `hero.jpg` — https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9
- `dich-vu-1.jpg` — https://images.unsplash.com/photo-1587654780291-39c9404d746b
- `dich-vu-2.jpg` — https://images.unsplash.com/photo-1516627145497-ae6968895b74
- `dich-vu-3.jpg` — https://images.unsplash.com/photo-1502086223501-7ea6ecd79368
- `dich-vu-4.jpg` — https://images.unsplash.com/photo-1577896851231-70ef18881754
- `dich-vu-5.jpg` — https://images.unsplash.com/photo-1509062522246-3755977927d7
- `dich-vu-6.jpg` — https://images.unsplash.com/photo-1522661067900-ab829854a57f
- `khong-gian.jpg` — https://images.unsplash.com/photo-1497486751825-1233686d5d80
- `gallery-1.jpg` — https://images.unsplash.com/photo-1580582932707-520aed937b7b
- `gallery-2.jpg` — https://images.unsplash.com/photo-1503676260728-1c00da094a0b
- `gallery-3.jpg` — https://images.unsplash.com/photo-1546410531-bb4caa6b424d
- `gallery-4.jpg` — https://images.unsplash.com/photo-1471286174890-9c112ffca5b4
