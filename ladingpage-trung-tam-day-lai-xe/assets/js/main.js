/**
 * Trung Tâm Dạy Lái Xe Vạn Dặm — Landing Page (Vanilla JavaScript)
 * Frontend Demo only: no backend, no data is sent or stored.
 */
(function () {
  "use strict";

  /* ---------- Nội dung modal: chính sách + chi tiết khóa học ---------- */
  var POLICY_CONTENT = {
    privacy: {
      title: "Chính sách bảo mật (Demo)",
      body: "Trang Chính sách bảo mật là nội dung minh họa trong bản Frontend Demo. Trung Tâm Vạn Dặm cam kết không thu thập, lưu trữ hay chia sẻ thông tin cá nhân của học viên khi chưa có sự đồng ý. Mọi thông tin bạn nhập trong phiếu đăng ký chỉ hiển thị trên trình duyệt của bạn và không được gửi đi đâu."
    },
    terms: {
      title: "Điều khoản dịch vụ (Demo)",
      body: "Trang Điều khoản dịch vụ là nội dung minh họa trong bản Frontend Demo của Trung Tâm Vạn Dặm. Học viên vui lòng đăng ký trước ngày khai giảng 3 ngày; hủy hoặc đổi lịch miễn phí trước buổi học 2 tiếng. Giá hiển thị trên trang chỉ mang tính chất minh họa, giá chính thức được báo trước khi nhập học."
    },
    refund: {
      title: "Chính sách hoàn phí (Demo)",
      body: "Trang Chính sách hoàn phí là nội dung minh họa trong bản Frontend Demo. Học viên được hoàn 100% học phí nếu hủy trước ngày khai giảng. Sau khi đã học lý thuyết, hoàn 70% phần học phí thực hành chưa sử dụng. Học viên đã thi sát hạch không được hoàn phí."
    }
  };

  var SERVICE_DETAILS = {
    "b1": { title: "Bằng B1 — Số tự động", body: "<p>Học lái xe con số tự động dưới 9 chỗ ngồi, không được hành nghề lái xe.</p><ul><li>Thời gian: 3 tháng, khai giảng mỗi tuần</li><li>Lý thuyết: 600 câu hỏi + app ôn tập miễn phí</li><li>Thực hành: 710 km, xe Hyundai Accent 2024 số tự động</li><li>Học phí: từ 12.500.000đ, trả góp 0% chia 3 đợt</li><li>Phù hợp: người đi làm, gia đình, người mới bắt đầu</li></ul>" },
    "b2": { title: "Bằng B2 — Số sàn", body: "<p>Học lái xe con số sàn và số tự động dưới 9 chỗ, được hành nghề lái xe.</p><ul><li>Thời gian: 3–4 tháng, khai giảng mỗi tuần</li><li>Lý thuyết: 600 câu hỏi + app ôn tập miễn phí</li><li>Thực hành: 810 km, xe Toyota Vios 2023 số sàn</li><li>Học phí: từ 13.500.000đ, trả góp 0% chia 3 đợt</li><li>Phù hợp: người muốn lái được cả 2 loại xe, lái xe dịch vụ</li></ul>" },
    "c": { title: "Bằng C — Xe tải", body: "<p>Học lái xe tải, xe chuyên dùng có trọng tải thiết kế từ 3.500 kg trở lên.</p><ul><li>Thời gian: 5–6 tháng</li><li>Lý thuyết: 600 câu hỏi + app ôn tập miễn phí</li><li>Thực hành: 1.000 km, xe tải Hino 2022</li><li>Học phí: từ 16.800.000đ, trả góp 0% chia 3 đợt</li><li>Phù hợp: người muốn làm nghề lái xe tải, xe container</li></ul>" },
    "nang-hang": { title: "Nâng hạng B2 → C, D", body: "<p>Nâng hạng bằng lái để lái xe tải lớn và xe khách.</p><ul><li>Lên C: cần bằng B2 đủ 3 năm, học 3 tháng</li><li>Lên D: cần bằng B2 đủ 5 năm, học 3 tháng</li><li>Học phí: từ 8.500.000đ (lên C), 9.800.000đ (lên D)</li><li>Hồ sơ: photo bằng B2, CCCD, 6 ảnh 3×4, giấy khám sức khỏe</li></ul>" },
    "bo-tuc": { title: "Bổ túc tay lái 1 kèm 1", body: "<p>Có bằng rồi mà chưa tự tin? Giáo viên kèm riêng đúng điểm yếu của bạn.</p><ul><li>Hình thức: 1 giáo viên — 1 học viên, xe có phanh phụ</li><li>Nội dung: ghép xe, lùi chuồng, đường trường, cao tốc, lái ban đêm</li><li>Học phí: 350.000đ/giờ; gói 10 giờ 3.500.000đ</li><li>Lịch học: linh hoạt, đặt trước 1 ngày là có lịch</li></ul>" },
    "thi-thu": { title: "Thi thử sa hình & lý thuyết", body: "<p>Thi thử đúng quy trình sát hạch thật để biết mình yếu ở đâu trước ngày thi.</p><ul><li>Thi thử lý thuyết: 600 câu, chấm điểm ngay</li><li>Thi thử sa hình: đủ 11 bài, xe thi thật, chấm điểm từng lỗi</li><li>Kèm báo cáo lỗi chi tiết và hướng sửa</li><li>Học phí: từ 650.000đ/buổi; gói sa hình + đường trường 1.200.000đ</li></ul>" }
  };

  var QUIZ_ANSWERS = { q1: "b", q2: "c", q3: "a" };

  /* ---------- Toast ---------- */
  var toastTimer = null;
  function showToast(message) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 4000);
  }

  /* ---------- Modal dùng chung ---------- */
  var modal, modalTitle, modalBody;
  function openModal(title, bodyHtml) {
    if (!modal) return;
    modalTitle.textContent = title;
    modalBody.innerHTML = bodyHtml;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    var confirmBtn = document.getElementById("modal-confirm-btn");
    if (confirmBtn) confirmBtn.focus();
  }
  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function initModal() {
    modal = document.getElementById("demo-modal");
    modalTitle = document.getElementById("modal-title");
    modalBody = document.getElementById("modal-body");
    if (!modal) return;
    document.getElementById("modal-close-btn").addEventListener("click", closeModal);
    document.getElementById("modal-confirm-btn").addEventListener("click", closeModal);
    modal.querySelector("[data-modal-close]").addEventListener("click", closeModal);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });
  }

  /* ---------- Header + nút về đầu trang ---------- */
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

  /* ---------- Menu mobile ---------- */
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

  /* ---------- Cuộn mượt tới mục ---------- */
  function initSmoothScrolling() {
    var header = document.getElementById("site-header");
    var navLinks = document.querySelectorAll(".nav-link");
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

  /* ---------- Hiện dần khi cuộn ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Bộ đếm số liệu ---------- */
  function initCounters() {
    var counters = document.querySelectorAll(".counter");
    if (!counters.length) return;
    function animate(counter) {
      var target = parseInt(counter.getAttribute("data-target"), 10) || 0;
      var suffix = counter.getAttribute("data-suffix") || "";
      var duration = 1600, start = null;
      function tick(now) {
        if (!start) start = now;
        var p = Math.min((now - start) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        counter.textContent = Math.round(target * eased).toLocaleString("vi-VN") + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    if (!("IntersectionObserver" in window)) {
      counters.forEach(animate);
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { animate(entry.target); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { observer.observe(c); });
  }

  /* ---------- Điền sẵn form đăng ký ---------- */
  function prefillBooking(course, teacher, car) {
    var courseSelect = document.getElementById("bk-course");
    var teacherInput = document.getElementById("bk-teacher");
    var carInput = document.getElementById("bk-car");
    if (course && courseSelect) {
      var found = Array.prototype.some.call(courseSelect.options, function (opt) { return opt.value === course; });
      if (found) courseSelect.value = course;
    }
    if (teacher && teacherInput) teacherInput.value = teacher;
    if (car && carInput) carInput.value = car;
    var form = document.getElementById("dang-ky");
    if (form) form.scrollIntoView({ behavior: "smooth" });
  }

  function initPrefillButtons() {
    document.querySelectorAll("[data-book-service]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        prefillBooking(btn.getAttribute("data-book-service"), null, null);
        showToast("Đã chọn khóa học: " + btn.getAttribute("data-book-service") + ". Bạn chỉ cần điền tên và số điện thoại.");
      });
    });
    document.querySelectorAll("[data-book-car]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        prefillBooking(null, null, btn.getAttribute("data-book-car"));
        showToast("Đã chọn xe tập lái: " + btn.getAttribute("data-book-car") + ".");
      });
    });
    document.querySelectorAll("[data-book-teacher]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        prefillBooking(null, btn.getAttribute("data-book-teacher"), null);
        showToast("Đã chọn giáo viên: " + btn.getAttribute("data-book-teacher") + ".");
      });
    });
  }

  /* ---------- Chi tiết khóa học + chính sách + mạng xã hội ---------- */
  function initDetailModals() {
    document.querySelectorAll("[data-service-detail]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var d = SERVICE_DETAILS[btn.getAttribute("data-service-detail")];
        if (d) openModal(d.title, d.body);
      });
    });
    document.querySelectorAll("[data-policy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var p = POLICY_CONTENT[btn.getAttribute("data-policy")];
        if (p) openModal(p.title, "<p>" + p.body + "</p>");
      });
    });
    document.querySelectorAll("[data-social]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        showToast("Trang " + btn.getAttribute("data-social") + " của Trung Tâm Vạn Dặm (bản demo — chưa có link thật).");
      });
    });
  }

  /* ---------- Thư viện ảnh: bấm để xem lớn ---------- */
  function initGallery() {
    document.querySelectorAll(".gallery-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var img = btn.querySelector("img");
        var caption = btn.getAttribute("data-gallery") || "";
        var html = "";
        if (img) html += '<img src="' + img.getAttribute("src") + '" alt="' + img.getAttribute("alt") + '">';
        html += "<p>" + caption + " — Trung Tâm Dạy Lái Xe Vạn Dặm.</p>";
        openModal(caption, html);
      });
    });
  }

  /* ---------- Thi thử: chấm 3 câu trắc nghiệm ---------- */
  function initQuiz() {
    var form = document.getElementById("quiz-form");
    var result = document.getElementById("quiz-result");
    if (!form || !result) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var score = 0, answered = 0;
      Object.keys(QUIZ_ANSWERS).forEach(function (name) {
        var checked = form.querySelector('input[name="' + name + '"]:checked');
        var labels = form.querySelectorAll('input[name="' + name + '"]');
        labels.forEach(function (input) {
          var label = input.closest("label");
          if (!label) return;
          label.classList.remove("correct", "wrong");
          if (input.value === QUIZ_ANSWERS[name]) label.classList.add("correct");
          else if (input.checked) label.classList.add("wrong");
        });
        if (checked) {
          answered++;
          if (checked.value === QUIZ_ANSWERS[name]) score++;
        }
      });
      result.className = "quiz-result";
      if (answered < 3) {
        result.textContent = "Bạn mới trả lời " + answered + "/3 câu. Hãy trả lời hết rồi bấm chấm điểm nhé!";
        result.classList.add("mid");
        return;
      }
      if (score === 3) {
        result.textContent = "🎉 Xuất sắc! Bạn trả lời đúng 3/3 câu — lý thuyết đã sẵn sàng, chỉ còn thực hành nữa thôi.";
        result.classList.add("good");
      } else if (score === 2) {
        result.textContent = "👍 Khá tốt! Bạn đúng 2/3 câu. Ôn thêm biển báo và tốc độ là tự tin đi thi.";
        result.classList.add("mid");
      } else {
        result.textContent = "📖 Bạn đúng " + score + "/3 câu. Đừng lo — khóa học lý thuyết 600 câu của Vạn Dặm sẽ giúp bạn nắm chắc luật.";
        result.classList.add("bad");
      }
      showToast("Đã chấm bài thi thử: bạn đúng " + score + "/3 câu.");
    });
    var resetBtn = document.getElementById("quiz-reset-btn");
    if (resetBtn) resetBtn.addEventListener("click", function () {
      form.reset();
      result.textContent = "";
      result.className = "quiz-result";
      form.querySelectorAll("label.correct, label.wrong").forEach(function (l) {
        l.classList.remove("correct", "wrong");
      });
    });
  }

  /* ---------- Bảng giá: lọc + tìm kiếm ---------- */
  function initPricing() {
    var rows = Array.prototype.slice.call(document.querySelectorAll(".price-row"));
    var emptyMsg = document.getElementById("pricing-empty");
    var searchInput = document.getElementById("price-search");
    var activeFilter = "all";
    function applyFilter() {
      var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
      var visible = 0;
      rows.forEach(function (row) {
        var matchCategory = activeFilter === "all" || row.getAttribute("data-category") === activeFilter;
        var name = (row.getAttribute("data-name") || "").toLowerCase();
        var matchSearch = !q || name.indexOf(q) !== -1;
        var show = matchCategory && matchSearch;
        row.style.display = show ? "" : "none";
        if (show) visible++;
      });
      if (emptyMsg) emptyMsg.hidden = visible !== 0;
    }
    document.querySelectorAll(".price-filter").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".price-filter").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        activeFilter = btn.getAttribute("data-filter");
        applyFilter();
      });
    });
    if (searchInput) searchInput.addEventListener("input", applyFilter);
  }

  /* ---------- FAQ ---------- */
  function initFaq() {
    document.querySelectorAll(".faq-item").forEach(function (item) {
      var btn = item.querySelector(".faq-question");
      var answer = item.querySelector(".faq-answer");
      if (!btn || !answer) return;
      btn.addEventListener("click", function () {
        var isOpen = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
        answer.hidden = !isOpen;
      });
    });
  }

  /* ---------- Form đăng ký: kiểm tra dữ liệu ---------- */
  function initBookingForm() {
    var form = document.getElementById("booking-form");
    if (!form) return;
    var nameInput = document.getElementById("bk-name");
    var phoneInput = document.getElementById("bk-phone");
    var courseSelect = document.getElementById("bk-course");
    var successMsg = document.getElementById("form-success");
    function setError(input, errEl, message) {
      if (message) {
        input.classList.add("invalid");
        errEl.textContent = message;
        errEl.hidden = false;
      } else {
        input.classList.remove("invalid");
        errEl.textContent = "";
        errEl.hidden = true;
      }
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;
      var name = nameInput.value.trim();
      if (name.length < 2) {
        setError(nameInput, document.getElementById("err-name"), "Vui lòng nhập họ tên đầy đủ (tối thiểu 2 ký tự).");
        valid = false;
      } else setError(nameInput, document.getElementById("err-name"), "");
      var phone = phoneInput.value.replace(/[\s.]/g, "");
      if (!/^(0|\+84)(3|5|7|8|9)\d{8}$/.test(phone)) {
        setError(phoneInput, document.getElementById("err-phone"), "Số điện thoại chưa đúng. Nhập 10 chữ số, bắt đầu bằng 03, 05, 07, 08 hoặc 09.");
        valid = false;
      } else setError(phoneInput, document.getElementById("err-phone"), "");
      if (!courseSelect.value) {
        setError(courseSelect, document.getElementById("err-course"), "Vui lòng chọn khóa học muốn đăng ký.");
        valid = false;
      } else setError(courseSelect, document.getElementById("err-course"), "");
      if (!valid) {
        var firstInvalid = form.querySelector(".invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }
      var teacher = document.getElementById("bk-teacher").value.trim();
      var car = document.getElementById("bk-car").value.trim();
      var detail = "Đăng ký thành công! Cảm ơn " + name + " đã đăng ký khóa “" + courseSelect.value + "”" +
        (teacher ? " với " + teacher : "") + (car ? " — xe " + car : "") +
        ". Tư vấn viên sẽ gọi lại số " + phone + " trong 30 phút (giờ hành chính).";
      successMsg.textContent = detail;
      successMsg.hidden = false;
      showToast("Đã gửi đăng ký! Tư vấn viên sẽ gọi lại cho bạn trong 30 phút.");
      form.reset();
    });
    [nameInput, phoneInput, courseSelect].forEach(function (input) {
      if (!input) return;
      input.addEventListener("input", function () { input.classList.remove("invalid"); });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initModal();
    initHeaderAndBackToTop();
    initMobileMenu();
    initSmoothScrolling();
    initReveal();
    initCounters();
    initPrefillButtons();
    initDetailModals();
    initGallery();
    initQuiz();
    initPricing();
    initFaq();
    initBookingForm();
  });
})();
