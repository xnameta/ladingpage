/* Điện Máy TechHome — tương tác: menu mobile, modal, toast, FAQ,
   lọc + tìm kiếm bảng giá, bộ đếm, form đặt lịch, quay lại đầu trang. */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Header + menu mobile ---------- */
  var header = $("#site-header");
  var hamburger = $("#hamburger-btn");
  var nav = $("#main-nav");
  window.addEventListener("scroll", function () {
    header.classList.toggle("scrolled", window.scrollY > 8);
    var top = $("#back-to-top");
    if (top) top.hidden = window.scrollY < 600;
  }, { passive: true });
  if (hamburger) {
    hamburger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      hamburger.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  $$(".nav-link", nav).forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("open"); hamburger.setAttribute("aria-expanded", "false"); });
  });
  var backTop = $("#back-to-top");
  if (backTop) backTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* ---------- Toast ---------- */
  var toast = $("#toast"), toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 4500);
  }
  $$("[data-toast]").forEach(function (el) {
    el.addEventListener("click", function () { showToast(el.getAttribute("data-toast")); });
  });

  /* ---------- Modal ---------- */
  var overlay = $("#modal-overlay"), mTitle = $("#modal-title"), mBody = $("#modal-body"), mCta = $("#modal-cta");
  var lastFocus = null;
  function openModal(title, body) {
    lastFocus = document.activeElement;
    mTitle.textContent = title;
    mBody.textContent = body;
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    $("#modal-close").focus();
  }
  function closeModal() {
    overlay.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$("[data-modal-title]").forEach(function (el) {
    el.addEventListener("click", function () { openModal(el.getAttribute("data-modal-title"), el.getAttribute("data-modal-body") || ""); });
  });
  $("#modal-close").addEventListener("click", closeModal);
  $("#modal-dismiss").addEventListener("click", closeModal);
  overlay.addEventListener("click", function (e) { if (e.target === overlay) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !overlay.hidden) closeModal(); });
  mCta.addEventListener("click", function () { closeModal(); });

  /* ---------- Điền sẵn form (data-prefill) ---------- */
  var serviceSelect = $("#f-service");
  $$("[data-prefill]").forEach(function (el) {
    el.addEventListener("click", function () {
      var val = el.getAttribute("data-prefill");
      var opt = $$("option", serviceSelect).filter(function (o) { return o.value === val; })[0];
      if (opt) { serviceSelect.value = val; }
      else {
        // Nếu không có sẵn trong danh sách, thêm tạm lựa chọn đó
        var o = document.createElement("option");
        o.value = val; o.textContent = val; o.selected = true;
        serviceSelect.appendChild(o);
      }
      showToast("Đã điền sẵn dịch vụ: “" + val + "”. Bạn chỉ cần nhập tên và số điện thoại.");
    });
  });

  /* ---------- FAQ ---------- */
  $$(".faq-item").forEach(function (item) {
    var q = $(".faq-q", item);
    q.addEventListener("click", function () {
      var open = item.classList.contains("open");
      $$(".faq-item.open").forEach(function (o) { o.classList.remove("open"); $(".faq-q", o).setAttribute("aria-expanded", "false"); });
      if (!open) { item.classList.add("open"); q.setAttribute("aria-expanded", "true"); }
    });
  });

  /* ---------- Bảng giá: lọc + tìm kiếm ---------- */
  var rows = $$("#price-table tbody tr");
  var noResult = $("#no-result");
  var activeFilter = "all", query = "";
  function applyPriceFilter() {
    var q = query.trim().toLowerCase();
    var visible = 0;
    rows.forEach(function (r) {
      var okCat = activeFilter === "all" || r.getAttribute("data-cat") === activeFilter;
      var okQ = !q || (r.getAttribute("data-name") || "").toLowerCase().indexOf(q) !== -1;
      var show = okCat && okQ;
      r.style.display = show ? "" : "none";
      if (show) visible++;
    });
    noResult.hidden = visible !== 0;
  }
  $$(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      $$(".chip").forEach(function (c) { c.classList.remove("active"); });
      chip.classList.add("active");
      activeFilter = chip.getAttribute("data-filter");
      applyPriceFilter();
    });
  });
  var search = $("#price-search");
  if (search) search.addEventListener("input", function () { query = search.value; applyPriceFilter(); });

  /* ---------- Bộ đếm ---------- */
  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-target"), 10);
    var suffix = el.getAttribute("data-suffix") || "";
    var dur = 1400, start = null;
    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var val = Math.round(target * (1 - Math.pow(1 - p, 3)));
      el.textContent = val.toLocaleString("vi-VN") + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var counters = $$(".counter-num");
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { animateCounter(e.target); obs.unobserve(e.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { obs.observe(c); });
  } else {
    counters.forEach(animateCounter);
  }

  /* ---------- Form đặt lịch: kiểm tra + xác nhận ---------- */
  var form = $("#booking-form");
  function setErr(input, errEl, msg) {
    errEl.textContent = msg || "";
    if (input) input.classList.toggle("invalid", !!msg);
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("#f-name"), phone = $("#f-phone"), service = $("#f-service");
    var ok = true;
    var nameVal = name.value.trim();
    if (nameVal.length < 2) { setErr(name, $("#err-name"), "Vui lòng nhập họ tên (ít nhất 2 ký tự)."); ok = false; }
    else setErr(name, $("#err-name"));
    var phoneVal = phone.value.replace(/[\s.]/g, "");
    if (!/^(0|\+84)\d{9}$/.test(phoneVal)) { setErr(phone, $("#err-phone"), "Số điện thoại chưa đúng — nhập 10 số bắt đầu bằng 0 (VD: 0399xxxxxx)."); ok = false; }
    else setErr(phone, $("#err-phone"));
    if (!service.value) { setErr(service, $("#err-service"), "Vui lòng chọn dịch vụ cần hỗ trợ."); ok = false; }
    else setErr(service, $("#err-service"));
    if (!ok) return;
    var time = $("#f-time").value;
    var note = $("#f-note").value.trim();
    var msg = "✅ Đặt lịch thành công! Cảm ơn " + nameVal + " — TechHome sẽ gọi lại số " + phoneVal +
      " để xác nhận “" + service.value + "” (" + time + ")." + (note ? " Ghi chú: " + note : "");
    var success = $("#form-success");
    success.textContent = msg;
    success.hidden = false;
    showToast("Đã gửi yêu cầu! TechHome sẽ gọi lại để xác nhận lịch.");
    form.reset();
    success.scrollIntoView({ behavior: "smooth", block: "center" });
  });
  ["f-name", "f-phone", "f-service"].forEach(function (id) {
    var el = document.getElementById(id);
    el.addEventListener("input", function () { el.classList.remove("invalid"); });
    el.addEventListener("change", function () { el.classList.remove("invalid"); });
  });
})();
