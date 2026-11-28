/* Linh Chi — Makeup Artist — JS thuần: menu, hiện khi cuộn, bộ đếm, lọc + tìm kiếm bảng giá,
   FAQ, modal, toast, form đặt lịch (validation), chip, đa bước, OTP, tra cứu. */
(function () {
  'use strict';
  var $ = function (s, x) { return (x || document).querySelector(s); };
  var $$ = function (s, x) { return Array.prototype.slice.call((x || document).querySelectorAll(s)); };
  var toastTimer = null;
  function showToast(msg) {
    var t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove('show'); }, 3200);
  }
  /* Modal chung */
  var modal = $('#demo-modal'), modalTitle = $('#modal-title'), modalBody = $('#modal-body'), lastFocused = null;
  function openModal(title, body) {
    if (!modal) return;
    lastFocused = document.activeElement;
    modalTitle.textContent = title; modalBody.textContent = body;
    modal.hidden = false; document.body.style.overflow = 'hidden';
    var b = $('#modal-confirm-btn'); if (b) b.focus();
  }
  function closeModal() {
    if (!modal) return;
    modal.hidden = true; document.body.style.overflow = '';
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }
  var cb = $('#modal-close-btn'); if (cb) cb.addEventListener('click', closeModal);
  var cf = $('#modal-confirm-btn'); if (cf) cf.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal && !modal.hidden) closeModal(); });
  var DEMO = {
    privacy: ['Chính sách bảo mật', 'Linh Chi — Makeup Artist chỉ dùng họ tên, số điện thoại và địa chỉ của bạn để xác nhận và thực hiện đơn hàng. Chúng tôi không chia sẻ thông tin của bạn cho bên thứ ba và không lưu trữ thông tin thanh toán.\n\nĐây là bản Demo — nội dung chỉ mang tính minh họa.'],
    terms: ['Điều khoản dịch vụ', 'Dịch vụ được thực hiện theo đúng mô tả và báo giá đã xác nhận. Hủy hoặc đổi lịch miễn phí khi báo trước theo quy định từng dịch vụ.\n\nĐây là bản Demo — nội dung chỉ mang tính minh họa.'],
    facebook: ['Facebook — Linh Chi — Makeup Artist', 'Trang Facebook của Linh Chi — Makeup Artist sẽ đăng cập nhật dịch vụ mới, ưu đãi hằng tuần và hình ảnh thực tế.\n\nĐây là bản Demo — liên kết chưa trỏ tới trang thật.'],
    instagram: ['Instagram — Linh Chi — Makeup Artist', 'Instagram của Linh Chi — Makeup Artist chia sẻ hình ảnh thực tế và hậu trường mỗi ngày.\n\nĐây là bản Demo — liên kết chưa trỏ tới trang thật.'],
    zalo: ['Zalo — Linh Chi — Makeup Artist', 'Nhắn Zalo tới số 0399xxxxxx để được tư vấn nhanh.\n\nĐây là bản Demo — liên kết chưa trỏ tới tài khoản thật.']
  };
  $$('.policy-link').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      var d = DEMO[el.getAttribute('data-policy')] || DEMO.privacy;
      openModal(d[0], d[1]);
    });
  });
  $$('.social-link').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      var d = DEMO[el.getAttribute('data-social')] || DEMO.facebook;
      openModal(d[0], d[1]);
    });
  });
  /* Menu mobile */
  var burger = $('#hamburger-btn'), nav = $('#main-nav');
  if (burger && nav) burger.addEventListener('click', function () { nav.classList.toggle('open'); });
  $$('#main-nav a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); }); });
  /* Hiện khi cuộn */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  $$('.reveal').forEach(function (el) { io.observe(el); });
  /* Bộ đếm */
  function animateCounter(el) {
    var target = parseFloat(el.getAttribute('data-target'));
    var dur = 1300, start = null;
    function fmt(v) { return v.toLocaleString('vi-VN', { maximumFractionDigits: 1 }); }
    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = fmt(target * p);
      if (p < 1) requestAnimationFrame(tick); else el.textContent = fmt(target);
    }
    requestAnimationFrame(tick);
  }
  var cio = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { $$('.counter', en.target).forEach(animateCounter); cio.unobserve(en.target); }
    });
  }, { threshold: 0.4 });
  var stats = $('#statistics'); if (stats) cio.observe(stats);
  /* Bảng giá: lọc + tìm kiếm */
  var searchInput = $('#service-search'), emptyMsg = $('#pricing-empty');
  function applyPriceFilter() {
    var active = $('.price-filter.active');
    var cat = active ? active.getAttribute('data-filter') : 'Tất cả';
    var q = searchInput ? searchInput.value.trim().toLowerCase() : '';
    var shown = 0;
    $$('.price-item').forEach(function (it) {
      var okCat = (cat === 'Tất cả' || it.getAttribute('data-cat') === cat);
      var okQ = (!q || it.getAttribute('data-name').indexOf(q) !== -1);
      it.style.display = (okCat && okQ) ? '' : 'none';
      if (okCat && okQ) shown++;
    });
    if (emptyMsg) emptyMsg.hidden = shown !== 0;
  }
  $$('.price-filter').forEach(function (btn) {
    btn.addEventListener('click', function () {
      $$('.price-filter').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active'); applyPriceFilter();
    });
  });
  if (searchInput) searchInput.addEventListener('input', applyPriceFilter);
  /* FAQ */
  $$('.faq-item').forEach(function (item) {
    $('.faq-q', item).addEventListener('click', function () {
      var wasOpen = item.classList.contains('open');
      $$('.faq-item').forEach(function (i) { i.classList.remove('open'); });
      if (!wasOpen) item.classList.add('open');
    });
  });
  /* Chi tiết dịch vụ + đặt ngay */
  function scrollToForm() {
    var f = $('#booking-form');
    if (f) f.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  $$('.btn-detail').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openModal(btn.getAttribute('data-service'),
        btn.getAttribute('data-desc') + '\n\nGiá: ' + btn.getAttribute('data-price') +
        '\nLiên hệ: 0399xxxxxx để được tư vấn chi tiết.');
    });
  });
  $$('.btn-book').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var svc = btn.getAttribute('data-service');
      var sel = $('#booking-service');
      if (sel) sel.value = svc;
      var bm = $('#booking-modal');
      if (bm) { bm.hidden = false; document.body.style.overflow = 'hidden'; }
      else scrollToForm();
      showToast('Đã chọn dịch vụ: ' + svc);
    });
  });
  /* Thư viện: bấm ảnh mở modal */
  $$('.gallery-item').forEach(function (fig) {
    fig.addEventListener('click', function () {
      var cap = fig.querySelector('figcaption');
      openModal(cap ? cap.textContent : 'Hình ảnh', 'Hình ảnh thực tế từ Linh Chi — Makeup Artist.\n\nĐây là bản Demo — ảnh minh họa.');
    });
  });
  /* Hero carousel */
  var slides = $$('.hero-slide');
  if (slides.length > 1) {
    var si = 0;
    setInterval(function () {
      slides[si].classList.remove('active');
      si = (si + 1) % slides.length;
      slides[si].classList.add('active');
    }, 5000);
  }
  /* So sánh trước – sau */
  var ba = $('#ba-range'), baAfter = $('.ba-after');
  if (ba && baAfter) ba.addEventListener('input', function () {
    baAfter.style.clipPath = 'inset(0 0 0 ' + ba.value + '%)';
  });
  /* Chip chọn dịch vụ (rửa xe) */
  $$('.chip[data-service]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      $$('.chip[data-service]').forEach(function (c2) { c2.classList.remove('active'); });
      chip.classList.add('active');
      var sel = $('#booking-service');
      if (sel) sel.value = chip.getAttribute('data-service');
      var n = $('#chip-name'), p = $('#chip-price');
      if (n) n.textContent = chip.getAttribute('data-service');
      if (p) p.textContent = chip.getAttribute('data-price');
    });
  });
  /* Form đa bước (sân bóng) */
  var bar = $('#ms-bar');
  function showStep(n) {
    $$('.ms-step').forEach(function (s) { s.classList.toggle('active', s.getAttribute('data-step') === String(n)); });
    if (bar) bar.style.width = (n * 33.3) + '%';
  }
  function chipGroup(attr) {
    $$('.chip[' + attr + ']').forEach(function (chip) {
      chip.addEventListener('click', function () {
        $$('.chip[' + attr + ']').forEach(function (c2) { c2.classList.remove('active'); });
        chip.classList.add('active');
      });
    });
  }
  chipGroup('data-ms-type'); chipGroup('data-ms-time');
  $$('.chip[data-ms-time]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      var t = $('#booking-time'); if (t) t.value = chip.getAttribute('data-ms-time');
    });
  });
  var n1 = $('#ms-next-1'); if (n1) n1.addEventListener('click', function () { showStep(2); });
  var n2 = $('#ms-next-2'); if (n2) n2.addEventListener('click', function () { showStep(3); });
  var p2 = $('#ms-prev-2'); if (p2) p2.addEventListener('click', function () { showStep(1); });
  var p3 = $('#ms-prev-3'); if (p3) p3.addEventListener('click', function () { showStep(2); });
  /* OTP demo */
  var otp = $('#otp-btn');
  if (otp) otp.addEventListener('click', function () {
    showToast('Đã gửi mã OTP demo tới 0399xxxxxx (bản demo, không có mã thật).');
  });
  /* Tra cứu vận đơn demo */
  var trackBtn = $('#track-btn');
  if (trackBtn) trackBtn.addEventListener('click', function () {
    var code = $('#track-input').value.trim();
    if (!code) { showToast('Vui lòng nhập mã vận đơn.'); return; }
    openModal('Tra cứu vận đơn ' + code,
      'Trạng thái demo: Đơn hàng đã đến kho phân loại, dự kiến giao trong hôm nay.\n\nĐây là bản Demo — tra cứu thật cần kết nối hệ thống vận hành.');
  });
  /* Form đặt lịch */
  var form = $('#booking-form');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('#booking-name'), phone = $('#booking-phone'), err = $('#booking-error');
    var svc = $('#booking-service');
    function fail(msg) { if (err) err.textContent = msg; return false; }
    if (err) err.textContent = '';
    if (!name || !name.value.trim()) return fail('Vui lòng nhập họ và tên.');
    if (!phone || !/^0\d{9}$/.test(phone.value.trim())) return fail('Số điện thoại chưa đúng — cần 10 chữ số, bắt đầu bằng 0 (VD: 0399xxxxxx).');
    var svcName = svc ? svc.value : 'dịch vụ đã chọn';
    showToast('Đã nhận yêu cầu! Linh Chi — Makeup Artist sẽ liên hệ lại qua 0399xxxxxx.');
    openModal('Đặt lịch thành công',
      'Cảm ơn ' + name.value.trim() + '!\nDịch vụ: ' + svcName + '\nLinh Chi — Makeup Artist sẽ gọi lại xác nhận qua số điện thoại của bạn trong 2 giờ làm việc.\n\nĐây là bản Demo — yêu cầu chưa được gửi đi thật.');
    form.reset();
    var act = $('.chip[data-service].active'); if (act) { /* giữ chip đã chọn */ }
  });
  /* Booking modal (trang điểm) */
  var bm = $('#booking-modal');
  function openBooking() { if (bm) { bm.hidden = false; document.body.style.overflow = 'hidden'; } }
  function closeBooking() { if (bm) { bm.hidden = true; document.body.style.overflow = ''; } }
  $$('[data-open-booking]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      if (!bm) return; /* mẫu thường: để anchor #booking chạy bình thường */
      e.preventDefault(); openBooking();
    });
  });
  var bmc = $('#booking-modal-close'); if (bmc) bmc.addEventListener('click', closeBooking);
  if (bm) bm.addEventListener('click', function (e) { if (e.target === bm) closeBooking(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && bm && !bm.hidden) closeBooking(); });
  /* Về đầu trang */
  var topBtn = $('#back-to-top');
  if (topBtn) topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
})();
