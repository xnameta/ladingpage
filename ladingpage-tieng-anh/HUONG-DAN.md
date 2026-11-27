# HƯỚNG DẪN SỬ DỤNG — Anh Ngữ Tương Lai (Trung tâm tiếng Anh)

Mẫu landing page tĩnh cho trung tâm tiếng Anh **Anh Ngữ Tương Lai** (Hà Nội). Chỉ gồm HTML + CSS + JavaScript thuần, không backend, không cần build. Mở file `index.html` bằng trình duyệt là xem được ngay.

## Cấu trúc thư mục

```
ladingpage-tieng-anh/
├── index.html              — toàn bộ nội dung trang
├── assets/css/style.css    — toàn bộ giao diện (màu, chữ, bố cục)
├── assets/js/main.js       — menu mobile, lọc học phí, form, FAQ, bộ đếm
├── assets/images/          — ảnh thật của trang (xem bảng dưới)
└── demoweb/                — ảnh chụp màn hình demo (desktop / mobile / toàn trang)
```

## Đổi ảnh — thay file là xong

Ảnh nằm trong `assets/images/`. Muốn đổi ảnh nào, chỉ cần **ghi đè file cùng tên** (giữ đúng tên file và đuôi `.jpg`), không cần sửa code:

| File | Vị trí trên trang |
|---|---|
| `hero.jpg` | Ảnh lớn phần đầu trang (hero) |
| `dich-vu-1.jpg` | Khóa Luyện thi IELTS |
| `dich-vu-2.jpg` | Khóa Tiếng Anh giao tiếp |
| `dich-vu-3.jpg` | Khóa Tiếng Anh trẻ em |
| `dich-vu-4.jpg` | Khóa Tiếng Anh doanh nghiệp |
| `dich-vu-5.jpg` | Khóa Học online 1–1 |
| `dich-vu-6.jpg` | Khóa Luyện thi TOEIC |
| `giao-vien.jpg` | Ảnh lớn mục Lớp học & giáo viên |
| `lop-hoc-1.jpg` | Ảnh nhỏ: Học nhóm tương tác |
| `lop-hoc-2.jpg` | Ảnh nhỏ: Lớp tiếng Anh trẻ em |
| `lop-hoc-3.jpg` | Ảnh mục Đăng ký học thử |
| `favicon.svg` | Icon nhỏ trên tab trình duyệt |

Lưu ý: ảnh nên có tỉ lệ ngang (khóa học ~1200×750, hero ~1600×1067). Nén ảnh dưới ~300KB để trang tải nhanh.

### Nguồn ảnh (Unsplash — miễn phí, dùng tự do)

| File | Nguồn |
|---|---|
| `hero.jpg` | https://images.unsplash.com/photo-1571260899304-425eee4c7efc |
| `dich-vu-1.jpg` | https://images.unsplash.com/photo-1434030216411-0b793f4b4173 |
| `dich-vu-2.jpg` | https://images.unsplash.com/photo-1522202176988-66273c2fd55f |
| `dich-vu-3.jpg` | https://images.unsplash.com/photo-1509062522246-3755977927d7 |
| `dich-vu-4.jpg` | https://images.unsplash.com/photo-1552664730-d307ca884978 |
| `dich-vu-5.jpg` | https://images.unsplash.com/photo-1501504905252-473c47e087f8 |
| `dich-vu-6.jpg` | https://images.unsplash.com/photo-1454165804606-c3d57bc86b40 |
| `giao-vien.jpg` | https://images.unsplash.com/photo-1544717305-2782549b5136 |
| `lop-hoc-1.jpg` | https://images.unsplash.com/photo-1523240795612-9a054b0db644 |
| `lop-hoc-2.jpg` | https://images.unsplash.com/photo-1577896851231-70ef18881754 |
| `lop-hoc-3.jpg` | https://images.unsplash.com/photo-1541339907198-e08756dedf3f |

## Đổi chữ, số liệu, giá — sửa `index.html`

- **Tên trung tâm, hotline, địa chỉ:** tìm và thay trực tiếp trong `index.html` (xuất hiện ở header, hero, form đăng ký và footer — nhớ đổi cả 2 cơ sở và số `0399xxxxxx`).
- Số điện thoại trong mẫu đang để dạng che `0399xxxxxx` — thay bằng số thật của bạn trước khi dùng.
- **Che thông tin liên hệ trong bản demo:** địa chỉ chỉ hiện 2–3 từ đầu (số nhà + tên đường) rồi thêm `xxxxxx` (ví dụ `88 Trần Thái Tông xxxxxx`), email chỉ hiện 2–3 ký tự đầu trước @ rồi thêm `@xxxxxx` (ví dụ `hel@xxxxxx`), điện thoại để dạng `0399xxxxxx` — che cả chữ hiển thị lẫn `href="tel:..."` / `href="mailto:..."`. Khi dùng thật, thay toàn bộ các chỗ che này bằng thông tin thật của bạn (địa chỉ xuất hiện ở mục đăng ký học thử và footer, email ở footer).
- **Khóa học:** mỗi thẻ khóa học nằm trong mục `id="courses"` — sửa tên, mô tả, số buổi, giá trong thẻ `<article class="service-card">`.
- **Học phí:** mỗi dòng trong mục `id="pricing"` — sửa tên khóa và số tiền trong `<span class="price-amount">`. Nhớ sửa cả `data-search` (từ khóa tìm kiếm, không dấu) nếu đổi tên khóa.
- **Số liệu:** mục `id="statistics"` — sửa cả số trong `data-counter` (số thuần, ví dụ `8000`) và chữ hiển thị ban đầu (`8.000+`).
- **Câu hỏi FAQ:** mục `id="faq"` — sửa chữ trong `<button class="faq-question">` và đoạn trả lời trong `<div class="faq-answer">`.
- **Bộ lọc học phí:** các nút tab trong `.filter-tabs` lọc theo `data-filter` trùng với `data-platform` của từng dòng học phí (Cơ bản / Trung cấp / Nâng cao / Luyện thi).

## Đổi màu — sửa `:root` trong `assets/css/style.css`

Màu nằm ở đầu file, mỗi biến có ghi chú tiếng Việt:

```css
:root {
  --xanh-dam: #0a2e5c;  /* xanh navy đậm — tiêu đề, footer */
  --xanh: #1a6fd4;      /* xanh chính — nút, liên kết */
  --cam: #ff7a1a;       /* cam — điểm nhấn, giá */
  --vang: #ffc531;      /* vàng — sao đánh giá, số liệu */
  --nen: #f4f8fd;       /* nền nhạt xen kẽ */
  ...
}
```

Chỉ cần đổi mã màu ở đây, toàn trang đổi theo. Font chữ: trang dùng **Be Vietnam Pro** (Google Fonts) — đổi tên font trong `<link>` ở `index.html` và trong `body` của `style.css` nếu muốn font khác.

## Form đăng ký học thử

Form ở mục `id="booking"` chỉ là **bản demo**: bấm gửi mà điền đủ họ tên + số điện thoại + khóa học sẽ hiện thông báo thành công (cả dòng xanh ngay trên form và hộp thoại), không gửi dữ liệu đi đâu. Muốn nhận đăng ký thật, cần nối form với backend / Google Form / Zalo OA — sửa trong hàm `initBookingForm` của `assets/js/main.js`.

## Các tính năng có sẵn

- Menu mobile (nút hamburger), header dính, nút quay lại đầu trang.
- Lọc học phí theo trình độ + tìm kiếm theo tên khóa; nút “Xem học phí” ở mỗi thẻ khóa học tự lọc đúng nhóm.
- Nút “Đăng ký học thử” ở bảng học phí tự điền sẵn khóa học vào form.
- FAQ mở/đóng (mở 1 câu thì các câu khác tự đóng).
- Bộ đếm số liệu chạy khi cuộn tới (8.000+ học viên, 98%, 40+, 9 năm).
- Hộp thoại Demo cho Chính sách bảo mật / Điều khoản (footer).
- Responsive: desktop 3 cột, tablet 2 cột, mobile 1 cột.
