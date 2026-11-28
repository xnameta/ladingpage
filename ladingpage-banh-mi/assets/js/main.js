
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* Toast */
  var toastTimer = null;
  function toast(msg) {
    var t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 3200);
  }

  /* Modal */
  var overlay = $('#modal-overlay'), mTitle = $('#modal-title'), mBody = $('#modal-body'), mOk = $('#modal-ok');
  function openModal(title, bodyHtml) {
    mTitle.textContent = title; mBody.innerHTML = bodyHtml;
    overlay.hidden = false; document.body.style.overflow = 'hidden';
  }
  function closeModal() { overlay.hidden = true; document.body.style.overflow = ''; }
  if (mOk) mOk.addEventListener('click', closeModal);
  var mClose = $('#modal-close');
  if (mClose) mClose.addEventListener('click', closeModal);
  if (overlay) overlay.addEventListener('click', function (e) { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && overlay && !overlay.hidden) closeModal(); });

  var POLICIES = {
    privacy: ['Chính sách bảo mật', 'Chúng tôi chỉ dùng thông tin bạn để lại trong form để liên hệ xác nhận đơn (bản demo: không gửi đi đâu, không lưu trữ). Bạn có thể yêu cầu xóa thông tin bất cứ lúc nào qua hotline 0399xxxxxx.'],
    terms: ['Điều khoản sử dụng', 'Nội dung trang là bản demo minh họa. Giá và món có thể thay đổi theo ngày. Đơn đặt qua form là bản demo — không tạo đơn thật, không thu tiền.']
  };
  $$('[data-modal]').forEach(function (b) {
    b.addEventListener('click', function () {
      var p = POLICIES[b.getAttribute('data-modal')];
      if (p) openModal(p[0], '<p>' + p[1] + '</p>');
    });
  });

  /* Chi tiết dịch vụ */
  $$('[data-detail]').forEach(function (b) {
    b.addEventListener('click', function () {
      var parts = b.getAttribute('data-detail').split('|');
      openModal(parts[0], '<p>' + parts[1] + '</p><p class="modal-price">' + (parts[2] || '') + '</p>');
    });
  });

  /* Icon mạng xã hội -> toast */
  $$('[data-social]').forEach(function (b) {
    b.addEventListener('click', function () { toast('Trang ' + b.getAttribute('data-social') + ' của chúng tôi (bản demo).'); });
  });

  /* Menu mobile */
  var ham = $('#hamburger-btn'), nav = $('#main-nav');
  if (ham && nav) ham.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    ham.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  $$('.nav-link').forEach(function (a) { a.addEventListener('click', function () { if (nav) nav.classList.remove('open'); }); });

  /* FAQ */
  $$('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var wasOpen = item.classList.contains('open');
      $$('.faq-item.open').forEach(function (i) { i.classList.remove('open'); i.querySelector('.faq-q').setAttribute('aria-expanded', 'false'); });
      if (!wasOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* Lọc + tìm kiếm bảng giá */
  var searchInput = $('#menu-search'), emptyMsg = $('#menu-empty');
  var currentFilter = 'all';
  function applyMenuFilter() {
    var q = (searchInput ? searchInput.value : '').trim().toLowerCase();
    var visible = 0;
    $$('.menu-table tbody tr').forEach(function (row) {
      var okFilter = currentFilter === 'all' || row.getAttribute('data-category') === currentFilter;
      var okSearch = !q || row.textContent.toLowerCase().indexOf(q) !== -1;
      var show = okFilter && okSearch;
      row.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    if (emptyMsg) emptyMsg.hidden = visible !== 0;
  }
  $$('.filter-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      $$('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      currentFilter = btn.getAttribute('data-filter');
      applyMenuFilter();
    });
  });
  if (searchInput) searchInput.addEventListener('input', applyMenuFilter);
  $$('[data-filter-link]').forEach(function (a) {
    a.addEventListener('click', function () {
      var f = a.getAttribute('data-filter-link');
      var btn = $('.filter-btn[data-filter="' + f + '"]');
      if (btn) btn.click();
    });
  });

  /* Bộ đếm */
  function animateCounter(el) {
    var target = parseFloat(el.getAttribute('data-target'));
    var dec = parseInt(el.getAttribute('data-decimal') || '0', 10);
    var start = null, dur = 1400;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var val = target * (1 - Math.pow(1 - p, 3));
      el.textContent = dec ? val.toFixed(dec) : Math.round(val).toLocaleString('vi-VN');
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = dec ? target.toFixed(dec) : target.toLocaleString('vi-VN');
    }
    requestAnimationFrame(step);
  }
  var counterObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { animateCounter(e.target); counterObs.unobserve(e.target); }
    });
  }, { threshold: 0.5 });
  $$('.counter').forEach(function (el) { counterObs.observe(el); });

  /* Hiện dần khi cuộn */
  var revealObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); } });
  }, { threshold: 0.08 });
  $$('.reveal').forEach(function (el) { revealObs.observe(el); });

  /* Về đầu trang */
  var toTop = $('#back-to-top');
  window.addEventListener('scroll', function () {
    if (toTop) toTop.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });
  if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* Kiểm tra form */
  function setErr(input, errEl, msg) {
    if (errEl) errEl.textContent = msg || '';
    if (input) input.classList.toggle('invalid', !!msg);
    return !msg;
  }
  function validPhone(v) { return /^0\d{9}$/.test(v.replace(/[\s.]/g, '')); }
  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

  function validateForm(form) {
    var ok = true;
    var chipGroup = form.querySelector('.chip-group');
    if (chipGroup && form.querySelectorAll('.chip.selected').length === 0) {
      toast('Vui lòng chọn ít nhất 1 loại hải sản.');
      return false;
    }
    var name = form.querySelector('[name="name"]');
    var phone = form.querySelector('[name="phone"]');
    var email = form.querySelector('[name="email"]');
    var date = form.querySelector('[name="date"]');
    var time = form.querySelector('[name="time"]');
    var guests = form.querySelector('[name="guests"]');
    if (name) ok = setErr(name, $('#err-' + form.id + '-name') || form.querySelector('[data-err="name"]'), name.value.trim().length < 2 ? 'Vui lòng nhập họ tên (từ 2 ký tự).' : '') && ok;
    if (phone) ok = setErr(phone, $('#err-' + form.id + '-phone') || form.querySelector('[data-err="phone"]'), !validPhone(phone.value.trim()) ? 'Số điện thoại phải có 10 số, bắt đầu bằng 0 (VD: 0399xxxxxx).' : '') && ok;
    if (email) ok = setErr(email, form.querySelector('[data-err="email"]'), !validEmail(email.value.trim()) ? 'Email chưa đúng định dạng (VD: an@xxxxxx).' : '') && ok;
    if (date) ok = setErr(date, form.querySelector('[data-err="date"]'), !date.value ? 'Vui lòng chọn ngày.' : '') && ok;
    if (time) ok = setErr(time, form.querySelector('[data-err="time"]'), !time.value ? 'Vui lòng chọn giờ.' : '') && ok;
    if (guests) ok = setErr(guests, form.querySelector('[data-err="guests"]'), !guests.value ? 'Vui lòng chọn số người.' : '') && ok;
    return ok;
  }

  function showSuccess(form, template) {
    var box = form.querySelector('.form-success');
    var name = (form.querySelector('[name="name"]') || {}).value || '';
    var email = (form.querySelector('[name="email"]') || {}).value || '';
    if (box) {
      box.innerHTML = '✅ <strong>' + template.split('{name}')[0] + '</strong>' + (template.indexOf('{name}') !== -1 ? (name || email) + template.split('{name}')[1] : '');
      box.hidden = false;
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    form.reset();
    var chips = $$('.chip.selected', form);
    chips.forEach(function (c) { c.classList.remove('selected'); });
    var out = form.querySelector('.range-output');
    if (out) out.textContent = '1 suất';
  }

  /* Form đặt lịch chính */
  var bookingForm = $('#booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateForm(bookingForm)) { toast('Vui lòng kiểm tra lại thông tin.'); return; }
      showSuccess(bookingForm, bookingForm.getAttribute('data-success') || 'Đặt thành công (demo)! Cảm ơn {name}.');
      toast('Đã nhận yêu cầu của bạn (bản demo).');
    });
  }

  /* Form trong hero (quán trà / kem) dùng chung id booking-form nên đã xử lý ở trên */

  /* Form inline (sinh tố): chỉ cần email */
  var inlineForm = $('#inline-form');
  if (inlineForm) {
    inlineForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = inlineForm.querySelector('[name="email"]');
      var err = inlineForm.parentElement.querySelector('[data-err="email"]');
      if (!validEmail(email.value.trim())) { setErr(email, err, 'Email chưa đúng định dạng (VD: an@xxxxxx).'); return; }
      setErr(email, err, '');
      var okBox = $('#inline-success');
      if (okBox) { okBox.hidden = false; okBox.textContent = '✅ Đã đăng ký! Thực đơn sức khỏe 7 ngày sẽ gửi tới ' + email.value.trim() + ' (bản demo).'; }
      toast('Đăng ký nhận thực đơn thành công (bản demo).');
      inlineForm.reset();
    });
  }

  /* Chip chọn hải sản */
  var chipWrap = $('.chip-group');
  if (chipWrap) {
    $$('.chip', chipWrap).forEach(function (chip) {
      chip.addEventListener('click', function () {
        chip.classList.toggle('selected');
        var sel = $$('.chip.selected', chipWrap).map(function (c) { return c.textContent.trim(); });
        var hidden = $('#chip-selection');
        if (hidden) hidden.value = sel.join(', ');
        var hint = $('.chip-hint');
        if (hint) hint.textContent = sel.length ? 'Đã chọn: ' + sel.join(', ') : 'Chạm để chọn hải sản bạn muốn (chọn ít nhất 1 loại).';
      });
    });
  }

  /* Form nhiều bước (lẩu nướng) */
  var wizard = $('#wizard-form');
  if (wizard) {
    var panels = $$('.wizard-panel', wizard);
    var bars = $$('.wizard-progress .bar', wizard);
    var stepLabel = $('.wizard-step-label', wizard);
    var cur = 0;
    var labels = ['Bước 1/3 — Chọn loại', 'Bước 2/3 — Chọn thời gian', 'Bước 3/3 — Thông tin liên hệ'];
    function showStep(i) {
      cur = i;
      panels.forEach(function (p, idx) { p.classList.toggle('active', idx === i); });
      bars.forEach(function (b, idx) { b.classList.toggle('done', idx < i); b.classList.toggle('now', idx === i); });
      if (stepLabel) stepLabel.textContent = labels[i];
    }
    $$('[data-wizard-next]', wizard).forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (cur === 0) {
          if (!wizard.querySelector('[name="kind"]:checked')) { toast('Vui lòng chọn lẩu hoặc nướng.'); return; }
        }
        if (cur === 1) {
          var d = wizard.querySelector('[name="date"]'), t = wizard.querySelector('[name="time"]'), g = wizard.querySelector('[name="guests"]');
          if (!d.value || !t.value || !g.value) { toast('Vui lòng chọn đủ ngày, giờ và số người.'); return; }
        }
        showStep(Math.min(cur + 1, panels.length - 1));
      });
    });
    $$('[data-wizard-prev]', wizard).forEach(function (btn) {
      btn.addEventListener('click', function () { showStep(Math.max(cur - 1, 0)); });
    });
    wizard.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateForm(wizard)) { toast('Vui lòng kiểm tra lại thông tin.'); return; }
      showSuccess(wizard, wizard.getAttribute('data-success') || 'Đặt bàn thành công (demo)! Cảm ơn {name}.');
      toast('Đã nhận yêu cầu đặt bàn (bản demo).');
      showStep(0);
    });
    showStep(0);
  }

  /* Form mở bằng modal (rượu vang) */
  var bookingModal = $('#booking-modal');
  var bookingModalForm = $('#booking-modal-form');
  $$('[data-open-booking]').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.preventDefault();
      if (bookingModal) { bookingModal.hidden = false; document.body.style.overflow = 'hidden'; }
    });
  });
  var bmClose = $('#booking-modal-close');
  if (bmClose) bmClose.addEventListener('click', function () { bookingModal.hidden = true; document.body.style.overflow = ''; });
  if (bookingModal) bookingModal.addEventListener('click', function (e) { if (e.target === bookingModal) { bookingModal.hidden = true; document.body.style.overflow = ''; } });
  if (bookingModalForm) {
    bookingModalForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateForm(bookingModalForm)) { toast('Vui lòng kiểm tra lại thông tin.'); return; }
      bookingModal.hidden = true; document.body.style.overflow = '';
      bookingModalForm.reset();
      toast('Đã gửi yêu cầu tư vấn (bản demo).');
    });
  }

  /* Đặt món từ bảng giá -> điền sẵn vào form */
  $$('.btn-order').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var dish = btn.getAttribute('data-dish'), price = btn.getAttribute('data-price');
      var target = $('#booking-form') || $('#booking-modal-form');
      if (!target) return;
      var note = target.querySelector('[name="note"]');
      if (note) note.value = 'Đặt món: ' + dish + ' — ' + price;
      if (target.id === 'booking-modal-form') {
        var m = $('#booking-modal');
        if (m) { m.hidden = false; document.body.style.overflow = 'hidden'; }
      } else {
        var anchor = $('#booking');
        if (anchor) anchor.scrollIntoView({ behavior: 'smooth' });
      }
      toast('Đã chọn "' + dish + '" — điền nốt thông tin để hoàn tất.');
    });
  });

  /* Điền sẵn dịch vụ vào form */
  $$('[data-prefill]').forEach(function (a) {
    a.addEventListener('click', function () {
      var target = $('#booking-form') || $('#booking-modal-form');
      if (!target) return;
      var note = target.querySelector('[name="note"]');
      if (note) note.value = a.getAttribute('data-prefill');
    });
  });

  /* Slider số suất (cơm văn phòng) */
  var slider = $('#bk-servings');
  if (slider) {
    var out = $('#servings-output');
    slider.addEventListener('input', function () { if (out) out.textContent = slider.value + ' suất'; });
  }

  /* Timeline: đánh dấu bước đã xong khi form điền đủ */
  var tlForm = $('#booking-form');
  if (tlForm && $('.timeline')) {
    tlForm.addEventListener('input', function () {
      var name = tlForm.querySelector('[name="name"]');
      var phone = tlForm.querySelector('[name="phone"]');
      var items = $$('.timeline li');
      if (items[0]) items[0].classList.add('done');
      if (items[1] && name && name.value.trim().length >= 2 && phone && validPhone(phone.value.trim())) items[1].classList.add('done');
    });
    tlForm.addEventListener('submit', function () {
      var items = $$('.timeline li');
      if (items[2]) items[2].classList.add('done');
    });
  }
})();
