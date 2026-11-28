# Hướng dẫn sử dụng mẫu Phòng Khám Đa Khoa An Tâm

Mẫu landing page Phòng khám đa khoa — HTML + CSS + JavaScript thuần, không cần backend.
Mở file `index.html` bằng trình duyệt là xem được ngay.

Phong cách thiết kế: **"Minimalist Trust"** — xanh y tế, trắng tinh, xám nhạt.
Bố cục thoáng, nhiều khoảng trắng, icon nét mảnh, tạo cảm giác sạch sẽ và đáng tin cậy.
Hero 3 cột: logo + slogan | ảnh bác sĩ | số điện thoại lớn.
Thứ tự mục: chuyên khoa → đội ngũ bác sĩ (danh sách dọc) → quy trình khám (sơ đồ 3 bước)
→ bảng giá → thư viện ảnh → form đặt lịch chi tiết → lịch tái khám → FAQ.

## 1. Đổi ảnh (dễ nhất)

Tất cả ảnh nằm trong thư mục `assets/images/`. Muốn đổi ảnh nào, chỉ cần
**chép ảnh mới đè lên file cũ, giữ nguyên tên file** — không cần sửa code.

| File | Dùng ở đâu | Gợi ý |
|---|---|---|
| `hero.jpg` | Ảnh bác sĩ ở đầu trang (hero) | Ảnh ngang, tối thiểu 1400×900 px |
| `dich-vu-1.jpg` | Thẻ "Khám sức khỏe tổng quát" | Ảnh ngang, bác sĩ tư vấn bệnh nhân |
| `dich-vu-2.jpg` | Thẻ "Tim mạch & Nội khoa" | Ảnh ống nghe / khám tim mạch |
| `dich-vu-3.jpg` | Thẻ "Nhi khoa" | Ảnh bác sĩ nhi khám cho trẻ |
| `dich-vu-4.jpg` | Thẻ "Xét nghiệm" | Ảnh phòng xét nghiệm |
| `dich-vu-5.jpg` | Thẻ "Chẩn đoán hình ảnh" | Ảnh máy chụp / chẩn đoán hình ảnh |
| `dich-vu-6.jpg` | Thẻ "Tai Mũi Họng" | Ảnh bác sĩ tư vấn bệnh nhân |
| `gioi-thieu.jpg` | Mục "Về chúng tôi" | Ảnh đội ngũ y bác sĩ |
| `khong-gian-1.jpg` | Thư viện "Sảnh tiếp đón" | Ảnh ngang, tối thiểu 900×600 px |
| `khong-gian-2.jpg` | Thư viện "Khu vực khám" | Như trên |
| `khong-gian-3.jpg` | Thư viện "Bác sĩ tư vấn" | Như trên |
| `khong-gian-4.jpg` | Thư viện "Đội ngũ y tế" | Như trên |
| `favicon.svg` | Icon nhỏ trên tab trình duyệt | Giữ nguyên hoặc thay bằng logo của bạn |

Lưu ý:

- Dùng ảnh JPG, dung lượng mỗi ảnh nên dưới 300 KB để trang tải nhanh.
- Ảnh dọc hay ngang đều hiển thị đẹp vì khung ảnh tự cắt vừa (`object-fit: cover`).
- Muốn đổi tên file ảnh thì phải sửa cả đường dẫn `src="assets/images/..."` trong `index.html`.

## 2. Đổi chữ và nội dung

Mở `index.html` bằng trình soạn thảo văn bản (Notepad, VS Code...) và sửa trực tiếp:

- Tên phòng khám, số điện thoại, địa chỉ: tìm `An Tâm`, `0399xxxxxx`, `128 Nguyễn Huệ xxxxxx`.
- Số điện thoại trong mẫu đang để dạng che `0399xxxxxx` — thay bằng số thật của bạn trước khi dùng.
- **Che thông tin liên hệ (mẫu demo):** địa chỉ chỉ giữ 2–3 từ đầu, phần còn lại thay bằng `xxxxxx` (ví dụ `128 Nguyễn Huệ xxxxxx`); email chỉ giữ 2–3 ký tự đầu trước `@`, phần còn lại thay bằng `xxxxxx` (ví dụ `an@xxxxxx`); số điện thoại để dạng `0399xxxxxx`. Khi dùng thật, thay cả ba bằng thông tin thật của bạn (cả chữ hiển thị lẫn `href="tel:..."` / `href="mailto:..."`).
- Tên bác sĩ, chuyên khoa, giá tiền: tìm trong phần `Đội ngũ bác sĩ`, `Chuyên khoa` và `Bảng giá`.
- Câu hỏi thường gặp: tìm trong phần `FAQ`.
- **Lưu ý:** giá trong mẫu chỉ là giá minh họa cho bản demo.

## 3. Đổi màu sắc

Mở `assets/css/style.css`, sửa các biến màu ở đầu file, trong khối `:root`:

- `--color-primary: #1B6CA8` — màu chủ đạo (xanh y tế)
- `--color-primary-dark: #0F4C81` — xanh đậm (tiêu đề, footer)
- `--color-primary-light: #E8F2F9` — xanh nhạt (nền phụ)
- `--color-accent: #2E9E7B` — màu nhấn phụ (xanh lá nhạt)
- `--bg-primary: #FFFFFF` — màu nền trang (trắng tinh)
- `--bg-secondary: #F4F7FA` — màu nền phụ (xám rất nhạt)
- `--text-primary: #1E2A33` — màu chữ chính
- `--text-secondary: #5A6B78` — màu chữ phụ

Đổi mã màu ở đây là đổi toàn bộ trang, không cần sửa từng chỗ.

## 4. Tính năng có sẵn

- Menu mobile, bảng giá lọc theo nhóm + tìm kiếm theo tên, nút "Đặt lịch" ở bảng giá điền sẵn chuyên khoa vào form.
- Form đặt lịch chi tiết có kiểm tra họ tên / số điện thoại / chuyên khoa / ngày / giờ (bản demo, chưa gửi đi thật).
- Bấm tên dịch vụ mở modal chi tiết; bấm "Xem hồ sơ" mở hồ sơ bác sĩ; bấm ảnh thư viện mở xem ảnh lớn.
- Nút "Đặt lịch với bác sĩ" điền sẵn bác sĩ + chuyên khoa vào form; nút "Nhắc tôi trước 1 ngày" ở mục tái khám hiện thông báo xác nhận.
- Link chính sách ở footer mở modal; nút "Nhắc tôi gọi lại sau" hiện thông báo xác nhận.
- FAQ mở/đóng, bộ đếm số liệu chạy khi cuộn tới, nút quay lại đầu trang.

## Nguồn ảnh

Ảnh trong mẫu lấy từ Unsplash (miễn phí dùng cho mục đích thương mại,
không cần ghi nguồn). Nên thay bằng ảnh thật của phòng khám khi đưa vào sử dụng.

- `hero.jpg` — https://images.unsplash.com/photo-1559839734-2b71ea197ec2
- `dich-vu-1.jpg` — https://images.unsplash.com/photo-1666214280557-f1b5022eb634
- `dich-vu-2.jpg` — https://images.unsplash.com/photo-1505751172876-fa1923c5c528
- `dich-vu-3.jpg` — https://images.unsplash.com/photo-1584515933487-779824d29309
- `dich-vu-4.jpg` — https://images.unsplash.com/photo-1579154204601-01588f351e67
- `dich-vu-5.jpg` — https://images.unsplash.com/photo-1588776814546-1ffcf47267a5
- `dich-vu-6.jpg` — https://images.unsplash.com/photo-1631217868264-e5b90bb7e133
- `gioi-thieu.jpg` — https://images.unsplash.com/photo-1551601651-2a8555f1a136
- `khong-gian-1.jpg` — https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d
- `khong-gian-2.jpg` — https://images.unsplash.com/photo-1586773860418-d37222d8fce3
- `khong-gian-3.jpg` — https://images.unsplash.com/photo-1576091160399-112ba8d25d1d
- `khong-gian-4.jpg` — https://images.unsplash.com/photo-1638202993928-7267aad84c31
