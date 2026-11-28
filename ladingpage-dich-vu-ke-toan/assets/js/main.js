
/* Kế Toán Chuyên Nghiệp — main.js (JS thuần, không framework) */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var fmt = function (n) { return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "đ"; };

  var header = $("#site-header"), backTop = $("#back-to-top");
  function onScroll() {
    var y = window.scrollY || 0;
    if (header) header.classList.toggle("is-scrolled", y > 10);
    if (backTop) backTop.classList.toggle("is-visible", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (backTop) backTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  var menuToggle = $("#menu-toggle"), mainNav = $("#main-nav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      var open = mainNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
      menuToggle.textContent = open ? "✕" : "☰";
    });
    $$(".main-nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  var toast = $("#toast"), toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 3800);
  }

  var modal = $("#demo-modal"), modalTitle = $("#modal-title"), modalBody = $("#modal-body"),
      modalMedia = $("#modal-media"), modalImg = $("#modal-img"), modalCaption = $("#modal-caption"),
      modalBookBtn = $("#modal-book-btn"), modalConfirmBtn = $("#modal-confirm-btn");
  var modalBookService = null;
  function openModal(title, body, opts) {
    opts = opts || {};
    modalTitle.textContent = title;
    modalBody.textContent = body;
    if (opts.img) { modalImg.src = opts.img; modalImg.alt = opts.caption || title; modalMedia.hidden = false; }
    else { modalMedia.hidden = true; }
    if (opts.caption) { modalCaption.textContent = opts.caption; modalCaption.hidden = false; }
    else { modalCaption.hidden = true; }
    if (opts.bookService) { modalBookBtn.hidden = false; modalBookBtn.textContent = "Đặt " + opts.bookService; modalBookService = opts.bookService; }
    else { modalBookBtn.hidden = true; modalBookService = null; }
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeModal() { modal.hidden = true; document.body.style.overflow = ""; }
  if (modal) {
    $("#modal-close-btn").addEventListener("click", closeModal);
    modalConfirmBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeModal(); });
    modalBookBtn.addEventListener("click", function () { if (modalBookService) { closeModal(); prefillService(modalBookService); } });
  }

  /* Booking modal (form mở bằng modal) */
  var bookingModal = $("#booking-modal");
  function openBookingModal() {
    if (!bookingModal) return;
    bookingModal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeBookingModal() {
    if (!bookingModal) return;
    bookingModal.hidden = true;
    document.body.style.overflow = "";
  }
  if (bookingModal) {
    $("#booking-modal-close").addEventListener("click", closeBookingModal);
    bookingModal.addEventListener("click", function (e) { if (e.target === bookingModal) closeBookingModal(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !bookingModal.hidden) closeBookingModal(); });
  }
  $$("[data-open-booking]").forEach(function (b) { b.addEventListener("click", openBookingModal); });

  /* Bộ đếm số liệu */
  var counters = $$(".stat-num"), counted = false;
  function runCounters() {
    if (counted) return;
    counted = true;
    counters.forEach(function (el) {
      var target = parseInt(el.getAttribute("data-target"), 10) || 0;
      var suffix = el.getAttribute("data-suffix") || "";
      var start = null, dur = 1600;
      function tick(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var val = Math.round(target * (1 - Math.pow(1 - p, 3)));
        el.textContent = val.toLocaleString("vi-VN") + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }
  var statsEl = $(".stats");
  if (statsEl) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { runCounters(); io.disconnect(); }
      }, { threshold: 0.3 });
      io.observe(statsEl);
    } else { runCounters(); }
  }

  /* Vuốt dịch vụ ngang */
  var track = $("#svc-list");
  var prevBtn = $("#swipe-prev"), nextBtn = $("#swipe-next");
  if (track && prevBtn) {
    prevBtn.addEventListener("click", function () { track.scrollBy({ left: -360, behavior: "smooth" }); });
    nextBtn.addEventListener("click", function () { track.scrollBy({ left: 360, behavior: "smooth" }); });
  }

  /* Chi tiết dịch vụ */
  var SERVICE_DETAILS = {"0": {"name": "Kế toán trọn gói", "price": "1.500.000đ/tháng", "body": "Ghi sổ, lập chứng từ, báo cáo tài chính đầy đủ mỗi tháng cho doanh nghiệp của bạn.\n\n• Tư vấn miễn phí trước khi quyết định\n• Báo giá rõ ràng bằng văn bản\n• Giá minh họa cho bản demo — liên hệ để nhận báo giá chính xác."}, "1": {"name": "Kê khai & quyết toán thuế", "price": "900.000đ/tháng", "body": "Kê khai VAT, TNCN, TNDN đúng hạn; quyết toán thuế cuối năm không sai sót.\n\n• Tư vấn miễn phí trước khi quyết định\n• Báo giá rõ ràng bằng văn bản\n• Giá minh họa cho bản demo — liên hệ để nhận báo giá chính xác."}, "2": {"name": "Tư vấn tối ưu thuế", "price": "2.000.000đ/lần", "body": "Rà soát chi phí hợp lệ, tận dụng ưu đãi thuế để doanh nghiệp nộp thuế ít nhất hợp pháp.\n\n• Tư vấn miễn phí trước khi quyết định\n• Báo giá rõ ràng bằng văn bản\n• Giá minh họa cho bản demo — liên hệ để nhận báo giá chính xác."}, "3": {"name": "Thành lập doanh nghiệp", "price": "1.200.000đ/trọn gói", "body": "Đăng ký kinh doanh, con dấu, tài khoản ngân hàng & khai thuế ban đầu chỉ trong 3 ngày.\n\n• Tư vấn miễn phí trước khi quyết định\n• Báo giá rõ ràng bằng văn bản\n• Giá minh họa cho bản demo — liên hệ để nhận báo giá chính xác."}, "4": {"name": "Kiểm toán nội bộ", "price": "3.500.000đ/lần", "body": "Kiểm tra sổ sách, phát hiện rủi ro trước khi cơ quan thuế kiểm tra.\n\n• Tư vấn miễn phí trước khi quyết định\n• Báo giá rõ ràng bằng văn bản\n• Giá minh họa cho bản demo — liên hệ để nhận báo giá chính xác."}, "5": {"name": "Kế toán trưởng thuê ngoài", "price": "5.000.000đ/tháng", "body": "Kế toán trưởng kinh nghiệm 10+ năm, họp định kỳ & tư vấn tài chính cho ban lãnh đạo.\n\n• Tư vấn miễn phí trước khi quyết định\n• Báo giá rõ ràng bằng văn bản\n• Giá minh họa cho bản demo — liên hệ để nhận báo giá chính xác."}};
  $$("[data-service-detail]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var d = SERVICE_DETAILS[btn.getAttribute("data-service-detail")];
      if (!d) return;
      openModal(d.name + " — " + d.price, d.body, { bookService: d.name });
    });
  });

  /* Đặt dịch vụ: điền sẵn vào form */
  var serviceSelect = $("#booking-service");
  function prefillService(name) {
    var done = false;
    if (serviceSelect) {
      var opt = $$("#booking-service option").find(function (o) { return o.value === name; });
      if (opt) { serviceSelect.value = name; done = true; }
    }
    var note = $("#booking-note");
    if (!done && note) { note.value = "Tôi muốn đặt: " + name + (note.value ? "\n" + note.value : ""); }
    var form = $("#booking-form");
    if (form) {
      if (bookingModal && !bookingModal.hidden) { /* form đang mở trong modal */ }
      else if (bookingModal) { openBookingModal(); }
      else { document.getElementById("dat-phong").scrollIntoView({ behavior: "smooth" }); }
    }
    showToast(done ? ("Đã chọn " + name + " — điền thông tin để gửi yêu cầu.") : ("Đã ghi nhận " + name + " vào ghi chú — điền thông tin để gửi yêu cầu."));
    syncSidePhoto();
  }
  $$("[data-book-service]").forEach(function (btn) {
    btn.addEventListener("click", function () { prefillService(btn.getAttribute("data-book-service")); });
  });

  /* Bảng giá: lọc + tìm kiếm */
  var rows = $$("#price-table tbody tr"), searchInput = $("#price-search"), emptyMsg = $("#price-empty");
  var activeFilter = "all";
  function applyPriceFilter() {
    var q = (searchInput.value || "").trim().toLowerCase();
    var shown = 0;
    rows.forEach(function (r) {
      var okCat = activeFilter === "all" || r.getAttribute("data-cat") === activeFilter;
      var okQ = !q || r.textContent.toLowerCase().indexOf(q) !== -1;
      var show = okCat && okQ;
      r.style.display = show ? "" : "none";
      if (show) shown++;
    });
    if (emptyMsg) emptyMsg.hidden = shown !== 0;
  }
  $$(".filter-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      $$(".filter-btn").forEach(function (x) { x.classList.remove("is-active"); });
      b.classList.add("is-active");
      activeFilter = b.getAttribute("data-filter");
      applyPriceFilter();
    });
  });
  if (searchInput) searchInput.addEventListener("input", applyPriceFilter);

  /* FAQ */
  $$(".faq-item").forEach(function (item) {
    var q = $(".faq-q", item), a = $(".faq-a", item);
    q.addEventListener("click", function () {
      var open = item.classList.contains("is-open");
      $$(".faq-item.is-open").forEach(function (o) {
        o.classList.remove("is-open");
        $(".faq-a", o).style.maxHeight = "0px";
        $(".faq-q", o).setAttribute("aria-expanded", "false");
      });
      if (!open) {
        item.classList.add("is-open");
        a.style.maxHeight = a.scrollHeight + "px";
        q.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* Chip chọn dịch vụ */
  $$(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      $$(".chip").forEach(function (c) { c.classList.remove("is-active"); });
      chip.classList.add("is-active");
      var want = chip.getAttribute("data-chip");
      if (serviceSelect) {
        var opt = $$("#booking-service option").find(function (o) { return o.value.indexOf(want) !== -1 || want.indexOf(o.value.split(" ")[0]) !== -1; });
        if (opt) serviceSelect.value = opt.value;
      }
      showToast("Đã chọn: " + want);
    });
  });

  /* Form nhiều bước */
  var formSteps = $$(".form-step");
  function showStep(i) {
    formSteps.forEach(function (s, idx) { s.classList.toggle("is-active", idx === i); });
    $$(".progress-step").forEach(function (p, idx) { p.classList.toggle("is-active", idx <= i); });
  }
  function stepValid(i) {
    var bad = false;
    $$(".form-step")[i].querySelectorAll("input[required], select[required]").forEach(function (el) {
      var ok = (el.value || "").trim() !== "";
      el.classList.toggle("is-invalid", !ok);
      if (!ok) bad = true;
    });
    return !bad;
  }
  $$("[data-next-step]").forEach(function (b) {
    b.addEventListener("click", function () {
      var cur = formSteps.findIndex(function (s) { return s.classList.contains("is-active"); });
      if (cur < 0) cur = 0;
      if (!stepValid(cur)) { showToast("Vui lòng điền đủ thông tin ở bước này."); return; }
      showStep(Math.min(cur + 1, formSteps.length - 1));
    });
  });
  $$("[data-prev-step]").forEach(function (b) {
    b.addEventListener("click", function () {
      var cur = formSteps.findIndex(function (s) { return s.classList.contains("is-active"); });
      showStep(Math.max(cur - 1, 0));
    });
  });

  /* Form cạnh ảnh: đổi ảnh theo gói chọn */
  var bookingPhoto = $("#booking-photo"), bookingCaption = $("#booking-photo-caption");
  function syncSidePhoto() {
    if (!bookingPhoto || !serviceSelect || !serviceSelect.value) return;
    var idx = $$("#booking-service option").findIndex(function (o) { return o.value === serviceSelect.value; });
    if (idx > 0) {
      bookingPhoto.src = "assets/images/dich-vu-" + idx + ".jpg";
      if (bookingCaption) bookingCaption.textContent = "Ảnh mẫu: " + serviceSelect.value + " — đổi gói chụp để xem ảnh khác.";
    }
  }
  if (serviceSelect) serviceSelect.addEventListener("change", syncSidePhoto);

  /* Timeline: tick chọn bước dịch vụ */
  $$(".tl-step").forEach(function (step) {
    step.addEventListener("click", function () {
      var cb = $(".tl-check", step);
      cb.checked = !cb.checked;
      step.classList.toggle("is-checked", cb.checked);
    });
  });

  /* Thư viện ảnh (lightbox) */
  $$(".gallery-item").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openModal("Thư viện ảnh", "", { img: btn.getAttribute("data-gallery"), caption: btn.getAttribute("data-caption") });
    });
  });

  /* Các nút demo khác */
  var DEMO = {"cert": ["Chứng chỉ & đối tác", "Mẫu demo — nội dung minh họa.\n\nĐội ngũ 15 kế toán viên, 4 kế toán trưởng có chứng chỉ hành nghề. Đối tác: Tổng cục Thuế (hỗ trợ kê khai điện tử), các ngân hàng & công ty kiểm toán."], "privacy": ["Chính sách bảo mật", "Mẫu demo — nội dung minh họa.\n\nDữ liệu tài chính của bạn được lưu trữ mã hóa, chỉ kế toán viên phụ trách được xem. Chúng tôi không chia sẻ cho bên thứ ba dưới mọi hình thức."], "terms": ["Điều khoản dịch vụ", "Mẫu demo — nội dung minh họa.\n\n• Phí dịch vụ thu theo tháng, thanh toán trước ngày 5.\n• Hủy dịch vụ báo trước 30 ngày.\n• Trễ hạn kê khai do lỗi của chúng tôi: chúng tôi chịu phí phạt."], "facebook": ["Facebook — Kế Toán Chuyên Nghiệp", "Mẫu demo — chưa có trang Facebook thật.\n\nKhi dùng thật, thay nút này bằng link tới fanpage của bạn."], "instagram": ["Instagram — Kế Toán Chuyên Nghiệp", "Mẫu demo — chưa có trang Instagram thật.\n\nKhi dùng thật, thay nút này bằng link tới Instagram của bạn."], "zalo": ["Zalo — Kế Toán Chuyên Nghiệp", "Mẫu demo — chưa có Zalo thật.\n\nKhi dùng thật, thay nút này bằng link Zalo OA hoặc số điện thoại Zalo của bạn."]};
  $$("[data-demo-action]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var d = DEMO[btn.getAttribute("data-demo-action")];
      if (d) openModal(d[0], d[1]);
    });
  });

  /* Form đặt lịch */
  var form = $("#booking-form"), nameInput = $("#booking-name"), phoneInput = $("#booking-phone"),
      formError = $("#form-error");
  function setInvalid(el, bad) { if (el) el.classList.toggle("is-invalid", !!bad); return !bad; }
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (formError) formError.hidden = true;
      var ok = true;
      if (nameInput) ok = setInvalid(nameInput, (nameInput.value || "").trim().length < 2) && ok;
      var phone = phoneInput ? (phoneInput.value || "").replace(/[\s.]/g, "") : "";
      if (phoneInput) ok = setInvalid(phoneInput, !/^0\d{8,10}$/.test(phone)) && ok;
      if (serviceSelect && serviceSelect.required) ok = setInvalid(serviceSelect, !serviceSelect.value) && ok;
      var dateInput = $("#booking-date");
      if (dateInput && dateInput.required) ok = setInvalid(dateInput, !dateInput.value) && ok;
      var timeSel = $("#booking-time");
      if (timeSel && timeSel.required) ok = setInvalid(timeSel, !timeSel.value) && ok;
      var petName = $("#pet-name");
      if (petName) ok = setInvalid(petName, (petName.value || "").trim().length < 1) && ok;
      var petType = $("#pet-type");
      if (petType) ok = setInvalid(petType, !petType.value) && ok;
      var petIn = $("#pet-in"), petOut = $("#pet-out");
      if (petIn && petOut) {
        ok = setInvalid(petIn, !petIn.value) && ok;
        ok = setInvalid(petOut, !petOut.value || (petIn.value && petOut.value <= petIn.value)) && ok;
      }
      var msCountry = $("#ms-country"), msPurpose = $("#ms-purpose"), msDate = $("#ms-date"), msHistory = $("#ms-history");
      [msCountry, msPurpose, msDate, msHistory].forEach(function (el) { if (el) ok = setInvalid(el, !(el.value || "").trim()) && ok; });
      var techSize = $("#tech-size"), techQty = $("#tech-qty");
      if (techSize) ok = setInvalid(techSize, !(techSize.value || "").trim()) && ok;
      if (techQty) ok = setInvalid(techQty, !(techQty.value || "").trim()) && ok;
      if (!ok) {
        if (formError) {
          formError.textContent = "Vui lòng kiểm tra lại: họ tên (từ 2 ký tự), số điện thoại Việt Nam (bắt đầu bằng 0, 9–11 số) và các trường bắt buộc còn lại.";
          formError.hidden = false;
          formError.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        return;
      }
      var svc = serviceSelect && serviceSelect.value ? serviceSelect.value : (msCountry ? msCountry.value : "dịch vụ đã chọn");
      var extra = "";
      var tlChecked = $$(".tl-check:checked").map(function (c) { return c.value; });
      if (tlChecked.length) extra += "\nCác bước đã chọn: " + tlChecked.join(", ");
      if (petName && petName.value) extra += "\nThú cưng: " + petName.value + " (" + (petType ? petType.value : "") + ")";
      if (petIn && petIn.value) extra += "\nGửi: " + petIn.value + " · Đón: " + petOut.value;
      if (dateInput && dateInput.value) extra += "\nNgày: " + dateInput.value;
      if (timeSel && timeSel.value) extra += " · Giờ: " + timeSel.value;
      if (msPurpose && msPurpose.value) extra += "\nMục đích: " + msPurpose.value;
      if (techSize && techSize.value) extra += "\nKhổ: " + techSize.value + " · Số lượng: " + techQty.value;
      closeBookingModal();
      openModal(
        "Đã nhận yêu cầu của bạn!",
        "Cảm ơn " + (nameInput ? nameInput.value.trim() : "bạn") + " — chúng tôi sẽ gọi tới " + phone + " để xác nhận.\n\nDịch vụ: " + svc + extra + "\n\nLưu ý: đây là bản demo — yêu cầu chưa được gửi đi thật."
      );
      showToast("Đã gửi yêu cầu — chúng tôi sẽ gọi xác nhận.");
    });
  }
})();

