/**
 * Tiếng Trung Giao Tiếp — Trung tâm tiếng Anh (Vanilla JavaScript)
 * Frontend Demo only: no backend, no data is sent or stored.
 */
(function () {
  "use strict";

  var DEMO_MESSAGES = {
    privacy: {
      title: "Chính sách bảo mật (Demo)",
      body: "Trang Chính sách bảo mật là nội dung minh họa trong bản Frontend Demo. Không có dữ liệu cá nhân nào được thu thập hoặc lưu trữ."
    },
    terms: {
      title: "Điều khoản dịch vụ (Demo)",
      body: "Trang Điều khoản dịch vụ là nội dung minh họa trong bản Frontend Demo của Tiếng Trung Giao Tiếp."
    }
  };

  var BRAND_NAME = "Tiếng Trung Giao Tiếp";


  function initToastAndSocial() {
    var toast = document.createElement("div");
    toast.className = "toast";
    toast.id = "demo-toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
    var toastTimer = null;
    window.showToast = function (msg) {
      toast.textContent = msg;
      toast.classList.add("show");
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 3200);
    };
    document.querySelectorAll("[data-social]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.showToast("Trang " + btn.getAttribute("data-social") + " của " + BRAND_NAME + " (Demo) — liên kết thật sẽ được cập nhật sau.");
      });
    });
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

  function initDemoModal() {
    var modal = document.getElementById("demo-modal");
    var modalTitle = document.getElementById("modal-title");
    var modalBody = document.getElementById("modal-body");
    var closeBtn = document.getElementById("modal-close-btn");
    var confirmBtn = document.getElementById("modal-confirm-btn");
    if (!modal || !modalTitle || !modalBody) return;

    function openModal(title, body) {
      modalTitle.textContent = title;
      modalBody.textContent = body;
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      if (confirmBtn) confirmBtn.focus();
    }

    function closeModal() {
      modal.hidden = true;
      document.body.style.overflow = "";
    }

    document.querySelectorAll("[data-demo-action]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-demo-action");
        var msg = DEMO_MESSAGES[key] || {
          title: "Thông báo Demo",
          body: "Tính năng này chỉ mô phỏng trên giao diện Frontend Demo."
        };
        openModal(msg.title, msg.body);
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (confirmBtn) confirmBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });

    return openModal;
  }

  function initPricingFilterAndSearch(openModal) {
    var tabs = document.querySelectorAll(".filter-tab");
    var searchInput = document.getElementById("service-search");
    var items = document.querySelectorAll(".pricing-item");
    var emptyState = document.getElementById("pricing-empty");
    var activeCategory = "all";

    function applyFilter() {
      var query = searchInput ? searchInput.value.trim().toLowerCase() : "";
      var visibleCount = 0;

      items.forEach(function (item) {
        var category = item.getAttribute("data-platform") || "";
        var searchText = (item.getAttribute("data-search") || "") + " " + item.textContent.toLowerCase();
        var matchCategory = activeCategory === "all" || category === activeCategory;
        var matchQuery = !query || searchText.includes(query);
        var show = matchCategory && matchQuery;
        item.classList.toggle("hidden", !show);
        if (show) visibleCount += 1;
      });

      if (emptyState) emptyState.classList.toggle("hidden", visibleCount > 0);
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        activeCategory = tab.getAttribute("data-filter") || "all";
        tabs.forEach(function (t) {
          var isActive = t === tab;
          t.classList.toggle("active", isActive);
          t.setAttribute("aria-selected", String(isActive));
        });
        applyFilter();
      });
    });

    if (searchInput) searchInput.addEventListener("input", applyFilter);

    function scrollToPricing() {
      var pricingSection = document.getElementById("pricing");
      var header = document.getElementById("site-header");
      if (!pricingSection) return;
      var offset = header ? header.offsetHeight : 72;
      var top = pricingSection.getBoundingClientRect().top + window.scrollY - offset + 2;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }

    // Course cards: "Xem học phí" -> filter pricing by level + scroll there.
    document.querySelectorAll("[data-explore-service]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var category = btn.getAttribute("data-explore-service");
        var matchingTab = Array.prototype.find.call(tabs, function (t) {
          return t.getAttribute("data-filter") === category;
        });
        if (matchingTab) matchingTab.click();
        scrollToPricing();
      });
    });

    // Pricing buttons -> prefill the trial form + scroll there + demo modal.
    document.querySelectorAll("[data-service-name]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var name = btn.getAttribute("data-service-name");
        var price = btn.getAttribute("data-service-price");
        var select = document.getElementById("booking-service");
        if (select) {
          var matched = false;
          Array.prototype.forEach.call(select.options, function (opt) {
            if (name.indexOf(opt.text) === 0 || opt.text.indexOf(name.split(" — ")[0]) === 0) {
              select.value = opt.value || opt.text;
              matched = true;
            }
          });
          if (!matched) {
            var opt = document.createElement("option");
            opt.text = name;
            opt.value = name;
            opt.selected = true;
            select.appendChild(opt);
          }
        }
        var bookingSection = document.getElementById("booking");
        var header = document.getElementById("site-header");
        if (bookingSection) {
          var offset = header ? header.offsetHeight : 72;
          var top = bookingSection.getBoundingClientRect().top + window.scrollY - offset + 2;
          window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
        }
        if (typeof window.openBookingModal === "function") { window.openBookingModal(name); return; }
        if (typeof openModal === "function") {
          openModal(
            name,
            "Học phí tham khảo: " + price + ". Khóa học đã được chọn sẵn trong phiếu đăng ký học thử — bạn chỉ cần điền họ tên và số điện thoại. Đây là bản Frontend Demo nên đăng ký chưa được gửi đi thật."
          );
        }
      });
    });
  }

  function initBookingForm(openModal) {
    var form = document.getElementById("booking-form");
    var errorBox = document.getElementById("booking-error");
    var successBox = document.getElementById("booking-success");
    if (!form) return;

    var dateInput = document.getElementById("booking-date");
    if (dateInput) {
      var today = new Date();
      var yyyy = today.getFullYear();
      var mm = String(today.getMonth() + 1).padStart(2, "0");
      var dd = String(today.getDate()).padStart(2, "0");
      dateInput.min = yyyy + "-" + mm + "-" + dd;
    }

    function showError(msg) {
      if (!errorBox) return;
      errorBox.textContent = msg;
      errorBox.classList.remove("hidden");
    }

    function clearError() {
      if (!errorBox) return;
      errorBox.textContent = "";
      errorBox.classList.add("hidden");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearError();
      if (successBox) successBox.classList.add("hidden");

      var nameEl = document.getElementById("booking-name");
      var name = nameEl ? nameEl.value.trim() : "bạn";
      var phone = document.getElementById("booking-phone").value.trim();
      var service = document.getElementById("booking-service").value;
      var date = dateInput ? dateInput.value : "";
      var time = document.getElementById("booking-time").value;

      if (nameEl && !name) {
        showError("Vui lòng nhập họ tên của bạn.");
        document.getElementById("booking-name").focus();
        return;
      }
      if (!phone || phone.replace(/[\s.]/g, "").length < 9) {
        showError("Vui lòng nhập số điện thoại hợp lệ (tối thiểu 9 số) để cố vấn học tập liên hệ.");
        document.getElementById("booking-phone").focus();
        return;
      }
      if (!service) {
        showError("Vui lòng chọn một khóa học.");
        document.getElementById("booking-service").focus();
        return;
      }

      var when = "chưa chọn ngày cụ thể";
      if (date) {
        var parts = date.split("-");
        when = parts[2] + "/" + parts[1] + "/" + parts[0];
        if (time) when += " · " + time;
      } else if (time) {
        when = "khung giờ " + time;
      }

      // Inline success notice (demo) + modal.
      if (successBox) {
        successBox.textContent = "✓ Đăng ký học thử thành công (Demo)! Cảm ơn " + name + " — cố vấn học tập sẽ gọi lại số " + phone + " trong 24 giờ làm việc.";
        successBox.classList.remove("hidden");
        successBox.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      if (typeof openModal === "function") {
        openModal(
          "Đăng ký học thử thành công (Demo)",
          "Cảm ơn " + name + "! Yêu cầu học thử khóa \"" + service + "\" (" + when + ") đã được ghi nhận trong bản Demo. Trong bản thật, cố vấn học tập sẽ gọi lại số " + phone + " trong 24 giờ để xếp lịch kiểm tra đầu vào. Không có dữ liệu nào được gửi đi hay lưu trữ."
        );
      }
      form.reset();
    });
  }

  function initFaqAccordion() {
    var items = document.querySelectorAll(".faq-item");
    items.forEach(function (item) {
      var btn = item.querySelector(".faq-question");
      var answer = item.querySelector(".faq-answer");
      if (!btn || !answer) return;

      btn.addEventListener("click", function () {
        var willOpen = !item.classList.contains("is-open");

        items.forEach(function (other) {
          if (other !== item) {
            other.classList.remove("is-open");
            var otherBtn = other.querySelector(".faq-question");
            var otherAns = other.querySelector(".faq-answer");
            if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
            if (otherAns) otherAns.hidden = true;
          }
        });

        item.classList.toggle("is-open", willOpen);
        btn.setAttribute("aria-expanded", String(willOpen));
        answer.hidden = !willOpen;
      });
    });
  }

  function initScrollRevealAndCounters() {
    var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var reveals = document.querySelectorAll(".reveal");
    var counters = document.querySelectorAll("[data-counter]");

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      reveals.forEach(function (el) { el.classList.add("is-visible"); });
      counters.forEach(function (el) {
        el.textContent = parseInt(el.getAttribute("data-counter"), 10).toLocaleString("vi-VN") + (el.getAttribute("data-suffix") || "");
      });
      return;
    }

    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    reveals.forEach(function (el) { revealObserver.observe(el); });

    function animateCounter(el) {
      var target = parseInt(el.getAttribute("data-counter"), 10);
      var suffix = el.getAttribute("data-suffix") || "";
      if (isNaN(target)) return;
      var duration = 1100;
      var startTime = performance.now();

      function update(now) {
        var progress = Math.min((now - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = Math.round(target * eased);
        el.textContent = current.toLocaleString("vi-VN") + suffix;
        if (progress < 1) requestAnimationFrame(update);
      }

      requestAnimationFrame(update);
    }

    var statsSection = document.getElementById("statistics");
    if (statsSection && counters.length > 0) {
      var animated = false;
      var statsObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !animated) {
            animated = true;
            counters.forEach(animateCounter);
            statsObserver.disconnect();
          }
        });
      }, { threshold: 0.25 });
      statsObserver.observe(statsSection);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initHeaderAndBackToTop();
    initMobileMenu();
    initSmoothScrolling();
    var openModal = initDemoModal();
    initPricingFilterAndSearch(openModal);
    initBookingForm(openModal);
    initFaqAccordion();
    initToastAndSocial();
    document.querySelectorAll(".gallery-item").forEach(function (fig) {
      fig.style.cursor = "pointer";
      fig.addEventListener("click", function () {
        var cap = fig.querySelector(".gallery-caption strong");
        var sub = fig.querySelector(".gallery-caption span");
        if (typeof openModal === "function") {
          openModal(cap ? cap.textContent : "Thư viện ảnh",
            (sub ? sub.textContent : "") + " — Ảnh minh họa trong bản Frontend Demo của " + BRAND_NAME + ".");
        }
      });
    });
    initScrollRevealAndCounters();
  });
})();

/* Form mở bằng modal (Tiếng Trung Giao Tiếp) */
(function () {
  var modal = document.getElementById("booking-modal");
  if (!modal) return;
  var form = document.getElementById("booking-form");
  function openBooking(prefill) {
    if (prefill) {
      var sel = document.getElementById("booking-service");
      if (sel) {
        var matched = false;
        Array.prototype.forEach.call(sel.options, function (opt) {
          if (prefill.indexOf(opt.text) === 0 || opt.text.indexOf(prefill.split(" — ")[0]) === 0) { sel.value = opt.value || opt.text; matched = true; }
        });
        if (!matched) { var o = document.createElement("option"); o.text = prefill; o.value = prefill; o.selected = true; sel.appendChild(o); }
      }
    }
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    var nameInput = document.getElementById("booking-name");
    if (nameInput) nameInput.focus();
  }
  function closeBooking() { modal.hidden = true; document.body.style.overflow = ""; }
  window.openBookingModal = openBooking;
  document.querySelectorAll("[data-open-booking]").forEach(function (btn) {
    btn.addEventListener("click", function (e) { e.preventDefault(); openBooking(btn.getAttribute("data-open-booking") || ""); });
  });
  var closeBtn = document.getElementById("booking-modal-close");
  if (closeBtn) closeBtn.addEventListener("click", closeBooking);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeBooking(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeBooking(); });
  if (form) {
    form.addEventListener("submit", function () {
      setTimeout(function () {
        var ok = document.getElementById("booking-success");
        if (ok && !ok.classList.contains("hidden")) closeBooking();
      }, 900);
    });
  }
})();
