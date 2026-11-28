/* Vật Lý Trị Liệu An Khang — JS thuần: menu mobile, hiện khi cuộn, bộ đếm, lọc + tìm kiếm
   bảng giá, điền sẵn form, FAQ, modal, toast, form nhiều bước, chip chọn dịch vụ. */
(function () {
  'use strict';
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- Toast ---------- */
  var toastTimer = null;
  function showToast(message) {
    var toast = $('.toast');
    if (!toast) { toast = document.createElement('div'); toast.className = 'toast'; toast.setAttribute('role', 'status'); document.body.appendChild(toast); }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 3200);
  }

  /* ---------- Modal thông tin ---------- */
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
  var confirmBtn = $('#modal-confirm-btn');
  if (confirmBtn) confirmBtn.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });

  /* ---------- Modal đặt lịch (mẫu dùng form trong modal) ---------- */
  var bookingModal = $('#booking-modal');
  function openBookingModal() {
    if (!bookingModal) return;
    lastFocused = document.activeElement;
    bookingModal.hidden = false; document.body.style.overflow = 'hidden';
    var n = $('#booking-name'); if (n) n.focus();
  }
  function closeBookingModal() {
    if (!bookingModal) return;
    bookingModal.hidden = true; document.body.style.overflow = '';
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }
  $$('[data-open-booking]').forEach(function (el) { el.addEventListener('click', openBookingModal); });
  var bmClose = $('#booking-modal-close');
  if (bmClose) bmClose.addEventListener('click', closeBookingModal);
  if (bookingModal) bookingModal.addEventListener('click', function (e) { if (e.target === bookingModal) closeBookingModal(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeModal(); closeBookingModal(); }
  });

  var DEMO_TEXTS = {
    privacy: { title: 'Chính sách bảo mật', body: 'Vật Lý Trị Liệu An Khang chỉ dùng họ tên, số điện thoại và thông tin đặt lịch của bạn để xác nhận lịch hẹn. Chúng tôi không chia sẻ thông tin của bạn cho bên thứ ba và không lưu trữ thông tin thanh toán.\n\nĐây là bản Demo — nội dung chỉ mang tính minh họa.' },
    terms: { title: 'Điều khoản dịch vụ', body: 'Hủy hoặc đổi lịch miễn phí trước giờ hẹn 4 tiếng. Vui lòng đến đúng giờ đã đặt để được phục vụ tốt nhất.\n\nĐây là bản Demo — nội dung chỉ mang tính minh họa.' },
    facebook: { title: 'Facebook — Vật Lý Trị Liệu An Khang', body: 'Trang Facebook của Vật Lý Trị Liệu An Khang sẽ đăng lịch làm việc, ưu đãi và kiến thức hữu ích mỗi tuần.\n\nĐây là bản Demo — liên kết chưa trỏ tới trang thật.' },
    instagram: { title: 'Instagram — Vật Lý Trị Liệu An Khang', body: 'Instagram của Vật Lý Trị Liệu An Khang chia sẻ hình ảnh không gian và hoạt động hằng ngày.\n\nĐây là bản Demo — liên kết chưa trỏ tới trang thật.' },
    zalo: { title: 'Zalo — Vật Lý Trị Liệu An Khang', body: 'Nhắn Zalo cho Vật Lý Trị Liệu An Khang để đặt lịch nhanh và nhận tư vấn trong vài phút.\n\nĐây là bản Demo — liên kết chưa trỏ tới tài khoản thật.' },
    tiktok: { title: 'TikTok — Vật Lý Trị Liệu An Khang', body: 'Kênh TikTok của Vật Lý Trị Liệu An Khang đăng video hướng dẫn và hậu trường mỗi tuần.\n\nĐây là bản Demo — liên kết chưa trỏ tới kênh thật.' }
  };
  $$('[data-demo-action]').forEach(function (el) {
    el.addEventListener('click', function () {
      var info = DEMO_TEXTS[el.getAttribute('data-demo-action')];
      if (info) openModal(info.title, info.body);
    });
  });

  /* ---------- Menu mobile ---------- */
  var hamburger = $('#hamburger-btn'), mainNav = $('#main-nav');
  if (hamburger && mainNav) {
    hamburger.addEventListener('click', function () {
      var open = mainNav.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
      hamburger.setAttribute('aria-label', open ? 'Đóng menu điều hướng' : 'Mở menu điều hướng');
    });
    $$('.nav-link, .nav-mobile-actions a', mainNav).forEach(function (link) {
      link.addEventListener('click', function () { mainNav.classList.remove('open'); hamburger.classList.remove('open'); hamburger.setAttribute('aria-expanded', 'false'); });
    });
  }

  /* ---------- Header đổ bóng khi cuộn ---------- */
  var header = $('#site-header');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('scrolled', y > 10);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Hiện dần khi cuộn ---------- */
  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else { revealEls.forEach(function (el) { el.classList.add('visible'); }); }

  /* ---------- Bộ đếm số liệu ---------- */
  function formatNumber(n) { return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-counter'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    if (isNaN(target)) return;
    var duration = 1600, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = formatNumber(Math.round(target * eased)) + suffix;
      if (p < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }
  var counterEls = $$('[data-counter]');
  if ('IntersectionObserver' in window) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { if (entry.isIntersecting) { animateCounter(entry.target); counterObserver.unobserve(entry.target); } });
    }, { threshold: 0.5 });
    counterEls.forEach(function (el) { counterObserver.observe(el); });
  } else { counterEls.forEach(animateCounter); }

  /* ---------- Bảng giá: lọc + tìm kiếm ---------- */
  var pricingList = $('#pricing-list');
  var pricingItems = pricingList ? $$('.pricing-item', pricingList) : [];
  var pricingEmpty = $('#pricing-empty');
  var searchInput = $('#service-search');
  var filterTabs = $$('.filter-tab');
  var currentFilter = 'all';
  function applyPricingFilter() {
    var q = searchInput ? searchInput.value.trim().toLowerCase() : '';
    var visible = 0;
    pricingItems.forEach(function (item) {
      var platform = item.getAttribute('data-platform') || '';
      var searchText = (item.getAttribute('data-search') || '') + ' ' + item.textContent.toLowerCase();
      var matchFilter = currentFilter === 'all' || platform === currentFilter;
      var matchSearch = !q || searchText.toLowerCase().indexOf(q) !== -1;
      var show = matchFilter && matchSearch;
      item.classList.toggle('hidden', !show);
      if (show) visible++;
    });
    if (pricingEmpty) pricingEmpty.classList.toggle('hidden', visible !== 0);
  }
  filterTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      filterTabs.forEach(function (t) { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active'); tab.setAttribute('aria-selected', 'true');
      currentFilter = tab.getAttribute('data-filter');
      applyPricingFilter();
    });
  });
  if (searchInput) searchInput.addEventListener('input', applyPricingFilter);

  /* ---------- Điền sẵn form ---------- */
  var bookingForm = $('#booking-form');
  var serviceSelect = $('#booking-service');
  var noteField = $('#booking-note');
  function focusBookingForm() {
    if (bookingModal && !bookingModal.hidden) { openBookingModal(); return; }
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
      bookingForm.classList.remove('form-highlight');
      void bookingForm.offsetWidth;
      bookingForm.classList.add('form-highlight');
    }
  }
  function prefillBooking(serviceName, noteText) {
    if (serviceSelect && serviceName) {
      var option = $$('option', serviceSelect).find(function (o) { return o.value === serviceName || o.textContent === serviceName; });
      if (option) { serviceSelect.value = option.value; }
      else { var opt = document.createElement('option'); opt.value = serviceName; opt.textContent = serviceName; opt.selected = true; serviceSelect.appendChild(opt); }
    }
    if (noteField && noteText) { noteField.value = noteField.value ? noteField.value + '\n' + noteText : noteText; }
    if (bookingModal) { openBookingModal(); } else { focusBookingForm(); }
  }
  $$('[data-service-name]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var name = btn.getAttribute('data-service-name');
      prefillBooking(name, '');
      showToast('Đã chọn "' + name + '" — điền thông tin để đặt lịch nhé!');
    });
  });
  $$('[data-explore-service]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var category = btn.getAttribute('data-explore-service');
      var targetTab = $('.filter-tab[data-filter="' + category + '"]');
      if (targetTab) targetTab.click();
      var pricingSection = $('#pricing');
      if (pricingSection) pricingSection.scrollIntoView({ behavior: 'smooth' });
      showToast('Đang hiển thị bảng giá theo nhóm đã chọn.');
    });
  });

  /* ---------- Chip chọn dịch vụ ---------- */
  $$('.chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      $$('.chip').forEach(function (c) { c.classList.remove('active'); });
      chip.classList.add('active');
      var name = chip.getAttribute('data-chip');
      if (serviceSelect) {
        var option = $$('option', serviceSelect).find(function (o) { return o.value === name; });
        if (option) serviceSelect.value = option.value;
      }
      showToast('Đã chọn: ' + name);
    });
  });

  /* ---------- Form nhiều bước ---------- */
  function showStep(n) {
    $$('.form-step-panel').forEach(function (p) { p.classList.toggle('active', p.getAttribute('data-panel') === String(n)); });
    $$('.form-step-dot').forEach(function (d) { d.classList.toggle('active', parseInt(d.getAttribute('data-dot'), 10) <= n); });
  }
  $$('[data-step-next]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = parseInt(btn.getAttribute('data-step-next'), 10);
      if (next === 3) {
        var name = $('#booking-name'), phone = $('#booking-phone');
        if (name && name.value.trim().length < 2) { showFormError('Vui lòng nhập họ tên đầy đủ của bạn.'); if (name) name.focus(); return; }
        if (phone && !validPhone(phone.value.trim())) { showFormError('Số điện thoại chưa đúng — vui lòng nhập số Việt Nam 10 chữ số, bắt đầu bằng 0 (ví dụ: 0399xxxxxx).'); if (phone) phone.focus(); return; }
        clearFormError();
      }
      showStep(next);
    });
  });
  $$('[data-step-prev]').forEach(function (btn) {
    btn.addEventListener('click', function () { showStep(parseInt(btn.getAttribute('data-step-prev'), 10)); });
  });

  /* ---------- Gallery: bấm vào ảnh xem chú thích ---------- */
  $$('.gallery-item').forEach(function (item) {
    item.addEventListener('click', function () {
      var caption = $('figcaption', item);
      var img = $('img', item);
      var text = caption ? caption.textContent : '';
      openModal(text || 'Vật Lý Trị Liệu An Khang', 'Ảnh: ' + (img ? img.getAttribute('alt') : text) + '\n\nBấm "Đặt lịch" để đặt dịch vụ tương tự — chúng tôi sẽ tư vấn chi tiết cho bạn.');
    });
  });

  /* ---------- FAQ ---------- */
  $$('.faq-item').forEach(function (item) {
    var question = $('.faq-question', item);
    var answer = $('.faq-answer', item);
    if (!question || !answer) return;
    question.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      $$('.faq-item.open').forEach(function (other) {
        other.classList.remove('open');
        var q = $('.faq-question', other); var a = $('.faq-answer', other);
        if (q) q.setAttribute('aria-expanded', 'false');
        if (a) a.hidden = true;
      });
      if (!isOpen) { item.classList.add('open'); question.setAttribute('aria-expanded', 'true'); answer.hidden = false; }
    });
  });

  /* ---------- Form đặt lịch: kiểm tra + gửi demo ---------- */
  var errorBox = $('#booking-error');
  var nameInput = $('#booking-name');
  var phoneInput = $('#booking-phone');
  function showFormError(message) { if (!errorBox) return; errorBox.textContent = message; errorBox.classList.remove('hidden'); }
  function clearFormError() { if (!errorBox) return; errorBox.textContent = ''; errorBox.classList.add('hidden'); }
  function validPhone(phone) {
    var cleaned = phone.replace(/[\s.]/g, '');
    return /^(0|\+84)(3|5|7|8|9)\d{8}$/.test(cleaned);
  }
  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearFormError();
      [nameInput, phoneInput, serviceSelect].forEach(function (el) { if (el) el.classList.remove('invalid'); });
      var name = nameInput ? nameInput.value.trim() : '';
      var phone = phoneInput ? phoneInput.value.trim() : '';
      var service = serviceSelect ? serviceSelect.value : '';
      if (name.length < 2) { if (nameInput) nameInput.classList.add('invalid'); showFormError('Vui lòng nhập họ tên đầy đủ của bạn.'); if (nameInput) nameInput.focus(); return; }
      if (!validPhone(phone)) { if (phoneInput) phoneInput.classList.add('invalid'); showFormError('Số điện thoại chưa đúng — vui lòng nhập số Việt Nam 10 chữ số, bắt đầu bằng 0 (ví dụ: 0399xxxxxx).'); if (phoneInput) phoneInput.focus(); return; }
      if (!service) { if (serviceSelect) serviceSelect.classList.add('invalid'); showFormError('Vui lòng chọn một dịch vụ.'); if (serviceSelect) serviceSelect.focus(); return; }
      var dateInput = $('#booking-date'), timeSelect = $('#booking-time'), addressInput = $('#booking-address');
      var problem = bookingForm.querySelector('input[name="problem"]:checked');
      var summary = 'Cảm ơn ' + name + ' đã đặt lịch tại Vật Lý Trị Liệu An Khang!\n\n'
        + 'Dịch vụ: ' + service + '\n'
        + 'Số điện thoại: ' + phone + '\n'
        + (problem ? 'Vấn đề: ' + problem.value + '\n' : '')
        + (dateInput && dateInput.value ? 'Ngày mong muốn: ' + dateInput.value + '\n' : '')
        + (timeSelect && timeSelect.value ? 'Khung giờ: ' + timeSelect.value + '\n' : '')
        + '\nNhân viên sẽ gọi xác nhận trong 15 phút (7:30–20:00).\n\nĐây là bản Demo — lịch hẹn chưa được gửi đi thật.';
      closeBookingModal();
      openModal('Đặt lịch thành công!', summary);
      showToast('Đã nhận lịch hẹn của ' + name + ' — cảm ơn bạn!');
      bookingForm.reset();
      showStep(1);
    });
  }

  /* ---------- Nút quay lại đầu trang ---------- */
  var backToTop = $('#back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () { backToTop.classList.toggle('visible', (window.scrollY || 0) > 600); }, { passive: true });
    backToTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  /* ---------- Đánh dấu nav theo mục đang xem ---------- */
  var navLinks = $$('.nav-link');
  var sections = navLinks.map(function (link) { return $(link.getAttribute('href')); }).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        navLinks.forEach(function (link) { link.classList.toggle('active', link.getAttribute('href') === id); });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (sec) { navObserver.observe(sec); });
  }
})();
