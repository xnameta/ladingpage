/* Minh Quân — main.js | Frontend Demo: không backend, không dữ liệu nào được gửi hay lưu trữ. */
(function () {
  "use strict";
  var SERVICES = [["Website doanh nghiệp", "Thiết kế và lập trình website giới thiệu, landing page tốc độ cao, chuẩn SEO.", "web"], ["Ứng dụng web", "Xây dựng web app quản lý, dashboard, hệ thống đặt hàng theo yêu cầu.", "web"], ["API & Backend", "Thiết kế API REST, cơ sở dữ liệu, tích hợp thanh toán và bên thứ ba.", "backend"], ["Tối ưu hiệu năng", "Rà soát, tối ưu tốc độ tải trang, bảo mật và khả năng chịu tải.", "backend"], ["Ứng dụng di động", "App React Native chạy cả iOS và Android từ một mã nguồn.", "mobile"], ["Bảo trì & hỗ trợ", "Giám sát, sao lưu, cập nhật và xử lý sự cố 24/7 sau bàn giao.", "mobile"]];
  var PORTFOLIO = [["Nền tảng đặt lịch khám", "Web app cho phòng khám, 12.000 lượt đặt/tháng."], ["Sàn thương mại nội thất", "Website bán hàng, doanh thu online tăng 180%."], ["Dashboard quản lý kho", "Hệ thống kho realtime cho chuỗi 8 cửa hàng."], ["App giao đồ ăn", "App đặt món cho nhà hàng, 4.8 sao trên store."]];
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  function toast(msg) {
    var t = $("#toast"); if (!t) return;
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 3200);
  }

  /* Header + menu + back-to-top */
  var header = $("#site-header"), btt = $("#back-to-top");
  function onScroll() {
    var y = window.scrollY || 0;
    if (header) header.classList.toggle("scrolled", y > 24);
    if (btt) btt.classList.toggle("visible", y > 420);
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  if (btt) btt.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  var ham = $("#hamburger-btn"), nav = $("#main-nav");
  if (ham && nav) ham.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    ham.classList.toggle("is-open", open);
    ham.setAttribute("aria-expanded", String(open));
  });
  $$("#main-nav a").forEach(function (a) { a.addEventListener("click", function () { if (nav) nav.classList.remove("is-open"); }); });

  /* FAQ accordion */
  $$(".faq-item").forEach(function (item) {
    var btn = $(".faq-q", item), ans = $(".faq-a", item), ic = $(".ic", item);
    btn.addEventListener("click", function () {
      var open = item.classList.toggle("open");
      if (ic) ic.textContent = open ? "−" : "+";
    });
  });

  /* Counters */
  var counters = $$(".count");
  if ("IntersectionObserver" in window && counters.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, target = parseFloat(el.getAttribute("data-target")),
            dec = parseInt(el.getAttribute("data-decimal") || "0", 10), t0 = null;
        io.unobserve(el);
        function tick(ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / 1400, 1), v = target * (1 - Math.pow(1 - p, 3));
          el.textContent = dec ? v.toFixed(1) : Math.round(v).toLocaleString("vi-VN");
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = dec ? target.toFixed(1) : target.toLocaleString("vi-VN");
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { io.observe(c); });
  } else { counters.forEach(function (c) { c.textContent = c.getAttribute("data-target"); }); }

  /* Pricing filter + search */
  var currentFilter = "all";
  function applyPrice() {
    var q = ($("#price-search") ? $("#price-search").value : "").trim().toLowerCase(), shown = 0;
    $$("#price-body tr").forEach(function (row) {
      var ok = (currentFilter === "all" || row.getAttribute("data-cat") === currentFilter) &&
               (!q || row.getAttribute("data-name").indexOf(q) !== -1);
      row.style.display = ok ? "" : "none"; if (ok) shown++;
    });
    var empty = $("#price-empty"); if (empty) empty.style.display = shown ? "none" : "block";
  }
  $$(".filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      $$(".filter-btn").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active"); currentFilter = btn.getAttribute("data-filter"); applyPrice();
    });
  });
  var ps = $("#price-search"); if (ps) ps.addEventListener("input", applyPrice);

  /* Modal */
  var overlay = $("#modal-overlay"), mContent = $("#modal-content");
  var MODAL_TEXT = {
    privacy: { title: "Chính sách bảo mật (Demo)", body: "Trang Chính sách bảo mật là nội dung minh họa trong bản Frontend Demo. Không có dữ liệu cá nhân nào được thu thập, gửi đi hay lưu trữ. Form liên hệ chỉ kiểm tra dữ liệu ngay trên trình duyệt của bạn." },
    terms: { title: "Điều khoản dịch vụ (Demo)", body: "Trang Điều khoản dịch vụ là nội dung minh họa trong bản Frontend Demo. Giá trong bảng giá là giá tham khảo — giá cuối cùng được xác nhận khi trao đổi trực tiếp." }
  };
  function openModal(html) { if (!overlay) return; mContent.innerHTML = html; overlay.classList.add("show"); document.body.style.overflow = "hidden"; }
  function closeModal() { if (!overlay) return; overlay.classList.remove("show"); document.body.style.overflow = ""; }
  var mc = $("#modal-close"), mo = $("#modal-ok");
  if (mc) mc.addEventListener("click", closeModal);
  if (mo) mo.addEventListener("click", closeModal);
  if (overlay) overlay.addEventListener("click", function (e) { if (e.target === overlay) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-modal]"); if (!btn) return;
    var key = btn.getAttribute("data-modal");
    if (MODAL_TEXT[key]) { openModal("<h3>" + MODAL_TEXT[key].title + "</h3><p>" + MODAL_TEXT[key].body + "</p>"); return; }
    if (key.indexOf("service:") === 0) {
      var s = SERVICES[parseInt(key.split(":")[1], 10)];
      if (s) openModal("<h3>" + s[0] + "</h3><p>" + s[1] + "</p><p style='margin-top:10px'>Bấm “Liên hệ ngay” bên dưới để trao đổi chi tiết và nhận báo giá cho dịch vụ này.</p>");
      return;
    }
    if (key.indexOf("port:") === 0) {
      var p = PORTFOLIO[parseInt(key.split(":")[1], 10)], n = parseInt(key.split(":")[1], 10) + 1;
      if (p) openModal("<img src='assets/images/portfolio-" + n + ".jpg' alt='" + p[0] + "'><h3>" + p[0] + "</h3><p>" + p[1] + "</p>");
      return;
    }
  });

  /* Validation helpers */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PHONE_RE = /^(0[35789])[0-9]{8}$/;
  function msgFor(el) { var m = el.parentElement.querySelector(".msg"); return m; }
  function setErr(el, msg) {
    if (!el) return false;
    var m = msgFor(el);
    el.classList.remove("ok", "err");
    if (msg) { el.classList.add("err"); if (m) m.textContent = msg; return false; }
    el.classList.add("ok"); if (m) m.textContent = ""; return true;
  }
  function reqText(el, label) { return setErr(el, (!el.value.trim()) ? ("Vui lòng nhập " + label + ".") : ""); }
  function reqEmail(el) { return setErr(el, !el.value.trim() ? "Vui lòng nhập email." : (!EMAIL_RE.test(el.value.trim()) ? "Email chưa đúng định dạng (VD: ban@example.com)." : "")); }
  function reqPhone(el) { return setErr(el, !el.value.trim() ? "Vui lòng nhập số điện thoại." : (!PHONE_RE.test(el.value.trim().replace(/[\s.]/g, "")) ? "Số điện thoại phải có 10 số, bắt đầu bằng 03/05/07/08/09." : "")); }
  function reqSelect(el, label) { return setErr(el, !el.value ? ("Vui lòng chọn " + label + ".") : ""); }
  function showOk(form) { var ok = form ? form.querySelector(".form-ok") : $("#form-ok"); if (ok) ok.style.display = "block"; }

  /* "Chọn gói" prefill */
  $$("[data-package]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var pkg = btn.getAttribute("data-package");
      var note = $("#f-note");
      if (note) note.value = "Tôi muốn tư vấn gói: " + pkg;
      var form = $("#contact-form");
      if (form && form.getAttribute("data-form") === "modal") { openConsult(pkg); return; }
      var contact = $("#contact");
      if (contact) contact.scrollIntoView({ behavior: "smooth" });
      toast("Đã chọn gói “" + pkg.split(" — ")[0] + "” — điền form để gửi yêu cầu.");
    });
  });

  /* Lawyer consult modal form */
  function openConsult(pkg) {
    var wrap = $("#consult-form-wrap");
    if (!wrap) return;
    openModal("<h3>Yêu cầu tư vấn pháp lý</h3><p style='margin-bottom:14px'>Mọi thông tin được bảo mật tuyệt đối.</p><div id='consult-slot'></div>");
    var slot = $("#consult-slot");
    slot.innerHTML = wrap.innerHTML;
    var form = slot.querySelector("#contact-form");
    if (pkg) { var n = slot.querySelector("#f-note"); if (n) n.value = "Tôi muốn tư vấn gói: " + pkg; }
    wireForm(form, "modal");
  }
  var oc = $("#open-consult"); if (oc) oc.addEventListener("click", function () { openConsult(null); });

  /* Chip helpers */
  function wireChips(container, multi, onChange) {
    if (!container) return [];
    var chips = $$(".chip", container), sel = [];
    chips.forEach(function (c) {
      c.addEventListener("click", function () {
        if (multi) { c.classList.toggle("sel"); }
        else { chips.forEach(function (x) { x.classList.remove("sel"); }); c.classList.add("sel"); }
        sel = $$(".chip.sel", container).map(function (x) { return x.textContent.trim(); });
        if (onChange) onChange(sel);
      });
    });
    return sel;
  }

  /* Booking day chips (chef) */
  var dayBox = $("#day-chips");
  if (dayBox) {
    var days = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"], now = new Date(), html = "";
    for (var d = 0; d < 7; d++) {
      var dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() + d);
      html += '<button type="button" class="chip" data-day="' + dt.getDate() + "/" + (dt.getMonth() + 1) + '">' + days[dt.getDay()] + " " + dt.getDate() + "/" + (dt.getMonth() + 1) + "</button>";
    }
    dayBox.innerHTML = html;
  }

  /* Budget slider (designer) */
  var budget = $("#f-budget"), bval = $("#budget-val");
  if (budget && bval) budget.addEventListener("input", function () {
    bval.textContent = parseInt(budget.value, 10).toLocaleString("vi-VN") + "đ";
  });

  /* Step navigation: doctor timeline + musician wizard */
  function gotoStep(form, step, total) {
    $$(".tl-panel, .wz-panel", form).forEach(function (p) {
      p.style.display = (parseInt(p.getAttribute("data-panel"), 10) === step) ? "" : "none";
    });
    $$(".tl-step").forEach(function (s, i) { s.classList.toggle("on", i < step); });
    var bar = $("#wz-bar"), pct = $("#wz-pct");
    if (bar) bar.style.width = Math.round(step / total * 100) + "%";
    if (pct) pct.textContent = "Bước " + step + "/" + total + (step === 1 ? " — Chọn thể loại nhạc" : step === 2 ? " — Mô tả ý tưởng" : " — Thông tin liên hệ");
  }
  $$("[data-next]").forEach(function (b) {
    b.addEventListener("click", function () {
      var form = b.closest("form"), step = parseInt(b.getAttribute("data-next"), 10);
      if (step === 2) { var svc = $("#f-service"); if (!reqSelect(svc, "dịch vụ khám")) return; }
      if (step === 3) {
        if (!window._slot) { var sm = $("#slot-msg"); if (sm) sm.textContent = "Vui lòng chọn một khung giờ khám."; return; }
        var sm2 = $("#slot-msg"); if (sm2) sm2.textContent = "";
        var sum = $("#tl-summary");
        if (sum) sum.innerHTML = "Dịch vụ: <b>" + $("#f-service").value + "</b> · Giờ khám: <b>" + window._slot + "</b> — vui lòng xác nhận thông tin liên hệ.";
      }
      gotoStep(form, step, 3);
    });
  });
  $$("[data-wz]").forEach(function (b) {
    b.addEventListener("click", function () {
      var form = b.closest("form"), step = parseInt(b.getAttribute("data-wz"), 10);
      if (step === 2 && !(window._genre || []).length) { var gm = $("#genre-msg"); if (gm) gm.textContent = "Vui lòng chọn ít nhất một thể loại nhạc."; return; }
      if (step === 3) { var idea = $("#f-idea"); if (!reqText(idea, "mô tả ý tưởng")) return; }
      var gm2 = $("#genre-msg"); if (gm2) gm2.textContent = "";
      gotoStep(form, step, 3);
    });
  });
  window._slot = null; window._genre = [];
  wireChips($("#slot-chips"), false, function (s) { window._slot = s[0] || null; var m = $("#slot-msg"); if (m) m.textContent = ""; });
  wireChips($("#genre-chips"), false, function (s) { window._genre = s; var m = $("#genre-msg"); if (m) m.textContent = ""; });
  wireChips($("#goal-chips"), false, function (s) { window._goal = s[0] || null; var m = $("#goal-msg"); if (m) m.textContent = ""; });
  wireChips($("#time-chips"), false, function () { var m = $("#time-msg"); if (m) m.textContent = ""; });
  var svcChips = $("#service-chips");
  if (svcChips) wireChips(svcChips, true, function (sel) {
    var f = $("#chip-fields"); if (f) f.style.display = sel.length ? "" : "none";
    var m = $("#chip-msg"); if (m) m.textContent = "";
  });
  wireChips($("#day-chips"), false, function () { var m = $("#day-msg"); if (m) m.textContent = ""; showBookingFields(); });
  function showBookingFields() {
    var daySel = $$("#day-chips .chip.sel").length, timeSel = $$("#time-chips .chip.sel").length;
    var f = $("#booking-fields"); if (f) f.style.display = (daySel && timeSel) ? "" : "none";
  }
  if ($("#time-chips")) $$("#time-chips .chip").forEach(function (c) { c.addEventListener("click", showBookingFields); });

  /* Realtime validation (trainer) */
  var strictForm = document.querySelector('form[data-form="strict"]');
  if (strictForm) {
    ["f-name", "f-phone"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("input", function () {
        if (id === "f-name") reqText(el, "họ tên");
        else reqPhone(el);
      });
    });
  }

  /* Submit wiring */
  function wireForm(form, style) {
    if (!form || form._wired) return; form._wired = true;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      function g(id) { return form.querySelector("#" + id) || document.getElementById(id); }
      if (style === "inline") {
        ok = reqEmail(g("f-email"));
        if (ok) { var im = $("#inline-msg"); if (im) im.textContent = ""; }
        else { var im2 = $("#inline-msg"); if (im2) im2.textContent = "Email chưa đúng định dạng (VD: ban@example.com)."; }
      } else if (style === "chips") {
        var sel = $$("#service-chips .chip.sel");
        if (!sel.length) { var cm = $("#chip-msg"); if (cm) cm.textContent = "Vui lòng chọn ít nhất một loại buổi chụp."; ok = false; }
        ok = reqText(g("f-name"), "họ tên") && reqPhone(g("f-phone")) && ok;
      } else if (style === "split") {
        ok = reqText(g("f-name"), "họ tên") && reqPhone(g("f-phone")) && reqSelect(g("f-class"), "lớp học");
      } else if (style === "timeline") {
        ok = reqText(g("f-name"), "họ tên") && reqPhone(g("f-phone"));
      } else if (style === "booking") {
        if (!$$("#day-chips .chip.sel").length) { var dm = $("#day-msg"); if (dm) dm.textContent = "Vui lòng chọn ngày."; ok = false; }
        if (!$$("#time-chips .chip.sel").length) { var tm = $("#time-msg"); if (tm) tm.textContent = "Vui lòng chọn khung giờ."; ok = false; }
        ok = reqText(g("f-name"), "họ tên") && reqEmail(g("f-email")) && ok;
      } else if (style === "modal") {
        ok = reqText(g("f-name"), "họ tên") && reqPhone(g("f-phone")) && reqSelect(g("f-field"), "lĩnh vực tư vấn") && reqText(g("f-note"), "mô tả vụ việc");
      } else if (style === "hero-form") {
        ok = reqText(g("f-name"), "họ tên") && reqEmail(g("f-email")) && reqSelect(g("f-type"), "loại dự án");
      } else if (style === "wizard") {
        ok = reqText(g("f-name"), "họ tên") && reqPhone(g("f-phone"));
      } else if (style === "strict") {
        if (!window._goal) { var gm = $("#goal-msg"); if (gm) gm.textContent = "Vui lòng chọn một mục tiêu tập luyện."; ok = false; }
        ok = reqText(g("f-name"), "họ tên") && reqPhone(g("f-phone")) && ok;
      } else { /* card / generic */
        ok = reqText(g("f-name"), "họ tên") && reqPhone(g("f-phone")) && reqEmail(g("f-email"));
      }
      if (!ok) return;
      showOk(form);
      toast("Đã gửi thành công! Tôi sẽ liên hệ lại trong 24 giờ.");
      form.reset();
      if (style === "chips") { var f = $("#chip-fields"); if (f) f.style.display = "none"; $$("#service-chips .chip").forEach(function (c) { c.classList.remove("sel"); }); }
      if (style === "booking") { $$("#day-chips .chip, #time-chips .chip").forEach(function (c) { c.classList.remove("sel"); }); var bf = $("#booking-fields"); if (bf) bf.style.display = "none"; }
    });
  }
  var mainForm = $("#contact-form");
  if (mainForm) wireForm(mainForm, mainForm.getAttribute("data-form"));
})();
