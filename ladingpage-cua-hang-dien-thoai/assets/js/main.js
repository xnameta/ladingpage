/**
 * Nova Mobile — Cửa Hàng Điện Thoại (Vanilla JavaScript)
 * Frontend Demo only: không backend, không dữ liệu nào được gửi hay lưu.
 */
(function () {
  "use strict";

  var POLICY_TEXT = {
    privacy: {
      title: "Chính sách bảo mật (Demo)",
      body: "Trang Chính sách bảo mật là nội dung minh họa trong bản Frontend Demo. Nova Mobile cam kết không thu thập, lưu trữ hay chia sẻ thông tin cá nhân của khách hàng khi chưa có sự đồng ý. Mọi thông tin bạn nhập trong đơn đặt hàng chỉ hiển thị trên trình duyệt của bạn và không được gửi đi đâu."
    },
    terms: {
      title: "Điều khoản dịch vụ (Demo)",
      body: "Trang Điều khoản dịch vụ là nội dung minh họa trong bản Frontend Demo của Nova Mobile. Khách hàng vui lòng đặt hàng trước; hủy hoặc đổi đơn miễn phí trước giờ giao 2 tiếng. Giá hiển thị trên trang chỉ mang tính chất minh họa, giá chính thức được báo trước khi giao máy."
    }
  };

  function $(id) { return document.getElementById(id); }
  function formatVND(n) { return n.toLocaleString("vi-VN") + "đ"; }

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
    window.__novaOpenModal = openModal;

    [closeBtn, confirmBtn].forEach(function (b) { if (b) b.addEventListener("click", closeModal); });
    modal.querySelectorAll("[data-modal-close]").forEach(function (el) { el.addEventListener("click", closeModal); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeModal(); });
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

  /* ---------- Hero: xoay máy 3D theo chuột / chạm ---------- */
  function initHeroTilt() {
    var stage = $("phone-stage"), tilt = $("phone-tilt");
    if (!stage || !tilt) return;
    var baseY = -18, baseX = 6;
    function apply(rx, ry) { tilt.style.transform = "rotateY(" + ry + "deg) rotateX(" + rx + "deg)"; }
    stage.addEventListener("mousemove", function (e) {
      var r = stage.getBoundingClientRect();
      var dx = (e.clientX - r.left) / r.width - 0.5;
      var dy = (e.clientY - r.top) / r.height - 0.5;
      apply(baseX + dy * -14, baseY + dx * 22);
    });
    stage.addEventListener("mouseleave", function () { apply(baseX, baseY); });
    stage.addEventListener("touchmove", function (e) {
      if (!e.touches.length) return;
      var r = stage.getBoundingClientRect();
      var dx = (e.touches[0].clientX - r.left) / r.width - 0.5;
      apply(baseX, baseY + dx * 22);
    }, { passive: true });
  }

  /* ---------- Bảng so sánh: tự tô sáng ô khác biệt ---------- */
  function initCompareHighlight() {
    var table = $("compare-table");
    if (!table) return;
    table.querySelectorAll("tbody tr").forEach(function (row) {
      var cells = row.querySelectorAll("td");
      if (cells.length < 2) return;
      var values = Array.prototype.map.call(cells, function (c) { return c.textContent.trim(); });
      var allSame = values.every(function (v) { return v === values[0]; });
      if (!allSame) cells.forEach(function (c) { c.classList.add("diff"); });
    });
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

  /* ---------- Điền sẵn đơn đặt hàng ---------- */
  function prefillProduct(product) {
    var select = $("booking-product");
    if (!select) return;
    var found = Array.prototype.some.call(select.options, function (o) { return o.text === product || o.value === product; });
    if (found) select.value = product;
    else {
      // Sản phẩm không có trong danh sách: ghi vào ô ghi chú để không mất thông tin.
      var note = $("booking-note");
      if (note && note.value.indexOf(product) === -1) {
        note.value = (note.value ? note.value + " " : "") + "Sản phẩm quan tâm: " + product + ".";
      }
    }
    var booking = $("booking");
    if (booking) {
      var header = $("site-header");
      var top = booking.getBoundingClientRect().top + window.scrollY - (header ? header.offsetHeight : 72) + 2;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
    showToast("Đã chọn “" + product + "” — mời bạn điền thông tin đặt hàng.");
  }

  /* ---------- Máy tính giá thu cũ ---------- */
  var TRADEIN_BASE = { apple: 9000000, samsung: 7000000, xiaomi: 4500000, oppo: 4000000, other: 3000000 };
  var TRADEIN_TIER = { flagship: 1, mid: 0.55, budget: 0.3 };
  var TRADEIN_CONDITION = { "like-new": 0.95, good: 0.75, fair: 0.5, poor: 0.25 };
  var TRADEIN_YEAR = { "2024": 1, "2022": 0.7, "2020": 0.45, "2019": 0.25 };
  function calcTradein() {
    var brand = $("tradein-brand").value, tier = $("tradein-tier").value,
        cond = $("tradein-condition").value, year = $("tradein-year").value;
    var value = Math.round(TRADEIN_BASE[brand] * TRADEIN_TIER[tier] * TRADEIN_CONDITION[cond] * TRADEIN_YEAR[year] / 10000) * 10000;
    if (value < 200000) value = 200000;
    $("tradein-value").textContent = formatVND(value);
    $("tradein-note").textContent = "Giá ước tính cho máy " + $("tradein-brand").selectedOptions[0].text +
      " · " + $("tradein-tier").selectedOptions[0].text.toLowerCase() + " · " +
      $("tradein-condition").selectedOptions[0].text.split("—")[0].trim().toLowerCase() +
      ". Giá cuối cùng xác nhận trực tiếp tại cửa hàng sau khi kiểm tra máy.";
    return value;
  }
  function initTradein() {
    var btn = $("tradein-calc-btn"), bookBtn = $("tradein-book-btn");
    if (btn) btn.addEventListener("click", function () {
      var v = calcTradein();
      showToast("Giá thu ước tính: " + formatVND(v) + ". Bấm “Đặt lịch thu cũ” để giữ giá.");
    });
    if (bookBtn) bookBtn.addEventListener("click", function () {
      var v = calcTradein();
      var note = $("booking-note");
      if (note) note.value = "Thu cũ đổi mới — giá thu ước tính " + formatVND(v) + " (" +
        $("tradein-brand").selectedOptions[0].text + ", " +
        $("tradein-tier").selectedOptions[0].text.toLowerCase() + ").";
      var method = $("booking-method");
      if (method) method.value = "Thu cũ đổi mới";
      prefillProduct("Nova X1 Pro");
    });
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
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("booking-name"), phone = $("booking-phone"), product = $("booking-product");
      var okName = setError(name, $("error-name"), name.value.trim().length < 2);
      var okPhone = setError(phone, $("error-phone"), !/^0\d{9}$/.test(phone.value.trim().replace(/[\s.]/g, "")));
      var okProduct = setError(product, $("error-product"), !product.value);
      if (!okName || !okPhone || !okProduct) {
        showToast("Vui lòng kiểm tra lại các ô tô đỏ trong đơn đặt hàng.");
        return;
      }
      var method = $("booking-method") ? $("booking-method").value : "Nhận tại cửa hàng";
      window.__novaOpenModal(
        "Đặt hàng thành công! (Demo)",
        "Cảm ơn " + name.value.trim() + "! Đơn " + product.value + " (" + method + ") của bạn đã được ghi nhận trong bản demo — nhân viên Nova Mobile sẽ gọi tới " +
        phone.value.trim() + " để xác nhận trong 15 phút làm việc. Đây là bản demo nên đơn không gửi đi thật."
      );
      form.reset();
    });
  }

  /* ---------- Mọi nút còn lại đều phải có phản hồi ---------- */
  function initMiscActions() {
    // Nút xem chi tiết (thẻ dịch vụ, bước mua hàng)
    document.querySelectorAll("[data-detail-title]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.__novaOpenModal(btn.getAttribute("data-detail-title"), btn.getAttribute("data-detail-body") || "");
      });
    });
    // Nút điền sẵn sản phẩm vào đơn
    document.querySelectorAll("[data-prefill-product]").forEach(function (btn) {
      btn.addEventListener("click", function () { prefillProduct(btn.getAttribute("data-prefill-product")); });
    });
    // Nhãn thông số nổi trên hero
    document.querySelectorAll(".spec-chip").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.__novaOpenModal(btn.getAttribute("data-chip-title"), btn.getAttribute("data-chip-body") || "");
      });
    });
    // Link chính sách
    document.querySelectorAll("[data-policy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var p = POLICY_TEXT[btn.getAttribute("data-policy")];
        if (p) window.__novaOpenModal(p.title, p.body);
      });
    });
    // Nút mạng xã hội (demo: chưa có trang thật nên báo bằng toast)
    document.querySelectorAll("[data-social]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        showToast("Trang " + btn.getAttribute("data-social") + " của Nova Mobile đang cập nhật — gọi 0399xxxxxx để được tư vấn ngay.");
      });
    });
    // Thư viện ảnh: xem lớn trong modal
    document.querySelectorAll(".gallery-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.__novaOpenModal(
          btn.getAttribute("data-gallery-title") || "Ảnh sản phẩm",
          "Ảnh thật chụp tại Nova Mobile. Bấm “Đặt ngay” ở bảng giá để chọn đúng mẫu máy này.",
          btn.getAttribute("data-gallery-img"),
          btn.getAttribute("data-gallery-title") || ""
        );
      });
    });
    // Chỉ đường
    var dirBtn = $("directions-btn");
    if (dirBtn) dirBtn.addEventListener("click", function () {
      window.__novaOpenModal("Chỉ đường tới Nova Mobile",
        "Cửa hàng ở 128 Nguyễn Huệ xxxxxx, mở cửa 8:00 – 21:30 hằng ngày. Đây là bản demo nên chưa mở được bản đồ thật — bạn có thể tìm “Nova Mobile” trên Google Maps hoặc gọi 0399xxxxxx để được hướng dẫn.");
    });
    // Sao chép địa chỉ
    var copyBtn = $("copy-address-btn");
    if (copyBtn) copyBtn.addEventListener("click", function () {
      var address = "Nova Mobile — 128 Nguyễn Huệ xxxxxx";
      function done() { showToast("Đã sao chép địa chỉ: " + address); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(address).then(done, done);
      } else { done(); }
    });
  }

  initModal();
  initHeaderAndBackToTop();
  initMobileMenu();
  initSmoothScrolling();
  initReveal();
  initCounters();
  initHeroTilt();
  initCompareHighlight();
  initPricing();
  initFaq();
  initTradein();
  initBookingForm();
  initMiscActions();
})();
