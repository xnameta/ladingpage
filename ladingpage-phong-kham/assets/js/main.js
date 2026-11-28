/* Phòng Khám Đa Khoa An Tâm — main.js
   Tính năng: menu mobile, FAQ, lọc + tìm kiếm bảng giá, bộ đếm số liệu,
   modal chi tiết dịch vụ / hồ sơ bác sĩ / chính sách / xem ảnh lớn,
   điền sẵn form đặt lịch, kiểm tra form đặt lịch, toast, quay lại đầu trang. */
(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- Toast ---------- */
  var toastEl = $('#toast');
  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 3200);
  }

  /* ---------- Menu mobile ---------- */
  var navToggle = $('#nav-toggle');
  var mainNav = $('#main-nav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      var open = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.textContent = open ? '✕' : '☰';
    });
    $$('.nav-link', mainNav).forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.textContent = '☰';
      });
    });
  }

  /* ---------- Nav active theo mục đang xem ---------- */
  var navLinks = $$('.nav-link');
  var sections = navLinks.map(function (l) { return $(l.getAttribute('href')); }).filter(Boolean);
  function onScrollNav() {
    var pos = window.scrollY + 120;
    var current = sections[0];
    sections.forEach(function (sec) { if (sec.offsetTop <= pos) current = sec; });
    navLinks.forEach(function (l) {
      l.classList.toggle('active', current && l.getAttribute('href') === '#' + current.id);
    });
  }

  /* ---------- Nút quay lại đầu trang ---------- */
  var backTop = $('#back-to-top');
  function onScrollTop() {
    if (backTop) backTop.classList.toggle('show', window.scrollY > 500);
    onScrollNav();
  }
  window.addEventListener('scroll', onScrollTop, { passive: true });
  onScrollTop();
  if (backTop) backTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* ---------- Modal chung ---------- */
  var overlay = $('#modal-overlay');
  var modalTitle = $('#modal-title');
  var modalSub = $('#modal-sub');
  var modalBody = $('#modal-body');
  var modalActions = $('#modal-actions');
  var lastFocus = null;

  function openModal(title, sub, bodyHtml, actions) {
    lastFocus = document.activeElement;
    modalTitle.textContent = title;
    modalSub.textContent = sub || '';
    modalBody.innerHTML = bodyHtml || '';
    modalActions.innerHTML = '';
    (actions || []).forEach(function (a) {
      var btn = document.createElement('button');
      btn.className = 'btn ' + (a.style || 'btn-outline');
      btn.textContent = a.label;
      btn.addEventListener('click', a.onClick);
      modalActions.appendChild(btn);
    });
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
    var closeBtn = $('#modal-close');
    if (closeBtn) closeBtn.focus();
  }
  function closeModal() {
    overlay.classList.remove('show');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  var modalClose = $('#modal-close');
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (overlay) overlay.addEventListener('click', function (e) { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  /* ---------- Điền sẵn form đặt lịch ---------- */
  var bookingForm = $('#booking-form');
  function prefillBooking(service, doctor, note) {
    var serviceSel = $('#bk-service');
    var doctorSel = $('#bk-doctor');
    var noteEl = $('#bk-note');
    if (serviceSel && service) serviceSel.value = service;
    if (doctorSel && doctor) doctorSel.value = doctor;
    if (noteEl && note) noteEl.value = note;
    var booking = $('#booking');
    if (booking) booking.scrollIntoView({ behavior: 'smooth' });
    var nameInput = $('#bk-name');
    if (nameInput) setTimeout(function () { nameInput.focus({ preventScroll: true }); }, 600);
  }

  /* ---------- Modal chi tiết dịch vụ ---------- */
  $$('.service-link').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var name = btn.getAttribute('data-service');
      var price = btn.getAttribute('data-price');
      var desc = btn.getAttribute('data-desc');
      var includes = (btn.getAttribute('data-includes') || '').split('|');
      var listHtml = '<ul>' + includes.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>';
      openModal(name, 'Giá từ ' + price, '<p>' + desc + '</p>' + listHtml +
        '<p class="modal-price">Giá từ ' + price + ' / lần</p>' +
        '<p>Giá đã bao gồm khám và tư vấn. Xét nghiệm hoặc chụp chiếu phát sinh sẽ được báo giá trước.</p>',
        [
          { label: 'Đặt lịch dịch vụ này', style: 'btn-primary', onClick: function () { closeModal(); prefillBooking(name); showToast('Đã chọn "' + name + '" — vui lòng điền thông tin đặt lịch.'); } },
          { label: 'Đóng', style: 'btn-ghost', onClick: closeModal }
        ]);
    });
  });

  /* ---------- Hồ sơ bác sĩ ---------- */
  var doctorProfiles = {
    'BS.CKII. Trần Minh Đức': { spec: 'Trưởng khoa Nội tổng quát · 22 năm kinh nghiệm', body: '<p>Tốt nghiệp Đại học Y Hà Nội, từng công tác 15 năm tại Bệnh viện Đa khoa tỉnh. Chuyên khám tổng quát, quản lý bệnh mạn tính: tăng huyết áp, tiểu đường, mỡ máu.</p><ul><li>Chứng chỉ chuyên khoa II — Nội khoa</li><li>Thành viên Hội Nội khoa Việt Nam</li><li>Lịch khám: Thứ 2 – Thứ 7, 7:00 – 11:30</li></ul>' },
    'ThS.BS. Nguyễn Thu Hà': { spec: 'Khoa Nhi · 16 năm kinh nghiệm', body: '<p>Thạc sĩ Nhi khoa, Đại học Y Hà Nội. Khám nhi tổng quát, theo dõi tăng trưởng, tư vấn tiêm chủng và dinh dưỡng cho trẻ từ sơ sinh đến 15 tuổi.</p><ul><li>Thạc sĩ Nhi khoa</li><li>Chứng chỉ tiêm chủng an toàn</li><li>Lịch khám: Thứ 2 – Chủ nhật, 8:00 – 17:00</li></ul>' },
    'BS.CKI. Phạm Quốc Bảo': { spec: 'Khoa Tim mạch · 14 năm kinh nghiệm', body: '<p>Chuyên khoa I Tim mạch. Chuyên khám tim mạch, đọc điện tim, theo dõi huyết áp và tư vấn phòng ngừa đột quỵ, nhồi máu cơ tim.</p><ul><li>Chuyên khoa I — Tim mạch</li><li>Chứng chỉ siêu âm tim</li><li>Lịch khám: Thứ 2 – Thứ 6, 13:30 – 20:00</li></ul>' },
    'BS.CKI. Lê Phương Anh': { spec: 'Khoa Tai Mũi Họng · 12 năm kinh nghiệm', body: '<p>Chuyên khoa I Tai Mũi Họng. Nội soi tai mũi họng bằng ống mềm, điều trị viêm xoang, viêm tai giữa và các bệnh lý hô hấp trên.</p><ul><li>Chuyên khoa I — Tai Mũi Họng</li><li>Chứng chỉ nội soi tai mũi họng</li><li>Lịch khám: Thứ 3 – Chủ nhật, 7:00 – 17:00</li></ul>' }
  };
  $$('[data-doctor-profile]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var name = btn.getAttribute('data-doctor-profile');
      var p = doctorProfiles[name];
      if (!p) return;
      openModal(name, p.spec, p.body, [
        { label: 'Đặt lịch với bác sĩ', style: 'btn-primary', onClick: function () { closeModal(); prefillBooking(null, name); showToast('Đã chọn ' + name + ' — vui lòng điền thông tin đặt lịch.'); } },
        { label: 'Đóng', style: 'btn-ghost', onClick: closeModal }
      ]);
    });
  });

  /* ---------- Nút đặt lịch với bác sĩ / từ bảng giá / tái khám ---------- */
  $$('[data-doctor]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      prefillBooking(btn.getAttribute('data-service'), btn.getAttribute('data-doctor'));
      showToast('Đã chọn ' + btn.getAttribute('data-doctor') + ' — vui lòng điền thông tin đặt lịch.');
    });
  });
  $$('.price-book').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var service = btn.getAttribute('data-service');
      prefillBooking(service);
      showToast('Đã chọn "' + service + '" — vui lòng điền thông tin đặt lịch.');
    });
  });
  $$('[data-followup]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      prefillBooking(btn.getAttribute('data-service'), null, btn.getAttribute('data-followup'));
      showToast('Đã chọn "' + btn.getAttribute('data-followup') + '" — vui lòng chọn ngày tái khám.');
    });
  });
  $$('[data-remind]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      showToast('Đã ghi nhận! Chúng tôi sẽ nhắc bạn trước 1 ngày qua điện thoại: ' + btn.getAttribute('data-remind') + '.');
    });
  });

  /* ---------- Nút "Nhắc tôi gọi lại sau" ---------- */
  $$('[data-action="call-reminder"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      showToast('Đã ghi nhận! Phòng khám sẽ gọi lại cho bạn trong giờ làm việc (7:00 – 20:00).');
    });
  });

  /* ---------- Chính sách (footer) ---------- */
  var policies = {
    privacy: { title: 'Chính sách bảo mật', sub: 'Bảo vệ thông tin bệnh nhân', body: '<p>Phòng khám Đa khoa An Tâm cam kết bảo mật tuyệt đối hồ sơ sức khỏe và thông tin cá nhân của bệnh nhân.</p><ul><li>Thông tin khám chữa bệnh chỉ được chia sẻ khi có sự đồng ý của bệnh nhân hoặc theo yêu cầu của pháp luật.</li><li>Hồ sơ sức khỏe được lưu trữ an toàn, chỉ bác sĩ điều trị mới được xem.</li><li>Thông tin đặt lịch online chỉ dùng để liên hệ xác nhận, không dùng cho quảng cáo.</li></ul>' },
    terms: { title: 'Điều khoản sử dụng', sub: 'Khi sử dụng website này', body: '<p>Nội dung trên website chỉ mang tính tham khảo, không thay thế việc thăm khám trực tiếp với bác sĩ.</p><ul><li>Giá dịch vụ trên website là giá minh họa, giá thực tế được niêm yết tại phòng khám.</li><li>Đặt lịch online là đăng ký trước, phòng khám sẽ gọi xác nhận trước khi lịch có hiệu lực.</li><li>Vui lòng đến đúng giờ hẹn; đến trễ quá 15 phút có thể phải xếp lại lịch.</li></ul>' },
    refund: { title: 'Chính sách hoàn tiền', sub: 'Minh bạch và rõ ràng', body: '<p>Chúng tôi hoàn tiền đầy đủ trong các trường hợp sau:</p><ul><li>Hủy lịch khám trước giờ hẹn ít nhất 2 giờ.</li><li>Phòng khám không thể thực hiện dịch vụ đã đăng ký vì lý do kỹ thuật.</li><li>Dịch vụ chưa thực hiện nhưng đã thanh toán trước.</li></ul><p>Trường hợp đã khám hoặc đã làm xét nghiệm, chi phí sẽ không được hoàn lại.</p>' }
  };
  $$('[data-policy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var p = policies[btn.getAttribute('data-policy')];
      if (!p) return;
      openModal(p.title, p.sub, p.body, [{ label: 'Đã hiểu', style: 'btn-primary', onClick: closeModal }]);
    });
  });

  /* ---------- Xem ảnh lớn (thư viện) ---------- */
  $$('.gallery-item').forEach(function (item) {
    function openGallery() {
      var img = item.querySelector('img');
      var caption = item.getAttribute('data-caption') || '';
      openModal(caption, 'Không gian phòng khám An Tâm',
        '<img src="' + img.getAttribute('src') + '" alt="' + img.getAttribute('alt') + '" style="width:100%;border-radius:12px;">',
        [
          { label: 'Đặt lịch khám', style: 'btn-primary', onClick: function () { closeModal(); prefillBooking(null); } },
          { label: 'Đóng', style: 'btn-ghost', onClick: closeModal }
        ]);
    }
    item.addEventListener('click', openGallery);
    item.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openGallery(); } });
  });

  /* ---------- FAQ ---------- */
  $$('.faq-item').forEach(function (item) {
    var q = $('.faq-question', item);
    var a = $('.faq-answer', item);
    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      $$('.faq-item.open').forEach(function (other) {
        other.classList.remove('open');
        $('.faq-answer', other).style.maxHeight = null;
        $('.faq-question', other).setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
        q.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- Bảng giá: lọc + tìm kiếm ---------- */
  var searchInput = $('#pricing-search');
  var filterBtns = $$('.filter-btn');
  var rows = $$('#pricing-body tr');
  var emptyMsg = $('#pricing-empty');
  var currentFilter = 'all';
  function applyPricingFilter() {
    var query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    var visible = 0;
    rows.forEach(function (row) {
      var matchFilter = currentFilter === 'all' || row.getAttribute('data-category') === currentFilter;
      var name = (row.getAttribute('data-name') || '').toLowerCase();
      var text = row.textContent.toLowerCase();
      var matchSearch = !query || name.indexOf(query) !== -1 || text.indexOf(query) !== -1;
      var show = matchFilter && matchSearch;
      row.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    if (emptyMsg) emptyMsg.classList.toggle('show', visible === 0);
  }
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      currentFilter = btn.getAttribute('data-filter');
      applyPricingFilter();
    });
  });
  if (searchInput) searchInput.addEventListener('input', applyPricingFilter);

  /* ---------- Bộ đếm số liệu ---------- */
  var counters = $$('.counter');
  var countersDone = false;
  function animateCounters() {
    if (countersDone) return;
    countersDone = true;
    counters.forEach(function (el) {
      var target = parseInt(el.getAttribute('data-target'), 10) || 0;
      var start = null;
      var duration = 1600;
      function step(ts) {
        if (!start) start = ts;
        var progress = Math.min((ts - start) / duration, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - progress, 3)));
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target;
      }
      requestAnimationFrame(step);
    });
  }
  var countersWrap = $('.counters');
  if (countersWrap && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { if (entry.isIntersecting) { animateCounters(); observer.disconnect(); } });
    }, { threshold: 0.3 });
    observer.observe(countersWrap);
  } else {
    animateCounters();
  }

  /* ---------- Form đặt lịch: kiểm tra ---------- */
  function setError(input, errEl, invalid) {
    if (!input || !errEl) return;
    input.classList.toggle('invalid', invalid);
    errEl.classList.toggle('show', invalid);
    return !invalid;
  }
  if (bookingForm) {
    var nameInput = $('#bk-name');
    var phoneInput = $('#bk-phone');
    var serviceSel = $('#bk-service');
    var dateInput = $('#bk-date');
    var timeSel = $('#bk-time');
    var successBox = $('#form-success');
    // Ngày tối thiểu: hôm nay
    var today = new Date();
    var yyyy = today.getFullYear();
    var mm = String(today.getMonth() + 1).padStart(2, '0');
    var dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = yyyy + '-' + mm + '-' + dd;

    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      ok = setError(nameInput, $('#err-name'), nameInput.value.trim().length < 2) && ok;
      var phone = phoneInput.value.replace(/[\s.]/g, '');
      ok = setError(phoneInput, $('#err-phone'), !/^0\d{9}$/.test(phone)) && ok;
      ok = setError(serviceSel, $('#err-service'), !serviceSel.value) && ok;
      var dateVal = dateInput.value;
      var dateOk = !!dateVal && dateVal >= dateInput.min;
      ok = setError(dateInput, $('#err-date'), !dateOk) && ok;
      ok = setError(timeSel, $('#err-time'), !timeSel.value) && ok;
      if (!ok) {
        showToast('Vui lòng kiểm tra lại các ô tô đỏ trong form.');
        return;
      }
      var doctor = $('#bk-doctor').value;
      var dateText = dateVal.split('-').reverse().join('/');
      var msg = 'Đặt lịch thành công! Cảm ơn ' + nameInput.value.trim() +
        ' — phòng khám sẽ gọi xác nhận lịch ' + serviceSel.value +
        ' ngày ' + dateText + ' (' + timeSel.value + ')' +
        (doctor ? ' với ' + doctor : '') + ' trong 15 phút làm việc.';
      successBox.textContent = msg;
      successBox.classList.add('show');
      showToast('Đặt lịch thành công! Chúng tôi sẽ gọi xác nhận trong 15 phút.');
      bookingForm.reset();
      successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    // Xóa lỗi khi người dùng sửa lại
    [nameInput, phoneInput, serviceSel, dateInput, timeSel].forEach(function (el) {
      if (!el) return;
      el.addEventListener('input', function () { el.classList.remove('invalid'); });
      el.addEventListener('change', function () { el.classList.remove('invalid'); });
    });
  }
})();
