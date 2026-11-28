
/**
 * Đồ Gia Dụng Tiện Ích — Cửa Hàng Đồ Gia Dụng (Vanilla JavaScript)
 * Frontend Demo only: không backend, không dữ liệu nào được gửi hay lưu.
 */
(function () {
  "use strict";
  var BRAND = "Đồ Gia Dụng Tiện Ích";
  var PHONE = "0399xxxxxx";
  var ADDRESS = "19 Phạm Văn Đồng xxxxxx";
  var FORM_VARIANT = "timeline";

  var POLICY_TEXT = {
    privacy: {
      title: "Chính sách bảo mật (Demo)",
      body: "Trang Chính sách bảo mật là nội dung minh họa trong bản Frontend Demo. " + BRAND + " cam kết không thu thập, lưu trữ hay chia sẻ thông tin cá nhân của khách hàng khi chưa có sự đồng ý. Mọi thông tin bạn nhập trong đơn chỉ hiển thị trên trình duyệt của bạn và không được gửi đi đâu."
    },
    terms: {
      title: "Điều khoản dịch vụ (Demo)",
      body: "Trang Điều khoản dịch vụ là nội dung minh họa trong bản Frontend Demo của " + BRAND + ". Khách hàng vui lòng đặt trước; hủy hoặc đổi đơn miễn phí trước giờ hẹn 2 tiếng. Giá hiển thị trên trang chỉ mang tính chất minh họa, giá chính thức được báo trước khi giao hàng."
    }
  };

  function $(id) { return document.getElementById(id); }

  /* ---------- Toast ---------- */
  var toastTimer = null;
  function showToast(message) {
    var toast = $("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 3500);
  }

  /* ---------- Modal dùng chung ---------- */
  function initModal() {
    var modal = $("demo-modal"), title = $("modal-title"), body = $("modal-body"),
        media = $("modal-media"), img = $("modal-img"),
        closeBtn = $("modal-close-btn"), confirmBtn = $("modal-confirm-btn");
    if (!modal) return;
    function openModal(titleText, bodyText, imgSrc, imgAlt) {
      title.textContent = titleText;
      body.textContent = bodyText;
      if (imgSrc) { img.src = imgSrc; img.alt = imgAlt || titleText; media.hidden = false; }
      else { media.hidden = true; img.removeAttribute("src"); }
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      if (confirmBtn) confirmBtn.focus();
    }
    function closeModal() {
      modal.hidden = true;
      document.body.style.overflow = "";
    }
    window.__openModal = openModal;
    window.__closeModal = closeModal;
    [closeBtn, confirmBtn].forEach(function (b) { if (b) b.addEventListener("click", closeModal); });
    modal.querySelectorAll("[data-modal-close]").forEach(function (el) { el.addEventListener("click", closeModal); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeModal(); });
  }

  /* ---------- Modal chứa form đặt hàng (mẫu vàng bạc) ---------- */
  function initBookingModal() {
    var modal = $("booking-modal");
    if (!modal) return;
    function openBooking() {
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      var name = $("booking-name");
      if (name) name.focus();
    }
    function closeBooking() {
      modal.hidden = true;
      document.body.style.overflow = "";
    }
    window.__openBookingModal = openBooking;
    document.querySelectorAll("[data-open-booking]").forEach(function (b) {
      b.addEventListener("click", openBooking);
    });
    modal.querySelectorAll("[data-booking-close]").forEach(function (el) {
      el.addEventListener("click", closeBooking);
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeBooking(); });
  }

  /* ---------- Header + nút quay lại đầu trang ---------- */
  function initHeaderAndBackToTop() {
    var header = $("site-header"), backToTop = $("back-to-top");
    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("scrolled", y > 24);
      if (backToTop) backToTop.classList.toggle("visible", y > 420);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    if (backToTop) backToTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  /* ---------- Menu mobile ---------- */
  function initMobileMenu() {
    var hamburger = $("hamburger-btn"), nav = $("main-nav");
    if (!hamburger || !nav) return;
    function closeMenu() {
      hamburger.classList.remove("is-open");
      nav.classList.remove("is-open");
      hamburger.setAttribute("aria-expanded", "false");
    }
    hamburger.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      hamburger.classList.toggle("is-open", isOpen);
      hamburger.setAttribute("aria-expanded", String(isOpen));
    });
    nav.querySelectorAll("a, button").forEach(function (el) { el.addEventListener("click", closeMenu); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("is-open")) closeMenu(); });
  }

  /* ---------- Cuộn mượt tới anchor ---------- */
  function initSmoothScrolling() {
    var header = $("site-header"), navLinks = document.querySelectorAll(".nav-link");
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener("click", function (e) {
        var targetId = anchor.getAttribute("href");
        if (!targetId || targetId === "#") return;
        var target = document.querySelector(targetId);
        if (!target) return;
        e.preventDefault();
        var offset = header ? header.offsetHeight : 72;
        var top = target.getBoundingClientRect().top + window.scrollY - offset + 2;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
        if (anchor.classList.contains("nav-link")) {
          navLinks.forEach(function (l) { l.classList.remove("active"); });
          anchor.classList.add("active");
        }
      });
    });
  }

  /* ---------- Hiệu ứng hiện dần khi cuộn ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { items.forEach(function (el) { el.classList.add("visible"); }); return; }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("visible"); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { obs.observe(el); });
  }

  /* ---------- Bộ đếm số liệu ---------- */
  function initCounters() {
    var nums = document.querySelectorAll(".counter-number");
    if (!nums.length) return;
    function animate(el) {
      var target = parseFloat(el.getAttribute("data-target"));
      var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
      var suffix = el.getAttribute("data-suffix") || "";
      var start = null, duration = 1400;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        var val = target * eased;
        el.textContent = (decimals ? val.toFixed(decimals).replace(".", ",") : Math.round(val).toLocaleString("vi-VN")) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if (!("IntersectionObserver" in window)) { nums.forEach(animate); return; }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { animate(entry.target); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.4 });
    nums.forEach(function (el) { obs.observe(el); });
  }

  /* ---------- Bảng giá: lọc theo nhóm + tìm kiếm ---------- */
  function initPricing() {
    var table = $("pricing-table"), search = $("pricing-search"),
        empty = $("pricing-empty"), count = $("pricing-count");
    if (!table) return;
    var rows = Array.prototype.slice.call(table.querySelectorAll("tbody tr"));
    var activeFilter = "all";
    function apply() {
      var q = search ? search.value.trim().toLowerCase() : "";
      var shown = 0;
      rows.forEach(function (row) {
        var okFilter = activeFilter === "all" || row.getAttribute("data-category") === activeFilter;
        var okSearch = !q || (row.getAttribute("data-name") || "").indexOf(q) !== -1 ||
          row.textContent.toLowerCase().indexOf(q) !== -1;
        var show = okFilter && okSearch;
        row.style.display = show ? "" : "none";
        if (show) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
      if (count) count.textContent = "Đang hiển thị " + shown + " / " + rows.length + " sản phẩm";
    }
    document.querySelectorAll(".filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        activeFilter = btn.getAttribute("data-filter");
        apply();
      });
    });
    if (search) search.addEventListener("input", apply);
    apply();
  }

  /* ---------- FAQ ---------- */
  function initFaq() {
    document.querySelectorAll(".faq-item").forEach(function (item) {
      var q = item.querySelector(".faq-question"), a = item.querySelector(".faq-answer");
      if (!q || !a) return;
      q.addEventListener("click", function () {
        var open = item.classList.toggle("open");
        q.setAttribute("aria-expanded", String(open));
        a.hidden = !open;
      });
    });
  }

  /* ---------- Điền sẵn sản phẩm vào đơn ---------- */
  function prefillProduct(product) {
    var select = $("booking-product");
    if (select) {
      var found = Array.prototype.some.call(select.options, function (o) { return o.text === product || o.value === product; });
      if (found) select.value = product;
      else {
        var note = $("booking-note");
        if (note && note.value.indexOf(product) === -1) {
          note.value = (note.value ? note.value + " " : "") + "Sản phẩm quan tâm: " + product + ".";
        }
      }
    }
    if (FORM_VARIANT === "modal" && window.__openBookingModal) {
      window.__openBookingModal();
    } else {
      var form = $("booking-form");
      var anchor = form ? form.closest("section") : $("booking");
      if (anchor) {
        var header = $("site-header");
        var top = anchor.getBoundingClientRect().top + window.scrollY - (header ? header.offsetHeight : 72) + 2;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      }
    }
    showToast("Đã chọn “" + product + "” — mời bạn điền thông tin đặt hàng.");
  }

  /* ---------- Form đặt hàng: kiểm tra + gửi demo ---------- */
  function initBookingForm() {
    var form = $("booking-form");
    if (!form) return;
    function setError(input, errorEl, bad) {
      if (errorEl) errorEl.hidden = !bad;
      if (input) input.style.borderColor = bad ? "var(--color-error)" : "";
      return !bad;
    }
    function validate() {
      var name = $("booking-name"), phone = $("booking-phone"), product = $("booking-product"),
          email = $("booking-email");
      var ok = true;
      if (name) ok = setError(name, $("error-name"), name.value.trim().length < 2) && ok;
      if (phone) ok = setError(phone, $("error-phone"), !/^0\d{9}$/.test(phone.value.trim().replace(/[\s.]/g, ""))) && ok;
      if (product) ok = setError(product, $("error-product"), !product.value) && ok;
      if (email) ok = setError(email, $("error-email"), email.value.trim() !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) && ok;
      return ok;
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) {
        showToast("Vui lòng kiểm tra lại các ô tô đỏ trong đơn đặt hàng.");
        return;
      }
      var name = $("booking-name"), phone = $("booking-phone"), product = $("booking-product");
      var extra = "";
      var foot = $("booking-foot"), need = $("booking-need"), size = $("booking-size");
      if (foot && foot.value) extra += " Kiểu chân: " + foot.value + ".";
      if (need && need.value) extra += " Nhu cầu: " + need.value + ".";
      if (size && size.value) extra += " Size: " + size.value + ".";
      var method = $("booking-method") ? $("booking-method").value : "Nhận tại cửa hàng";
      if (window.__closeModal) window.__closeModal();
      var bm = $("booking-modal");
      if (bm) { bm.hidden = true; document.body.style.overflow = ""; }
      window.__openModal(
        "Đặt hàng thành công! (Demo)",
        "Cảm ơn " + name.value.trim() + "! Đơn " + (product ? product.value : "") + " (" + method + ")" + extra + " của bạn đã được ghi nhận trong bản demo — nhân viên " + BRAND + " sẽ gọi tới " +
        phone.value.trim() + " để xác nhận trong 15 phút làm việc. Đây là bản demo nên đơn không gửi đi thật."
      );
      form.reset();
      document.querySelectorAll(".chip-btn.selected").forEach(function (c) { c.classList.remove("selected"); });
      var summary = $("chip-summary");
      if (summary) summary.textContent = "Chưa chọn kiểu chân — bấm vào các chip ở trên.";
      if (FORM_VARIANT === "wizard") showWizardStep(0);
    });
  }

  /* ---------- Form wizard 3 bước (mẫu sách) ---------- */
  var wizardIndex = 0;
  function showWizardStep(i) {
    var steps = document.querySelectorAll(".wizard-step");
    if (!steps.length) return;
    wizardIndex = Math.max(0, Math.min(i, steps.length - 1));
    steps.forEach(function (s, idx) { s.classList.toggle("active", idx === wizardIndex); });
    document.querySelectorAll(".wizard-dot").forEach(function (d, idx) {
      d.classList.toggle("active", idx <= wizardIndex);
    });
    var label = $("wizard-step-label");
    if (label) label.textContent = "Bước " + (wizardIndex + 1) + " / " + steps.length + " — " + (steps[wizardIndex].getAttribute("data-step-name") || "");
  }
  function initWizard() {
    var steps = document.querySelectorAll(".wizard-step");
    if (!steps.length) return;
    showWizardStep(0);
    document.querySelectorAll("[data-wizard-next]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var name = $("booking-name"), phone = $("booking-phone");
        if (wizardIndex === 0 && name && name.value.trim().length < 2) {
          var e1 = $("error-name"); if (e1) e1.hidden = false;
          showToast("Vui lòng nhập họ tên trước khi sang bước 2.");
          return;
        }
        if (wizardIndex === 1 && phone && !/^0\d{9}$/.test(phone.value.trim().replace(/[\s.]/g, ""))) {
          var e2 = $("error-phone"); if (e2) e2.hidden = false;
          showToast("Vui lòng nhập số điện thoại hợp lệ trước khi sang bước 3.");
          return;
        }
        showWizardStep(wizardIndex + 1);
      });
    });
    document.querySelectorAll("[data-wizard-prev]").forEach(function (btn) {
      btn.addEventListener("click", function () { showWizardStep(wizardIndex - 1); });
    });
    document.querySelectorAll("[data-genre]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("[data-genre]").forEach(function (b) { b.classList.remove("selected"); });
        btn.classList.add("selected");
        var g = $("booking-genre");
        if (g) g.value = btn.getAttribute("data-genre");
        var note = $("booking-note");
        if (note && note.value.indexOf("Thể loại yêu thích") === -1) {
          note.value = (note.value ? note.value + " " : "") + "Thể loại yêu thích: " + btn.getAttribute("data-genre") + ".";
        }
      });
    });
  }

  /* ---------- Chip chọn kiểu chân (mẫu giày dép) ---------- */
  function initChips() {
    var groups = document.querySelectorAll("[data-chip-group]");
    if (!groups.length) return;
    groups.forEach(function (group) {
      var key = group.getAttribute("data-chip-group");
      group.querySelectorAll(".chip-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var single = group.getAttribute("data-single") !== "false";
          if (single) group.querySelectorAll(".chip-btn").forEach(function (b) { b.classList.remove("selected"); });
          btn.classList.toggle("selected");
          var hidden = $(key);
          var selected = Array.prototype.map.call(group.querySelectorAll(".chip-btn.selected"), function (b) { return b.textContent.trim(); });
          if (hidden) hidden.value = selected.join(", ");
          updateChipSummary();
        });
      });
    });
    function updateChipSummary() {
      var summary = $("chip-summary");
      if (!summary) return;
      var foot = $("booking-foot"), need = $("booking-need"), size = $("booking-size");
      var parts = [];
      if (foot && foot.value) parts.push("Kiểu chân: " + foot.value);
      if (need && need.value) parts.push("Nhu cầu: " + need.value);
      if (size && size.value) parts.push("Size: " + size.value);
      summary.textContent = parts.length ? "Đã chọn — " + parts.join(" · ") : "Chưa chọn kiểu chân — bấm vào các chip ở trên.";
    }
  }

  /* ---------- Timeline 4 bước (mẫu gia dụng) ---------- */
  function initTimeline() {
    var steps = document.querySelectorAll(".timeline-step");
    var detail = $("timeline-detail");
    if (!steps.length || !detail) return;
    steps.forEach(function (step) {
      step.addEventListener("click", function () {
        steps.forEach(function (s) { s.classList.remove("active"); });
        step.classList.add("active");
        detail.textContent = step.getAttribute("data-detail") || "";
        var svc = $("booking-service");
        if (svc) svc.value = step.getAttribute("data-step-name") || "";
      });
    });
  }

  /* ---------- Mọi nút còn lại đều phải có phản hồi ---------- */
  function initMiscActions() {
    document.querySelectorAll("[data-detail-title]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.__openModal(btn.getAttribute("data-detail-title"), btn.getAttribute("data-detail-body") || "");
      });
    });
    document.querySelectorAll("[data-prefill-product]").forEach(function (btn) {
      btn.addEventListener("click", function () { prefillProduct(btn.getAttribute("data-prefill-product")); });
    });
    document.querySelectorAll(".hero-chip-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.__openModal(btn.getAttribute("data-chip-title"), btn.getAttribute("data-chip-body") || "");
      });
    });
    document.querySelectorAll("[data-policy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var p = POLICY_TEXT[btn.getAttribute("data-policy")];
        if (p) window.__openModal(p.title, p.body);
      });
    });
    document.querySelectorAll("[data-social]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        showToast("Trang " + btn.getAttribute("data-social") + " của " + BRAND + " đang cập nhật — gọi " + PHONE + " để được tư vấn ngay.");
      });
    });
    document.querySelectorAll(".gallery-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.__openModal(
          btn.getAttribute("data-gallery-title") || "Ảnh sản phẩm",
          "Ảnh thật chụp tại " + BRAND + ". Bấm “Đặt ngay” ở bảng giá để chọn đúng mẫu này.",
          btn.getAttribute("data-gallery-img"),
          btn.getAttribute("data-gallery-title") || ""
        );
      });
    });
    var dirBtn = $("directions-btn");
    if (dirBtn) dirBtn.addEventListener("click", function () {
      window.__openModal("Chỉ đường tới " + BRAND,
        "Cửa hàng ở " + ADDRESS + ", mở cửa theo giờ ghi trên trang. Đây là bản demo nên chưa mở được bản đồ thật — bạn có thể tìm “" + BRAND + "” trên Google Maps hoặc gọi " + PHONE + " để được hướng dẫn.");
    });
    var copyBtn = $("copy-address-btn");
    if (copyBtn) copyBtn.addEventListener("click", function () {
      var address = BRAND + " — " + ADDRESS;
      function done() { showToast("Đã sao chép địa chỉ: " + address); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(address).then(done, done);
      } else { done(); }
    });
  }

  initModal();
  initBookingModal();
  initHeaderAndBackToTop();
  initMobileMenu();
  initSmoothScrolling();
  initReveal();
  initCounters();
  initPricing();
  initFaq();
  initWizard();
  initChips();
  initTimeline();
  initBookingForm();
  initMiscActions();
})();
