/**
 * Tiệm Bánh Ngọt Ngào — main.js (Vanilla JavaScript)
 * Frontend Demo only: không backend, không dữ liệu nào được gửi hay lưu trữ.
 */
(function () {
  "use strict";

  var MODAL_TEXT = {
    privacy: {
      title: "Chính sách bảo mật (Demo)",
      body: "Trang Chính sách bảo mật là nội dung minh họa trong bản Frontend Demo. Không có dữ liệu cá nhân nào được thu thập hoặc lưu trữ."
    },
    terms: {
      title: "Điều khoản dịch vụ (Demo)",
      body: "Trang Điều khoản dịch vụ là nội dung minh họa trong bản Frontend Demo của Tiệm Bánh Ngọt Ngào."
    },
    "kem-sinh-nhat": {
      title: "🎂 Bánh kem sinh nhật",
      body: "Bánh kem nhiều tầng, cốt vani hoặc socola, kem tươi ít ngọt, trang trí theo chủ đề bạn chọn (hoạt hình, hoa, bóng đá...). Size 18cm từ 350.000đ, size 24cm từ 550.000đ. Vui lòng đặt trước 1 ngày — tiệm viết chữ chúc mừng miễn phí lên bánh."
    },
    "banh-phap": {
      title: "🍫 Bánh ngọt Pháp",
      body: "Tiramisu (320.000đ), entremet socola (380.000đ), bánh kem dâu tây (350.000đ) — công thức Pháp, phô mai mascarpone và bơ nhập, vị ngọt thanh không ngấy. Bánh làm mới mỗi sáng, bán hết trong ngày."
    },
    croissant: {
      title: "🥐 Croissant & bánh mì bơ",
      body: "Croissant bơ Pháp giòn rụm, bánh mì bơ tỏi (45.000đ), croissant trứng muối (55.000đ) — nướng theo mẻ lúc 05:00 và 14:00 mỗi ngày. Mua từ 10 cái được giảm 10%."
    },
    cupcake: {
      title: "🧁 Cupcake & bánh mini",
      body: "Cupcake vani, socola, trà xanh — hộp 6 cái 180.000đ, hộp 12 cái 340.000đ. Bánh flan caramel hộp 6 cái 90.000đ. Hợp tiệc nhỏ, họp nhóm và làm quà tặng."
    },
    "banh-mi": {
      title: "🍞 Bánh mì tươi mỗi ngày",
      body: "Bánh mì nguyên ổ ủ men tự nhiên 12 tiếng, bánh mì phô mai tan chảy (65.000đ), bánh bông lan trứng muối (120.000đ), bánh pizza mini (75.000đ). Ăn sáng hay ăn xế đều hợp."
    },
    "banh-yeu-cau": {
      title: "🎁 Bánh theo yêu cầu",
      body: "Bánh cưới, bánh kỷ niệm, bánh in hình — gửi mẫu bạn thích qua Zalo hoặc Facebook của tiệm, tiệm báo giá trong 2 giờ. Đơn bánh theo yêu cầu vui lòng cọc trước 50%, đặt trước 2–3 ngày."
    }
  };

  function initHeaderAndBackToTop() {
    var header = document.getElementById("site-header");
    var backToTop = document.getElementById("back-to-top");
    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("scrolled", y > 24);
      if (backToTop) backToTop.classList.toggle("visible", y > 420);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    if (backToTop) backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function initMobileMenu() {
    var hamburger = document.getElementById("hamburger-btn");
    var nav = document.getElementById("main-nav");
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
    nav.querySelectorAll("a, button").forEach(function (el) {
      el.addEventListener("click", closeMenu);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) closeMenu();
    });
  }

  function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener("click", function (e) {
        var targetId = anchor.getAttribute("href");
        if (!targetId || targetId === "#") return;
        var target = document.querySelector(targetId);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        document.querySelectorAll(".nav-link").forEach(function (l) { l.classList.remove("active"); });
        if (anchor.classList.contains("nav-link")) anchor.classList.add("active");
      });
    });
  }

  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  function initCounters() {
    var counters = document.querySelectorAll(".counter");
    if (!counters.length) return;
    function animate(el) {
      var target = parseFloat(el.getAttribute("data-target"));
      var decimals = parseInt(el.getAttribute("data-decimal") || "0", 10);
      var dur = 1400, start = null;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var val = target * (1 - Math.pow(1 - p, 3));
        el.textContent = decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString("vi-VN");
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if (!("IntersectionObserver" in window)) {
      counters.forEach(animate);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { animate(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { io.observe(el); });
  }

  function initFaq() {
    document.querySelectorAll(".faq-item").forEach(function (item) {
      var btn = item.querySelector(".faq-q");
      var ans = item.querySelector(".faq-a");
      if (!btn || !ans) return;
      btn.addEventListener("click", function () {
        var isOpen = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
        ans.style.maxHeight = isOpen ? ans.scrollHeight + "px" : "0px";
      });
    });
  }

  function initMenuFilter() {
    var rows = Array.prototype.slice.call(document.querySelectorAll(".menu-table tbody tr"));
    var search = document.getElementById("menu-search");
    var empty = document.getElementById("menu-empty");
    var currentFilter = "all";
    if (!rows.length) return;

    function apply() {
      var q = search ? search.value.trim().toLowerCase() : "";
      var visible = 0;
      rows.forEach(function (row) {
        var okCat = currentFilter === "all" || row.getAttribute("data-category") === currentFilter;
        var okQ = !q || row.textContent.toLowerCase().indexOf(q) !== -1;
        var show = okCat && okQ;
        row.style.display = show ? "" : "none";
        if (show) visible++;
      });
      if (empty) empty.hidden = visible !== 0;
    }

    document.querySelectorAll(".filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        currentFilter = btn.getAttribute("data-filter");
        apply();
      });
    });

    // Link "Xem giá →" ở thẻ dịch vụ cũng lọc bảng giá
    document.querySelectorAll(".service-link[data-filter]").forEach(function (link) {
      link.addEventListener("click", function () {
        var f = link.getAttribute("data-filter");
        currentFilter = f;
        document.querySelectorAll(".filter-btn").forEach(function (b) {
          b.classList.toggle("active", b.getAttribute("data-filter") === f);
        });
        apply();
      });
    });

    if (search) search.addEventListener("input", apply);
  }

  function initBookingForm() {
    var form = document.getElementById("booking-form");
    if (!form) return;
    var dateInput = document.getElementById("bk-date");
    if (dateInput) {
      var today = new Date();
      var iso = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
      dateInput.min = iso;
    }
    function setErr(input, errEl, msg) {
      if (errEl) errEl.textContent = msg || "";
      if (input) input.classList.toggle("invalid", !!msg);
      return !msg;
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("bk-name");
      var phone = document.getElementById("bk-phone");
      var cake = document.getElementById("bk-cake");
      var date = document.getElementById("bk-date");
      var time = document.getElementById("bk-time");
      var qty = document.getElementById("bk-qty");
      var ok = true;
      ok = setErr(name, document.getElementById("err-name"),
        name.value.trim().length < 2 ? "Vui lòng nhập họ và tên." : "") && ok;
      ok = setErr(phone, document.getElementById("err-phone"),
        !/^(0|\+84)[0-9\s]{8,11}$/.test(phone.value.trim()) ? "Số điện thoại chưa đúng định dạng." : "") && ok;
      ok = setErr(cake, document.getElementById("err-cake"),
        !cake.value ? "Vui lòng chọn bánh." : "") && ok;
      ok = setErr(date, document.getElementById("err-date"),
        !date.value ? "Vui lòng chọn ngày nhận." : "") && ok;
      ok = setErr(time, document.getElementById("err-time"),
        !time.value ? "Vui lòng chọn giờ nhận." : "") && ok;
      var qtyNum = parseInt(qty.value, 10);
      ok = setErr(qty, document.getElementById("err-qty"),
        (!qtyNum || qtyNum < 1 || qtyNum > 100) ? "Số lượng từ 1 đến 100." : "") && ok;
      if (!ok) return;
      var success = document.getElementById("form-success");
      var nameSpan = document.getElementById("success-name");
      if (nameSpan) nameSpan.textContent = name.value.trim();
      if (success) success.hidden = false;
      form.reset();
      if (qty) qty.value = "1";
      if (success) success.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    ["bk-name", "bk-phone", "bk-cake", "bk-date", "bk-time", "bk-qty"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("input", function () { el.classList.remove("invalid"); });
    });
  }

  // Chọn sẵn bánh trong form đặt bánh + điền ghi chú, rồi cuộn tới form.
  function prefillBooking(dish, price) {
    var cake = document.getElementById("bk-cake");
    var note = document.getElementById("bk-note");
    var form = document.getElementById("booking-form");
    if (!form) return;
    if (cake && dish) {
      var matched = false;
      Array.prototype.forEach.call(cake.options, function (opt) {
        if (opt.text.indexOf(dish) === 0) { cake.value = opt.value || opt.text; matched = true; }
      });
      if (!matched) cake.value = "Bánh theo yêu cầu (ghi chú bên dưới)";
    }
    if (note) {
      var text = "Đặt trước bánh: " + dish + (price ? " (" + price + ")" : "");
      var cur = note.value.trim();
      note.value = cur && cur.indexOf(text) === -1 ? cur + "; " + text : text;
      note.classList.add("prefilled");
      setTimeout(function () { note.classList.remove("prefilled"); }, 3000);
    }
    form.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(function () { if (note) note.focus({ preventScroll: true }); }, 600);
  }

  function initDishOrder() {
    document.querySelectorAll(".btn-order").forEach(function (btn) {
      btn.addEventListener("click", function () {
        prefillBooking(btn.getAttribute("data-dish") || "", btn.getAttribute("data-price") || "");
      });
    });
    // Link "Đặt ngay →" ở thẻ dịch vụ cũng điền sẵn ghi chú
    document.querySelectorAll("[data-prefill]").forEach(function (el) {
      el.addEventListener("click", function () {
        var note = document.getElementById("bk-note");
        var form = document.getElementById("booking-form");
        if (!note || !form) return;
        var text = el.getAttribute("data-prefill");
        var cur = note.value.trim();
        note.value = cur && cur.indexOf(text) === -1 ? cur + "; " + text : text;
        note.classList.add("prefilled");
        setTimeout(function () { note.classList.remove("prefilled"); }, 3000);
        form.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
  }

  function initModal() {
    var overlay = document.getElementById("modal-overlay");
    var title = document.getElementById("modal-title");
    var body = document.getElementById("modal-body");
    if (!overlay || !title || !body) return;
    function open(key) {
      var data = MODAL_TEXT[key];
      if (!data) return;
      title.textContent = data.title;
      body.textContent = data.body;
      overlay.hidden = false;
    }
    function close() { overlay.hidden = true; }
    document.querySelectorAll("[data-modal]").forEach(function (btn) {
      btn.addEventListener("click", function () { open(btn.getAttribute("data-modal")); });
    });
    document.querySelectorAll("[data-detail]").forEach(function (btn) {
      btn.addEventListener("click", function () { open(btn.getAttribute("data-detail")); });
    });
    document.getElementById("modal-close").addEventListener("click", close);
    document.getElementById("modal-ok").addEventListener("click", close);
    overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  function initToast() {
    var toast = document.getElementById("toast");
    if (!toast) return;
    var timer = null;
    document.querySelectorAll("[data-toast]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        toast.textContent = btn.getAttribute("data-toast");
        toast.hidden = false;
        if (timer) clearTimeout(timer);
        timer = setTimeout(function () { toast.hidden = true; }, 3500);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initHeaderAndBackToTop();
    initMobileMenu();
    initSmoothScrolling();
    initReveal();
    initCounters();
    initFaq();
    initMenuFilter();
    initDishOrder();
    initBookingForm();
    initModal();
    initToast();
  });
})();
