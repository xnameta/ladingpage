// An Cư Land — main.js (JavaScript thuần, không framework)
// Chức năng: menu mobile, header khi cuộn, hiệu ứng hiện dần (reveal),
// bộ đếm thống kê, lọc + tìm kiếm bất động sản, FAQ accordion,
// form tư vấn demo, modal demo, nút về đầu trang.

(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  // ---------- 1. Menu mobile (hamburger) ----------
  var hamburger = $('#hamburger-btn');
  var mainNav = $('#main-nav');
  if (hamburger && mainNav) {
    hamburger.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('open');
      hamburger.classList.toggle('active', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      hamburger.setAttribute('aria-label', isOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng');
    });
    // Bấm link trong menu mobile thì đóng menu
    $$('.nav-link', mainNav).forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------- 2. Header đổi bóng khi cuộn + nút về đầu trang ----------
  var header = $('#site-header');
  var backToTop = $('#back-to-top');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('scrolled', y > 10);
    if (backToTop) backToTop.classList.toggle('show', y > 400);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---------- 3. Hiệu ứng hiện dần khi cuộn (IntersectionObserver) ----------
  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  // ---------- 4. Bộ đếm thống kê ----------
  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-counter'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    if (isNaN(target)) return;
    var duration = 1400;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      // Làm tròn mượt (ease-out)
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString('vi-VN') + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = $$('.stat-value[data-counter]');
  if ('IntersectionObserver' in window) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { counterObserver.observe(el); });
  } else {
    counters.forEach(animateCounter);
  }

  // ---------- 5. Lọc + tìm kiếm bất động sản ----------
  var listingCards = $$('.listing-card');
  var emptyState = $('#listings-empty');
  var searchInput = $('#listing-search');
  var activeFilter = 'all';

  function applyListingFilter() {
    var q = searchInput ? searchInput.value.trim().toLowerCase() : '';
    var visible = 0;
    listingCards.forEach(function (card) {
      var typeOk = activeFilter === 'all' || card.getAttribute('data-type') === activeFilter;
      var haystack = (card.getAttribute('data-search') || '') + ' ' + card.textContent.toLowerCase();
      var searchOk = !q || haystack.toLowerCase().indexOf(q) !== -1;
      var show = typeOk && searchOk;
      card.classList.toggle('hidden', !show);
      if (show) visible += 1;
    });
    if (emptyState) emptyState.classList.toggle('hidden', visible !== 0);
  }

  $$('.filter-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      $$('.filter-tab').forEach(function (t) {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      activeFilter = tab.getAttribute('data-filter') || 'all';
      applyListingFilter();
    });
  });
  if (searchInput) searchInput.addEventListener('input', applyListingFilter);

  // ---------- 6. FAQ accordion ----------
  $$('.faq-item').forEach(function (item) {
    var btn = $('.faq-question', item);
    var answer = $('.faq-answer', item);
    if (!btn || !answer) return;
    btn.addEventListener('click', function () {
      var isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
      answer.hidden = !isOpen;
    });
  });

  // ---------- 7. Modal demo (có thêm nút hành động phụ, ví dụ "Đăng ký tư vấn") ----------
  var modal = $('#demo-modal');
  var modalTitle = $('#modal-title');
  var modalBody = $('#modal-body');
  var modalActionBtn = $('#modal-action-btn');
  var modalActionHandler = null;

  function openModal(title, body, action) {
    if (!modal) return;
    if (modalTitle) modalTitle.textContent = title;
    if (modalBody) modalBody.textContent = body;
    if (modalActionBtn) {
      if (action && action.label) {
        modalActionBtn.textContent = action.label;
        modalActionBtn.hidden = false;
        modalActionHandler = action.onClick || null;
      } else {
        modalActionBtn.hidden = true;
        modalActionHandler = null;
      }
    }
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }
  var modalClose = $('#modal-close-btn');
  var modalConfirm = $('#modal-confirm-btn');
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalConfirm) modalConfirm.addEventListener('click', closeModal);
  if (modalActionBtn) {
    modalActionBtn.addEventListener('click', function () {
      var handler = modalActionHandler;
      closeModal();
      if (handler) handler();
    });
  }
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
  }

  // ---------- 7b. Điền sẵn form tư vấn rồi cuộn tới form (pattern dùng chung) ----------
  var form = $('#consult-form');
  var formSuccess = $('#form-success');
  function prefillConsultForm(need, note) {
    var needSelect = $('#need');
    var noteField = $('#note');
    if (need && needSelect) {
      var ok = $$('option', needSelect).some(function (o) { return o.value === need; });
      if (ok) needSelect.value = need;
    }
    if (note && noteField) noteField.value = note;
    var contact = $('#lien-he');
    if (contact) contact.scrollIntoView({ behavior: 'smooth' });
    var nameField = $('#fullname');
    if (nameField) setTimeout(function () { nameField.focus({ preventScroll: true }); }, 600);
  }

  // Nút "Tư vấn miễn phí" / "Gặp chuyên viên tư vấn" / "Nhận tư vấn ngay"
  // -> điền sẵn form tư vấn rồi cuộn tới form
  $$('[data-demo-action="consult"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      prefillConsultForm('', 'Tôi muốn được tư vấn miễn phí về bất động sản.');
    });
  });

  // Nút "Xem chi tiết" ở thẻ tin đăng -> modal chi tiết tin đó + nút đăng ký tư vấn tin đó
  $$('[data-listing-name]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var name = btn.getAttribute('data-listing-name') || '';
      var price = btn.getAttribute('data-listing-price') || '';
      var card = btn.closest('.listing-card');
      var type = card ? card.getAttribute('data-type') : '';
      var needMap = { 'can-ho': 'mua-can-ho', 'nha-pho': 'mua-nha-pho', 'dat-nen': 'mua-dat-nen', 'cho-thue': 'thue-nha' };
      var specsEl = card ? $('.listing-specs', card) : null;
      var locEl = card ? $('.listing-location', card) : null;
      var specs = specsEl ? specsEl.textContent : '';
      var loc = locEl ? locEl.textContent : '';
      openModal(
        name,
        'Giá tham khảo: ' + price + '. ' + loc + ' — ' + specs + '. Đây là bản demo — để xem nhà thực tế và nhận bảng giá chi tiết, bấm "Đăng ký tư vấn tin này" hoặc gọi hotline 0399xxxxxx.',
        {
          label: 'Đăng ký tư vấn tin này',
          onClick: function () {
            prefillConsultForm(needMap[type] || '', 'Tôi quan tâm tới tin đăng: ' + name + ' — giá ' + price + '. Xin gửi thêm thông tin và lịch xem nhà.');
          }
        }
      );
    });
  });

  // Nút "Tìm hiểu thêm" ở thẻ dịch vụ -> modal chi tiết dịch vụ + đăng ký tư vấn
  $$('[data-service-name]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var name = btn.getAttribute('data-service-name') || '';
      var desc = btn.getAttribute('data-service-desc') || '';
      var need = btn.getAttribute('data-service-need') || '';
      openModal(
        name,
        desc + ' Để lại thông tin, chuyên viên An Cư Land sẽ gọi lại trong 30 phút (giờ hành chính).',
        {
          label: 'Đăng ký tư vấn',
          onClick: function () {
            prefillConsultForm(need, 'Tôi muốn được tư vấn về dịch vụ: ' + name + '.');
          }
        }
      );
    });
  });

  // Link footer "Chính sách bảo mật" / "Điều khoản dịch vụ" -> modal nội dung demo ngắn
  var policyTexts = {
    privacy: ['Chính sách bảo mật (bản demo)', 'Bản demo: An Cư Land cam kết bảo mật tuyệt đối thông tin cá nhân của khách hàng, chỉ dùng để tư vấn và không chia sẻ cho bên thứ ba. Thay đoạn này bằng chính sách bảo mật thật của bạn trước khi dùng.'],
    terms: ['Điều khoản dịch vụ (bản demo)', 'Bản demo: Giá và thông tin bất động sản trên trang chỉ mang tính tham khảo và có thể thay đổi theo thị trường. Giao dịch chỉ hoàn tất khi hai bên ký hợp đồng tại phòng công chứng. Thay đoạn này bằng điều khoản thật của bạn trước khi dùng.']
  };
  $$('[data-policy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var t = policyTexts[btn.getAttribute('data-policy')];
      if (t) openModal(t[0], t[1]);
    });
  });

  // Icon mạng xã hội chưa có link thật -> modal hướng dẫn thay link
  $$('[data-social]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var name = btn.getAttribute('data-social') || 'mạng xã hội';
      openModal(
        'Thay link ' + name + ' của bạn tại đây',
        'Trang ' + name + ' của An Cư Land chưa được gắn link thật. Mở file index.html, tìm nút mạng xã hội trong footer và thay bằng địa chỉ trang ' + name + ' thật của bạn.'
      );
    });
  });

  // ---------- 8. Form tư vấn (demo, không gửi thật) ----------
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      // Kiểm tra hợp lệ bằng API sẵn có của trình duyệt
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      if (formSuccess) formSuccess.classList.remove('hidden');
      form.reset();
      if (formSuccess) formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  // ---------- 9. Đánh dấu link nav đang xem (scroll-spy đơn giản) ----------
  var navLinks = $$('.nav-link');
  var sections = navLinks
    .map(function (link) { return $(link.getAttribute('href')); })
    .filter(function (el) { return !!el; });
  function onScrollSpy() {
    var pos = (window.scrollY || 0) + 120;
    var current = sections[0];
    sections.forEach(function (sec) {
      if (sec.offsetTop <= pos) current = sec;
    });
    navLinks.forEach(function (link) {
      link.classList.toggle('active', current && link.getAttribute('href') === '#' + current.id);
    });
  }
  window.addEventListener('scroll', onScrollSpy, { passive: true });
  onScrollSpy();
})();
