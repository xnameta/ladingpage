# Hướng dẫn sử dụng mẫu Trung Tâm Dạy Lái Xe Vạn Dặm

Mẫu landing page Trung Tâm Dạy Lái Xe — HTML + CSS + JavaScript thuần, không cần backend.
Mở file `index.html` bằng trình duyệt là xem được ngay.

## Ý tưởng thiết kế: "Roadmap Interactive" (Lộ trình tương tác)

Trang được thiết kế như một chuyến đi: ảnh hero là con đường dài phía trước với logo ở giữa,
các mục nối nhau bằng đường kẻ đứt đoạn như vạch kẻ đường. Lộ trình học 5 chặng hiển thị dạng
sơ đồ tuyến đường zig-zag (trái — phải xen kẽ) với biểu tượng giao thông ở mỗi chặng.
Màu sắc: vàng giao thông + đen (mặt đường) + xanh dương (biển chỉ dẫn).

Thứ tự các mục: Hero → Bộ đếm số liệu → Lộ trình học → Khóa học → Xe tập lái →
Giáo viên → Vì sao chọn → Thi thử → Bảng giá → Thư viện ảnh → 3 bước đăng ký →
Form đăng ký → FAQ → Footer.

## 1. Đổi ảnh (dễ nhất)

Tất cả ảnh nằm trong thư mục `assets/images/`. Muốn đổi ảnh nào, chỉ cần
**chép ảnh mới đè lên file cũ, giữ nguyên tên file** — không cần sửa code.

| File | Dùng ở đâu | Gợi ý |
|---|---|---|
| `hero.jpg` | Ảnh lớn ở đầu trang (con đường dài) | Ảnh ngang, tối thiểu 1400×900 px |
| `dich-vu-1.jpg` | Thẻ "Bằng B1 — Số tự động" | Ảnh người đang lái xe |
| `dich-vu-2.jpg` | Thẻ "Bằng B2 — Số sàn" | Ảnh xe / tay lái |
| `dich-vu-3.jpg` | Thẻ "Bằng C — Xe tải" | Ảnh xe tải |
| `dich-vu-4.jpg` | Thẻ "Nâng hạng B2 → C, D" | Ảnh xe trên đường |
| `dich-vu-5.jpg` | Thẻ "Bổ túc tay lái 1 kèm 1" | Ảnh xe đang chạy |
| `dich-vu-6.jpg` | Thẻ "Thi thử sa hình & lý thuyết" | Ảnh sân tập / đường trường |
| `gioi-thieu.jpg` | Mục "Vì sao chọn Vạn Dặm" | Ảnh xe của trung tâm |
| `thu-vien-1.jpg` | Thư viện ảnh — sân tập | Ảnh ngang |
| `thu-vien-2.jpg` | Thư viện ảnh — xe tập lái | Ảnh ngang |
| `thu-vien-3.jpg` | Thư viện ảnh — thực hành | Ảnh ngang |
| `thu-vien-4.jpg` | Thư viện ảnh — đường trường | Ảnh ngang |
| `favicon.svg` | Icon nhỏ trên tab trình duyệt (vô lăng) | Giữ nguyên hoặc thay bằng logo của bạn |

Lưu ý:

- Dùng ảnh JPG, dung lượng mỗi ảnh nên dưới 300 KB để trang tải nhanh.
- Ảnh dọc hay ngang đều hiển thị đẹp vì khung ảnh tự cắt vừa (`object-fit: cover`).
- Muốn đổi tên file ảnh thì phải sửa cả đường dẫn `src="assets/images/..."` trong `index.html`.

## 2. Đổi chữ và nội dung

Mở `index.html` bằng trình soạn thảo văn bản (Notepad, VS Code...) và sửa trực tiếp:

- Tên trung tâm, số điện thoại, địa chỉ: tìm `Vạn Dặm`, `0399xxxxxx`, `128 Nguyễn Huệ xxxxxx`.
- Số điện thoại trong mẫu đang để dạng che `0399xxxxxx` — thay bằng số thật của bạn trước khi dùng.
- **Che thông tin liên hệ (mẫu demo):** địa chỉ chỉ giữ 2–3 từ đầu, phần còn lại thay bằng `xxxxxx` (ví dụ `128 Nguyễn Huệ xxxxxx`); email chỉ giữ 2–3 ký tự đầu trước `@`, phần còn lại thay bằng `xxxxxx` (ví dụ `tuy@xxxxxx`); số điện thoại để dạng `0399xxxxxx`. Khi dùng thật, thay cả ba bằng thông tin thật của bạn (cả chữ hiển thị lẫn `href="tel:..."` / `href="mailto:..."`).
- Tên khóa học, giá tiền: tìm trong phần `Khóa học` và `Bảng giá`.
- Câu hỏi thi thử: tìm trong phần `Thi thử` (đáp án đúng sửa trong `assets/js/main.js`, biến `QUIZ_ANSWERS`).
- Câu hỏi thường gặp: tìm trong phần `FAQ`.
- **Lưu ý:** giá trong mẫu chỉ là giá minh họa cho bản demo.

## 3. Đổi màu sắc

Mở `assets/css/style.css`, sửa các biến màu ở đầu file, trong khối `:root`:

- `--color-primary: #FFC107` — màu chủ đạo (vàng giao thông)
- `--color-black: #111111` — màu đen (mặt đường, chữ chính)
- `--color-blue: #0B4F8A` — màu xanh dương (biển chỉ dẫn)
- `--color-blue-dark: #083A66` — xanh dương đậm
- `--bg-primary: #FFFFFF` — màu nền trang
- `--bg-secondary: #F6F7F9` — màu nền phụ (mục xen kẽ)
- `--text-primary: #1D1D1D` — màu chữ chính
- `--text-secondary: #5A5A5A` — màu chữ phụ

Đổi mã màu ở đây là đổi toàn bộ trang, không cần sửa từng chỗ.

## 4. Tính năng có sẵn

- Menu mobile, bộ đếm số liệu chạy khi cuộn tới, lộ trình học dạng sơ đồ tuyến đường.
- Nút "Xem chi tiết" mở modal mô tả khóa học; nút "Đăng ký" điền sẵn khóa học vào form.
- Nút chọn xe tập lái / giáo viên điền sẵn vào form đăng ký.
- Thi thử 3 câu trắc nghiệm lý thuyết, chấm điểm ngay và tô màu đáp án đúng/sai.
- Bảng giá 10 mục có lọc theo nhóm (B1 / B2 / C / Nâng hạng / Bổ túc) + tìm kiếm theo tên.
- Thư viện ảnh: bấm vào ảnh để xem lớn trong modal.
- Form đăng ký có kiểm tra họ tên / số điện thoại Việt Nam / khóa học (bản demo, chưa gửi đi thật).
- FAQ mở/đóng, nút mạng xã hội hiện thông báo, link chính sách mở modal, nút quay lại đầu trang.

## Nguồn ảnh

Ảnh trong mẫu lấy từ Unsplash (miễn phí dùng cho mục đích thương mại,
không cần ghi nguồn). Nên thay bằng ảnh thật của trung tâm khi đưa vào sử dụng.

- `hero.jpg` — https://images.unsplash.com/photo-1469854523086-cc02fe5d8800
- `dich-vu-1.jpg` — https://images.unsplash.com/photo-1449965408869-eaa3f722e40d
- `dich-vu-2.jpg` — https://images.unsplash.com/photo-1519641471654-76ce0107ad1b
- `dich-vu-3.jpg` — https://images.unsplash.com/photo-1502877338535-766e1452684a
- `dich-vu-4.jpg` — https://images.unsplash.com/photo-1552519507-da3b142c6e3d
- `dich-vu-5.jpg` — https://images.unsplash.com/photo-1493238792000-8113da705763
- `dich-vu-6.jpg` — https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7
- `gioi-thieu.jpg` — https://images.unsplash.com/photo-1549317661-bd32c8ce0db2
- `thu-vien-1.jpg` — https://images.unsplash.com/photo-1533473359331-0135ef1b58bf
- `thu-vien-2.jpg` — https://images.unsplash.com/photo-1525609004556-c46c7d6cf023
- `thu-vien-3.jpg` — https://images.unsplash.com/photo-1492144534655-ae79c964c9d7
- `thu-vien-4.jpg` — https://images.unsplash.com/photo-1489824904134-891ab64532f1

Lưu ý về ảnh: vài ảnh lấy từ thư viện chung nên chưa khớp hoàn toàn với chú thích —
`dich-vu-3.jpg` (mục Bằng C) là xe con thể thao chứ không phải xe tải,
`dich-vu-4.jpg` (mục Nâng hạng) là xe thể thao, `thu-vien-2.jpg` và `thu-vien-3.jpg`
là xe thể thao trong gara chứ không phải xe tập lái. Khi dùng thật, nên thay các ảnh này
bằng ảnh xe tải và xe tập lái thật của trung tâm (chỉ cần chép đè file, giữ nguyên tên).
