# Hướng dẫn sử dụng mẫu Khách Sạn Hoàng Gia

Mẫu landing page Khách sạn — HTML + CSS + JavaScript thuần, không cần backend.
Mở file `index.html` bằng trình duyệt là xem được ngay.

Thiết kế theo hướng **"Immersive Story"**: hero toàn màn hình với ảnh suite,
chữ mỏng in hoa nổi trên ảnh tối, ảnh hero tự chuyển mượt. Thứ tự mục:
hạng phòng (vuốt ngang) → tiện ích (spa, hồ bơi) → ẩm thực → khung đặt phòng
(chọn ngày nhận/trả) → vị trí. Tông màu be – nâu gỗ – vàng đồng. Có thanh
điều hướng dưới kiểu app di động.

## 1. Đổi ảnh (dễ nhất)

Tất cả ảnh nằm trong thư mục `assets/images/`. Muốn đổi ảnh nào, chỉ cần
**chép ảnh mới đè lên file cũ, giữ nguyên tên file** — không cần sửa code.

| File | Dùng ở đâu | Gợi ý |
|---|---|---|
| `hero.jpg` | Ảnh lớn toàn màn hình ở đầu trang | Ảnh ngang, tối thiểu 1600×1000 px |
| `dich-vu-1.jpg` | Phòng Deluxe Hướng Vườn | Ảnh phòng, tối thiểu 900×600 px |
| `dich-vu-2.jpg` | Phòng Executive Đồi Thông | Như trên |
| `dich-vu-3.jpg` | Suite Hoa Hồng | Như trên |
| `dich-vu-4.jpg` | Phòng Gia Đình Thông Reo | Như trên |
| `dich-vu-5.jpg` | Phòng Tuần Trăng Mật | Như trên |
| `dich-vu-6.jpg` | Phòng Tổng Thống | Như trên |
| `ve-chung-toi.jpg` | Mục "Về chúng tôi" | Ảnh ngang, tối thiểu 1200×800 px |
| `gallery-1.jpg` | Thư viện ảnh + ảnh hero chuyển cảnh | Ảnh ngang |
| `gallery-2.jpg` | Thư viện ảnh + thẻ Hồ bơi vô cực + ảnh hero chuyển cảnh | Ảnh hồ bơi |
| `gallery-3.jpg` | Thư viện ảnh + thẻ Spa Thảo Mộc | Ảnh spa/massage |
| `gallery-4.jpg` | Thư viện ảnh | Ảnh ngang |
| `favicon.svg` | Icon nhỏ trên tab trình duyệt | Giữ nguyên hoặc thay bằng logo của bạn |

Lưu ý:

- Dùng ảnh JPG, dung lượng mỗi ảnh nên dưới 300 KB để trang tải nhanh.
- Ảnh dọc hay ngang đều hiển thị đẹp vì khung ảnh tự cắt vừa (`object-fit: cover`).
- Muốn đổi tên file ảnh thì phải sửa cả đường dẫn `src="assets/images/..."` trong `index.html`.

## 2. Đổi chữ và nội dung

Mở `index.html` bằng trình soạn thảo văn bản (Notepad, VS Code...) và sửa trực tiếp:

- Tên khách sạn, số điện thoại, địa chỉ: tìm `Hoàng Gia`, `0399xxxxxx`, `12 Trần Hưng Đạo xxxxxx`.
- Số điện thoại trong mẫu đang để dạng che `0399xxxxxx` — thay bằng số thật của bạn trước khi dùng.
- **Che thông tin liên hệ (mẫu demo):** địa chỉ chỉ giữ 2–3 từ đầu, phần còn lại thay bằng `xxxxxx` (ví dụ `12 Trần Hưng Đạo xxxxxx`); email chỉ giữ 2–3 ký tự đầu trước `@`, phần còn lại thay bằng `xxxxxx` (ví dụ `hoan@xxxxxx`); số điện thoại để dạng `0399xxxxxx`. Khi dùng thật, thay cả ba bằng thông tin thật của bạn (cả chữ hiển thị lẫn `href="tel:..."` / `href="mailto:..."`).
- Tên hạng phòng, giá tiền: tìm trong phần `Hạng phòng` và `Bảng giá`.
- Câu hỏi thường gặp: tìm trong phần `FAQ`.
- **Lưu ý:** giá trong mẫu chỉ là giá minh họa cho bản demo.

## 3. Đổi màu sắc

Mở `assets/css/style.css`, sửa các biến màu ở đầu file, trong khối `:root`:

- `--bg-chinh: #f7f1e6` — màu nền be toàn trang
- `--mau-go: #5b3a29` — màu nâu gỗ đậm (tiêu đề, header)
- `--mau-vang-dong: #b08d3e` — màu vàng đồng thau (nút, điểm nhấn)
- `--mau-vang-nhat: #e9d9a8` — màu vàng nhạt (viền, nền badge)
- `--chu-chinh: #2e2118` — màu chữ chính

Đổi mã màu ở đây là đổi toàn bộ trang, không cần sửa từng chỗ.

## 4. Tính năng có sẵn

- Hero toàn màn hình, ảnh tự chuyển mượt mỗi 6 giây (bấm chấm tròn để chuyển tay).
- Hạng phòng vuốt ngang (kéo chuột / vuốt tay / nút ← →); nút "Xem chi tiết" mở modal, "Đặt phòng này" điền sẵn form đặt phòng.
- Bảng giá lọc theo nhóm + tìm kiếm; nút "Đặt ngay" điền sẵn hạng phòng vào form.
- Form đặt phòng: chọn ngày nhận/trả, tự tính số đêm & tổng tiền (giảm 10% khi ở từ 3 đêm), kiểm tra họ tên / số điện thoại / ngày hợp lệ (bản demo, chưa gửi đi thật).
- FAQ mở/đóng, bộ đếm số liệu chạy khi cuộn tới, thư viện ảnh bấm để xem lớn, menu mobile, nút quay lại đầu trang, thanh điều hướng dưới kiểu app.
- Mọi nút/link đều có phản hồi: modal chi tiết, điền sẵn form, modal chính sách hoặc thông báo (toast) — không có nút chết.

## Nguồn ảnh

Ảnh trong mẫu lấy từ Unsplash (miễn phí dùng cho mục đích thương mại,
không cần ghi nguồn). Nên thay bằng ảnh thật của khách sạn khi đưa vào sử dụng.

- `hero.jpg` — https://images.unsplash.com/photo-1578683010236-d716f9a3f461
- `dich-vu-1.jpg` — https://images.unsplash.com/photo-1611892440504-42a792e24d32
- `dich-vu-2.jpg` — https://images.unsplash.com/photo-1590490360182-c33d57733427
- `dich-vu-3.jpg` — https://images.unsplash.com/photo-1591088398332-8a7791972843
- `dich-vu-4.jpg` — https://images.unsplash.com/photo-1618773928121-c32242e63f39
- `dich-vu-5.jpg` — https://images.unsplash.com/photo-1631049307264-da0ec9d70304
- `dich-vu-6.jpg` — https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf
- `ve-chung-toi.jpg` — https://images.unsplash.com/photo-1566073771259-6a8506099945
- `gallery-1.jpg` — https://images.unsplash.com/photo-1582719508461-905c673771fd
- `gallery-2.jpg` — https://images.unsplash.com/photo-1520250497591-112f2f40a3f4
- `gallery-3.jpg` — https://images.unsplash.com/photo-1544161515-4ab6ce6db874
- `gallery-4.jpg` — https://images.unsplash.com/photo-1551882547-ff40c63fe5fa
