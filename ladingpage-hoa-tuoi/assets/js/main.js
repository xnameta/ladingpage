/* ==========================================================================
   MỘC LAN — SHOP HOA TƯƠI
   JavaScript thuần: menu mobile, parallax hero, hiện khi cuộn, bộ đếm,
   lọc + tìm kiếm bảng giá, điền sẵn form đặt hoa, FAQ, modal, toast.
   ========================================================================== */
(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- Toast ---------- */
  var toastTimer = null;
  function showToast(message) {
    var toast = $('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 3200);
  }

  /* ---------- Modal ---------- */
  var modal = $('#demo-modal');
  var modalTitle = $('#modal-title');
  var modalBody = $('#modal-body');
  var lastFocused = null;

  function openModal(title, body) {
    if (!modal) return;
    lastFocused = document.activeElement;
    modalTitle.textContent = title;
    modalBody.textContent = body;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    var confirmBtn = $('#modal-confirm-btn');
    if (confirmBtn) confirmBtn.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  var closeBtn = $('#modal-close-btn');
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  var confirmBtn = $('#modal-confirm-btn');
  if (confirmBtn) confirmBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });

  var DEMO_TEXTS = {
    privacy: {
      title: 'Chính sách bảo mật',
      body: 'Mộc Lan chỉ dùng họ tên, số điện thoại và địa chỉ giao hoa của bạn để xác nhận và giao đơn hàng. Chúng tôi không chia sẻ thông tin của bạn cho bên thứ ba và không lưu trữ thông tin thanh toán.\n\nĐây là bản Demo — nội dung chỉ mang tính minh họa.'
    },
    terms: {
      title: 'Điều khoản dịch vụ',
      body: 'Hoa được giao trong 2 giờ nội thành sau khi xác nhận đơn. Hoa héo trong 3 ngày đầu được đổi mới miễn phí. Hủy hoặc đổi đơn miễn phí trước giờ giao 2 tiếng.\n\nĐây là bản Demo — nội dung chỉ mang tính minh họa.'
    },
    facebook: {
      title: 'Facebook — Mộc Lan',
      body: 'Trang Facebook của Mộc Lan sẽ hiển thị các mẫu hoa mới nhất theo mùa và chương trình ưu đãi hằng tuần.\n\nĐây là bản Demo — liên kết chưa trỏ tới trang thật.'
    },
    instagram: {
      title: 'Instagram — Mộc Lan',
      body: 'Instagram của Mộc Lan chia sẻ ảnh các bó hoa vừa giao và hậu trường cắm hoa mỗi sáng.\n\nĐây là bản Demo — liên kết chưa trỏ tới trang thật.'
    },
    zalo: {
      title: 'Zalo — Mộc Lan',
      body: 'Nhắn Zalo cho Mộc Lan để đặt hoa nhanh, gửi ảnh mẫu hoa bạn thích và nhận báo giá trong vài phút.\n\nĐây là bản Demo — liên kết chưa trỏ tới tài khoản thật.'
    },
    tiktok: {
      title: 'TikTok — Mộc Lan',
      body: 'Kênh TikTok của Mộc Lan đăng video cắm hoa, gói quà và các mẹo chăm hoa tươi lâu.\n\nĐây là bản Demo — liên kết chưa trỏ tới kênh thật.'
    }
  };

  $$('[data-demo-action]').forEach(function (el) {
    el.addEventListener('click', function () {
      var info = DEMO_TEXTS[el.getAttribute('data-demo-action')];
      if (info) openModal(info.title, info.body);
    });
  });

  /* ---------- Menu mobile ---------- */
  var hamburger = $('#hamburger-btn');
  var mainNav = $('#main-nav');
  if (hamburger && mainNav) {
    hamburger.addEventListener('click', function () {
      var open = mainNav.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
      hamburger.setAttribute('aria-label', open ? 'Đóng menu điều hướng' : 'Mở menu điều hướng');
    });
    $$('.nav-link, .nav-mobile-actions a', mainNav).forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Header đổ bóng khi cuộn + Parallax hero ---------- */
  var header = $('#site-header');
  var heroMedia = $('.hero-media');
  var heroPhoto = $('#hero-photo');
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('scrolled', y > 10);
    if (heroMedia && y < window.innerHeight * 1.2) {
      heroMedia.style.transform = 'translateY(' + (y * 0.28) + 'px)';
    }
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });
  onScroll();

  /* ---------- Hiện dần khi cuộn ---------- */
  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---------- Bộ đếm số liệu ---------- */
  function formatNumber(n) {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-counter'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    if (isNaN(target)) return;
    var duration = 1600;
    var start = null;
    function step(timestamp) {
      if (!start) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = Math.round(target * eased);
      el.textContent = formatNumber(value) + suffix;
      if (progress < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }

  var counterEls = $$('[data-counter]');
  if ('IntersectionObserver' in window) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counterEls.forEach(function (el) { counterObserver.observe(el); });
  } else {
    counterEls.forEach(animateCounter);
  }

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
      filterTabs.forEach(function (t) {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      currentFilter = tab.getAttribute('data-filter');
      applyPricingFilter();
    });
  });

  if (searchInput) searchInput.addEventListener('input', applyPricingFilter);

  /* ---------- Nút "Xem giá" ở thẻ dịch vụ: lọc bảng giá theo loại ---------- */
  $$('[data-explore-service]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var category = btn.getAttribute('data-explore-service');
      var targetTab = $('.filter-tab[data-filter="' + category + '"]');
      if (targetTab) targetTab.click();
      var pricingSection = $('#pricing');
      if (pricingSection) pricingSection.scrollIntoView({ behavior: 'smooth' });
      showToast('Đang hiển thị các mẫu: ' + category);
    });
  });

  /* ---------- Điền sẵn form đặt hoa ---------- */
  var bookingForm = $('#booking-form');
  var serviceSelect = $('#booking-service');
  var noteField = $('#booking-note');

  function prefillBooking(serviceName, noteText) {
    if (serviceSelect && serviceName) {
      var option = $$('option', serviceSelect).find(function (o) { return o.value === serviceName || o.textContent === serviceName; });
      if (option) {
        serviceSelect.value = option.value;
      } else {
        var opt = document.createElement('option');
        opt.value = serviceName;
        opt.textContent = serviceName;
        opt.selected = true;
        serviceSelect.appendChild(opt);
      }
    }
    if (noteField && noteText) {
      noteField.value = noteField.value ? noteField.value + '\n' + noteText : noteText;
    }
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
      bookingForm.classList.remove('form-highlight');
      void bookingForm.offsetWidth;
      bookingForm.classList.add('form-highlight');
    }
  }

  $$('[data-service-name]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var name = btn.getAttribute('data-service-name');
      prefillBooking(name, '');
      showToast('Đã chọn "' + name + '" — điền thông tin để đặt hoa nhé!');
    });
  });

  $$('[data-book-service]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var name = btn.getAttribute('data-book-service');
      prefillBooking(name, '');
      showToast('Đã chọn "' + name + '" — điền thông tin để đặt hoa nhé!');
    });
  });

  $$('[data-wrap-name]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var wrap = btn.getAttribute('data-wrap-name');
      prefillBooking('', 'Gói quà: ' + wrap);
      showToast('Đã chọn gói "' + wrap + '" — ghi chú đã thêm vào phiếu đặt hoa.');
    });
  });

  /* ---------- Gallery: bấm vào ảnh xem chú thích ---------- */
  $$('.gallery-item').forEach(function (item) {
    item.addEventListener('click', function () {
      var caption = $('figcaption', item);
      var img = $('img', item);
      var text = caption ? caption.textContent : '';
      openModal(text || 'Bộ sưu tập Mộc Lan', 'Ảnh: ' + (img ? img.getAttribute('alt') : text) + '\n\nBấm "Đặt hoa ngay" để đặt mẫu hoa tương tự — shop sẽ cắm theo yêu cầu của bạn.');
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
        var q = $('.faq-question', other);
        var a = $('.faq-answer', other);
        if (q) q.setAttribute('aria-expanded', 'false');
        if (a) a.hidden = true;
      });
      if (!isOpen) {
        item.classList.add('open');
        question.setAttribute('aria-expanded', 'true');
        answer.hidden = false;
      }
    });
  });

  /* ---------- Form đặt hoa: kiểm tra + gửi demo ---------- */
  var errorBox = $('#booking-error');
  var nameInput = $('#booking-name');
  var phoneInput = $('#booking-phone');

  function showFormError(message) {
    if (!errorBox) return;
    errorBox.textContent = message;
    errorBox.classList.remove('hidden');
  }

  function clearFormError() {
    if (!errorBox) return;
    errorBox.textContent = '';
    errorBox.classList.add('hidden');
  }

  function validPhone(phone) {
    var cleaned = phone.replace(/[\s.]/g, '');
    return /^(0|\+84)(3|5|7|8|9)\d{8}$/.test(cleaned);
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearFormError();
      [nameInput, phoneInput, serviceSelect].forEach(function (el) {
        if (el) el.classList.remove('invalid');
      });

      var name = nameInput ? nameInput.value.trim() : '';
      var phone = phoneInput ? phoneInput.value.trim() : '';
      var service = serviceSelect ? serviceSelect.value : '';

      if (name.length < 2) {
        if (nameInput) nameInput.classList.add('invalid');
        showFormError('Vui lòng nhập họ tên đầy đủ của bạn.');
        if (nameInput) nameInput.focus();
        return;
      }
      if (!validPhone(phone)) {
        if (phoneInput) phoneInput.classList.add('invalid');
        showFormError('Số điện thoại chưa đúng — vui lòng nhập số Việt Nam 10 chữ số, bắt đầu bằng 0 (ví dụ: 0399xxxxxx).');
        if (phoneInput) phoneInput.focus();
        return;
      }
      if (!service) {
        if (serviceSelect) serviceSelect.classList.add('invalid');
        showFormError('Vui lòng chọn một mẫu hoa.');
        if (serviceSelect) serviceSelect.focus();
        return;
      }

      var dateInput = $('#booking-date');
      var timeSelect = $('#booking-time');
      var addressInput = $('#booking-address');
      var summary = 'Cảm ơn ' + name + ' đã đặt hoa tại Mộc Lan!\n\n'
        + 'Mẫu hoa: ' + service + '\n'
        + 'Số điện thoại: ' + phone + '\n'
        + (addressInput && addressInput.value.trim() ? 'Địa chỉ giao: ' + addressInput.value.trim() + '\n' : '')
        + (dateInput && dateInput.value ? 'Ngày giao: ' + dateInput.value + '\n' : '')
        + (timeSelect && timeSelect.value ? 'Khung giờ: ' + timeSelect.value + '\n' : '')
        + '\nNhân viên sẽ gọi xác nhận trong 15 phút (8:00–20:00).\n\nĐây là bản Demo — đơn hàng chưa được gửi đi thật.';
      openModal('Đặt hoa thành công!', summary);
      showToast('Đã nhận đơn đặt hoa của ' + name + ' — cảm ơn bạn!');
      bookingForm.reset();
    });
  }

  /* ---------- Nút quay lại đầu trang ---------- */
  var backToTop = $('#back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      backToTop.classList.toggle('visible', (window.scrollY || 0) > 600);
    }, { passive: true });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Đánh dấu nav theo mục đang xem ---------- */
  var navLinks = $$('.nav-link');
  var sections = navLinks
    .map(function (link) { return $(link.getAttribute('href')); })
    .filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        navLinks.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === id);
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (sec) { navObserver.observe(sec); });
  }
})();
