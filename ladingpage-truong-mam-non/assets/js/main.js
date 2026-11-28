/**
 * Mầm Non Cầu Vồng — Trường mầm non Landing Page (Vanilla JavaScript)
 * Frontend Demo only: không backend, không dữ liệu nào được gửi đi hay lưu trữ.
 */
(function () {
  "use strict";

  var POLICY_TEXTS = {
    privacy: {
      title: "Chính sách bảo mật (Demo)",
      body: "Trang Chính sách bảo mật là nội dung minh họa trong bản Frontend Demo. Mầm Non Cầu Vồng cam kết không thu thập, lưu trữ hay chia sẻ thông tin cá nhân của phụ huynh và các bé khi chưa có sự đồng ý. Mọi thông tin nhập trong phiếu đăng ký chỉ hiển thị trên trình duyệt của bạn và không được gửi đi đâu."
    },
    terms: {
      title: "Điều khoản dịch vụ (Demo)",
      body: "Trang Điều khoản dịch vụ là nội dung minh họa trong bản Frontend Demo của Mầm Non Cầu Vồng. Phụ huynh vui lòng đăng ký tham quan trước 1 ngày; bé được học thử 1 buổi miễn phí. Học phí tháng đầu giảm 10%, bé thứ hai trong gia đình giảm 10% học phí. Bé nghỉ từ 5 ngày liên tiếp vì ốm (có giấy khám) được trừ tiền ăn vào tháng sau."
    }
  };

  var SERVICE_DETAILS = {
    "Chơi sáng tạo & xếp hình": "Bé xây dựng với LEGO, khối gỗ và đồ chơi lắp ghép theo chủ đề mỗi tuần: xây nhà, xây cầu, xây thành phố. Hoạt động rèn tư duy không gian, sự kiên nhẫn và khả năng làm việc nhóm — bé học cách chia sẻ đồ chơi và cùng bạn hoàn thành một công trình.",
    "Kể chuyện & đọc sách": "Góc đọc sách ấm cúng với hơn 300 đầu truyện tranh song ngữ. Cô kể chuyện mỗi ngày, bé tập kể lại bằng lời của mình và đóng vai nhân vật. Hoạt động giúp bé giàu vốn từ, tự tin nói trước lớp và yêu thích sách từ nhỏ.",
    "Vận động ngoài trời": "Mỗi sáng bé tập thể dục, chạy nhảy, đá bóng và chơi trò chơi vận động trên sân cỏ 500 m² có mái che. Vận động đều giúp bé khỏe mạnh, ăn ngon, ngủ sâu và rèn tính kỷ luật khi chơi theo nhóm.",
    "Làm quen chữ & số": "Dành cho bé 5 – 6 tuổi chuẩn bị vào lớp 1. Bé làm quen chữ cái và con số qua trò chơi: ghép chữ, đếm hạt, tìm số — nhẹ nhàng, không áp lực, không bài tập về nhà. Cuối khóa bé đọc được chữ đơn giản và đếm thành thạo đến 100.",
    "Âm nhạc & múa": "Bé hát, múa và làm quen nhạc cụ đơn giản như trống nhỏ, chuông tay. Mỗi tháng bé biểu diễn một tiết mục cho ba mẹ xem — giúp bé tự tin, cảm thụ âm nhạc và rèn trí nhớ qua giai điệu.",
    "Mỹ thuật & thủ công": "Tô màu, nặn đất sét, cắt dán, in hình lá cây — bé rèn khéo tay và óc tưởng tượng. Mỗi tuần bé mang một tác phẩm về nhà khoe ba mẹ, tác phẩm đẹp được trưng bày ở góc triển lãm của lớp."
  };

  var modalOverlay = document.getElementById("modal-overlay");
  var modalTitle = document.getElementById("modal-title");
  var modalBody = document.getElementById("modal-body");
  var modalClose = document.getElementById("modal-close");
  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  var lastFocused = null;

  function openModal(title, bodyHtml) {
    lastFocused = document.activeElement;
    modalTitle.textContent = title;
    modalBody.innerHTML = bodyHtml;
    modalOverlay.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
    var prefillBtn = modalBody.querySelector("[data-modal-prefill]");
    if (prefillBtn) {
      prefillBtn.addEventListener("click", function () {
        prefillClass(prefillBtn.getAttribute("data-modal-prefill"));
        closeModal();
      });
    }
  }

  function closeModal() {
    modalOverlay.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 4500);
  }

  function scrollToForm() {
    var form = document.getElementById("admission-form");
    if (!form) return;
    form.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function prefillClass(value) {
    var select = document.getElementById("child-class");
    if (!select) return;
    var found = false;
    for (var i = 0; i < select.options.length; i++) {
      if (select.options[i].text === value || select.options[i].value === value) {
        select.selectedIndex = i;
        found = true;
        break;
      }
    }
    if (!found) {
      var opt = document.createElement("option");
      opt.text = value;
      opt.selected = true;
      select.appendChild(opt);
    }
    scrollToForm();
    showToast("Đã chọn “" + value + "” trong phiếu đăng ký — ba mẹ điền nốt thông tin nhé!");
  }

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
    if (backToTop) {
      backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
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
    var header = document.getElementById("site-header");
    var navLinks = document.querySelectorAll(".nav-link");
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener("click", function (e) {
        var targetId = anchor.getAttribute("href");
        if (!targetId || targetId === "#") return;
        var target = document.querySelector(targetId);
        if (!target) return;
        e.preventDefault();
        var offset = header ? header.offsetHeight : 76;
        var top = target.getBoundingClientRect().top + window.scrollY - offset + 2;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
        if (anchor.classList.contains("nav-link")) {
          navLinks.forEach(function (l) { l.classList.remove("active"); });
          anchor.classList.add("active");
        }
      });
    });
  }

  function initCounters() {
    var counters = document.querySelectorAll(".count");
    if (!counters.length) return;
    function animate(el) {
      var target = parseInt(el.getAttribute("data-target"), 10) || 0;
      var start = null;
      var duration = 1400;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / duration, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target;
      }
      requestAnimationFrame(step);
    }
    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animate(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (el) { observer.observe(el); });
    } else {
      counters.forEach(animate);
    }
  }

  function initFaq() {
    document.querySelectorAll(".faq-item").forEach(function (item) {
      var btn = item.querySelector(".faq-q");
      var answer = item.querySelector(".faq-a");
      if (!btn || !answer) return;
      btn.addEventListener("click", function () {
        var isOpen = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
        answer.style.maxHeight = isOpen ? answer.scrollHeight + "px" : "0px";
      });
    });
  }

  function initPricing() {
    var searchInput = document.getElementById("price-search");
    var rows = Array.prototype.slice.call(document.querySelectorAll("#price-table tbody tr"));
    var noResult = document.getElementById("no-result");
    var activeFilter = "all";
    function applyFilter() {
      var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
      var visible = 0;
      rows.forEach(function (row) {
        var matchCategory = activeFilter === "all" || row.getAttribute("data-category") === activeFilter;
        var haystack = (row.getAttribute("data-name") || "") + " " + row.textContent;
        var matchQuery = !q || haystack.toLowerCase().indexOf(q) !== -1;
        var show = matchCategory && matchQuery;
        row.style.display = show ? "" : "none";
        if (show) visible++;
      });
      if (noResult) noResult.hidden = visible !== 0;
    }
    document.querySelectorAll(".filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        activeFilter = btn.getAttribute("data-filter") || "all";
        applyFilter();
      });
    });
    if (searchInput) searchInput.addEventListener("input", applyFilter);
  }

  function initServiceButtons() {
    document.querySelectorAll("[data-service-detail]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var name = btn.getAttribute("data-service-detail");
        var price = btn.getAttribute("data-service-price") || "";
        var detail = SERVICE_DETAILS[name] || "Chương trình dành cho bé tại Mầm Non Cầu Vồng.";
        openModal(name,
          "<p>" + detail + "</p>" +
          (price ? "<p class=\"modal-price\">" + price + "</p>" : "") +
          "<p>Ba mẹ muốn cho bé trải nghiệm thử 1 buổi miễn phí?</p>" +
          "<button type=\"button\" class=\"btn btn-primary\" data-modal-prefill=\"" + name.replace(/"/g, "&quot;") + "\">🎈 Đăng ký học thử miễn phí</button>");
      });
    });
    document.querySelectorAll("[data-service-prefill]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        prefillClass(btn.getAttribute("data-service-prefill"));
      });
    });
    document.querySelectorAll("[data-price-prefill]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        prefillClass(btn.getAttribute("data-price-prefill"));
      });
    });
  }

  function initGallery() {
    document.querySelectorAll("[data-gallery]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var src = btn.getAttribute("data-gallery");
        var caption = btn.getAttribute("data-caption") || "";
        var img = btn.querySelector("img");
        var alt = img ? img.getAttribute("alt") || "" : "";
        openModal("Cơ sở vật chất",
          "<img src=\"" + src + "\" alt=\"" + alt.replace(/"/g, "&quot;") + "\">" +
          "<p>" + caption + "</p>" +
          "<p>Ba mẹ muốn xem tận mắt? <a href=\"#tuyen-sinh\" id=\"gallery-cta\">Đăng ký tham quan miễn phí</a> — bé được học thử 1 buổi.</p>");
        var cta = document.getElementById("gallery-cta");
        if (cta) {
          cta.addEventListener("click", function (e) {
            e.preventDefault();
            closeModal();
            scrollToForm();
          });
        }
      });
    });
  }

  function initPoliciesAndToasts() {
    document.querySelectorAll("[data-policy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-policy");
        var text = POLICY_TEXTS[key];
        if (text) openModal(text.title, "<p>" + text.body + "</p>");
      });
    });
    document.querySelectorAll("[data-toast]").forEach(function (el) {
      el.addEventListener("click", function () {
        showToast(el.getAttribute("data-toast"));
      });
    });
  }

  function initModal() {
    if (!modalOverlay) return;
    modalClose.addEventListener("click", closeModal);
    modalOverlay.addEventListener("click", function (e) {
      if (e.target === modalOverlay) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modalOverlay.hidden) closeModal();
    });
  }

  function initForm() {
    var form = document.getElementById("admission-form");
    if (!form) return;
    var fields = {
      "parent-name": { el: document.getElementById("parent-name"), err: document.getElementById("err-parent-name"), validate: function (v) { return v.trim().length >= 2 ? "" : "Ba mẹ nhập họ tên đầy đủ nhé (ít nhất 2 ký tự)."; } },
      "parent-phone": { el: document.getElementById("parent-phone"), err: document.getElementById("err-parent-phone"), validate: function (v) { var d = v.replace(/\D/g, ""); return /^0\d{9}$/.test(d) ? "" : "Số điện thoại chưa đúng — ba mẹ nhập 10 số, bắt đầu bằng số 0 nhé."; } },
      "child-name": { el: document.getElementById("child-name"), err: document.getElementById("err-child-name"), validate: function (v) { return v.trim().length >= 2 ? "" : "Ba mẹ nhập tên bé nhé (ít nhất 2 ký tự)."; } },
      "child-age": { el: document.getElementById("child-age"), err: document.getElementById("err-child-age"), validate: function (v) { return v ? "" : "Ba mẹ chọn tuổi của bé nhé."; } }
    };
    function validateOne(key) {
      var f = fields[key];
      var msg = f.validate(f.el.value);
      f.err.textContent = msg;
      f.el.closest(".field").classList.toggle("invalid", !!msg);
      return !msg;
    }
    Object.keys(fields).forEach(function (key) {
      fields[key].el.addEventListener("blur", function () { validateOne(key); });
      fields[key].el.addEventListener("input", function () {
        if (fields[key].err.textContent) validateOne(key);
      });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      Object.keys(fields).forEach(function (key) { if (!validateOne(key)) ok = false; });
      var success = document.getElementById("form-success");
      if (!ok) {
        success.hidden = true;
        showToast("Phiếu còn thiếu thông tin — ba mẹ kiểm tra lại các ô màu đỏ nhé!");
        var firstInvalid = form.querySelector(".field.invalid input, .field.invalid select");
        if (firstInvalid) firstInvalid.focus();
        return;
      }
      var childName = document.getElementById("child-name").value.trim();
      var childClass = document.getElementById("child-class").value || "chưa chọn lớp cụ thể";
      success.textContent = "🎉 Cảm ơn ba mẹ! Phiếu đăng ký tham quan cho bé " + childName + " (" + childClass + ") đã được ghi nhận (bản demo — không gửi đi đâu). Nhà trường sẽ gọi lại trong 24 giờ để hẹn lịch!";
      success.hidden = false;
      showToast("🎉 Đã ghi nhận đăng ký cho bé " + childName + "!");
      form.reset();
      success.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  initHeaderAndBackToTop();
  initMobileMenu();
  initSmoothScrolling();
  initCounters();
  initFaq();
  initPricing();
  initServiceButtons();
  initGallery();
  initPoliciesAndToasts();
  initModal();
  initForm();
})();
