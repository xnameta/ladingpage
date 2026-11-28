/**
 * Thương Mại Điện Tử — Spa & Làm Đẹp Landing Page (Vanilla JavaScript)
 * Frontend Demo only: no backend, no data is sent or stored.
 */
(function () {
  "use strict";

  var DEMO_MESSAGES = {
    privacy: {
      title: "Chính sách bảo mật (Demo)",
      body: "Trang Chính sách bảo mật là nội dung minh họa trong bản Frontend Demo. Thương Mại Điện Tử cam kết không thu thập, lưu trữ hay chia sẻ thông tin cá nhân của khách hàng khi chưa có sự đồng ý. Mọi thông tin bạn nhập trong phiếu đặt lịch chỉ hiển thị trên trình duyệt của bạn và không được gửi đi đâu."
    },
    terms: {
      title: "Điều khoản dịch vụ (Demo)",
      body: "Trang Điều khoản dịch vụ là nội dung minh họa trong bản Frontend Demo của Thương Mại Điện Tử. Khách hàng vui lòng đặt lịch trước 2–3 tiếng; hủy hoặc đổi lịch miễn phí trước giờ hẹn 2 tiếng. Giá hiển thị trên trang chỉ mang tính chất minh họa, giá chính thức được báo trước khi thực hiện dịch vụ."
    }
  };

  // Nhóm dịch vụ trên thẻ (data-explore-service) chưa có tab lọc riêng thì
  // thuộc nhóm "Làm đẹp" trên bảng giá (Triệt lông, Dưỡng thể, Chăm sóc móng).
  var EXPLORE_CATEGORY_FALLBACK = {};

  function initHeaderAndBackToTop() {
    var header = document.getElementById("site-header");
    var backToTop = document.getElementById("back-to-top");

    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) {
        header.classList.toggle("scrolled", y > 24);
      }
      if (backToTop) {
        backToTop.classList.toggle("visible", y > 420);
      }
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
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        closeMenu();
      }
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
          navLinks.forEach(function (l) {
            l.classList.remove("active");
          });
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
      if (e.key === "Escape" && !modal.hidden) {
        closeModal();
      }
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

      if (emptyState) {
        emptyState.classList.toggle("hidden", visibleCount > 0);
      }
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

    if (searchInput) {
      searchInput.addEventListener("input", applyFilter);
    }

    function scrollToPricing() {
      var pricingSection = document.getElementById("pricing");
      var header = document.getElementById("site-header");
      if (!pricingSection) return;
      var offset = header ? header.offsetHeight : 76;
      var top = pricingSection.getBoundingClientRect().top + window.scrollY - offset + 2;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }

    // Service cards: "Xem giá" -> filter pricing by category + scroll there.
    document.querySelectorAll("[data-explore-service]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var category = btn.getAttribute("data-explore-service");
        var filterValue = EXPLORE_CATEGORY_FALLBACK[category] || category;
        var matchingTab = Array.prototype.find.call(tabs, function (t) {
          return t.getAttribute("data-filter") === filterValue;
        });
        if (matchingTab) {
          matchingTab.click();
        }
        scrollToPricing();
      });
    });

    // Pricing "Đặt lịch" buttons -> prefill the booking form + scroll there.
    document.querySelectorAll("[data-service-name]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var name = btn.getAttribute("data-service-name");
        var price = btn.getAttribute("data-service-price");
        var select = document.getElementById("booking-service");
        if (select) {
          var matched = false;
          Array.prototype.forEach.call(select.options, function (opt) {
            if (opt.text === name) {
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
          var offset = header ? header.offsetHeight : 76;
          var top = bookingSection.getBoundingClientRect().top + window.scrollY - offset + 2;
          window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
        }
        if (typeof openModal === "function") {
          openModal(
            name,
            "Mức giá tham khảo: " + price + ". Dịch vụ đã được chọn sẵn trong phiếu đặt lịch bên dưới — bạn chỉ cần điền họ tên và số điện thoại. Đây là bản Frontend Demo nên lịch hẹn chưa được gửi đi thật."
          );
        }
      });
    });
  }

  function initBookingForm(openModal) {
    var form = document.getElementById("booking-form");
    var errorBox = document.getElementById("booking-error");
    if (!form) return;

    // Earliest selectable date is today.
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

      var name = document.getElementById("booking-name").value.trim();
      var phone = document.getElementById("booking-phone").value.trim();
      var service = document.getElementById("booking-service").value;
      var date = dateInput ? dateInput.value : "";
      var time = document.getElementById("booking-time").value;

      if (!name) {
        showError("Vui lòng nhập họ tên của bạn.");
        document.getElementById("booking-name").focus();
        return;
      }
      if (!phone || phone.replace(/[\s.]/g, "").length < 9) {
        showError("Vui lòng nhập số điện thoại hợp lệ (tối thiểu 9 số) để nhân viên liên hệ xác nhận.");
        document.getElementById("booking-phone").focus();
        return;
      }
      if (!service) {
        showError("Vui lòng chọn một dịch vụ.");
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

      if (typeof openModal === "function") {
        openModal(
          "Đặt lịch thành công (Demo)",
          "Cảm ơn " + name + "! Yêu cầu đặt lịch \"" + service + "\" (" + when + ") đã được ghi nhận trong bản Demo. Trong bản thật, nhân viên Thương Mại Điện Tử sẽ gọi lại số " + phone + " trong 15 phút để xác nhận. Không có dữ liệu nào được gửi đi hay lưu trữ."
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
      reveals.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    reveals.forEach(function (el) {
      revealObserver.observe(el);
    });

    function formatVi(n) {
      return n.toLocaleString("vi-VN");
    }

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
        el.textContent = formatVi(current) + suffix;
        if (progress < 1) {
          requestAnimationFrame(update);
        }
      }

      requestAnimationFrame(update);
    }

    var statsSection = document.getElementById("statistics");
    if (statsSection && counters.length > 0) {
      var animated = false;
      var statsObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting && !animated) {
              animated = true;
              counters.forEach(animateCounter);
              statsObserver.disconnect();
            }
          });
        },
        { threshold: 0.25 }
      );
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
    initScrollRevealAndCounters();
  });
})();


// ---- Bo sung nhom 7: toast, lightbox, slider, multistep, chips, modal dat phong ----
(function () {
  "use strict";
  function initToast() {
    var toast = document.getElementById("toast");
    if (!toast) return;
    var timer = null;
    document.querySelectorAll("[data-toast]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        toast.textContent = btn.getAttribute("data-toast") || "";
        toast.hidden = false;
        requestAnimationFrame(function () { toast.classList.add("show"); });
        if (timer) clearTimeout(timer);
        timer = setTimeout(function () {
          toast.classList.remove("show");
          setTimeout(function () { toast.hidden = true; }, 300);
        }, 2600);
      });
    });
  }
  function initLightbox() {
    var box = document.getElementById("lightbox");
    var img = document.getElementById("lightbox-img");
    var closeBtn = document.getElementById("lightbox-close");
    if (!box || !img) return;
    function close() { box.hidden = true; document.body.style.overflow = ""; }
    document.querySelectorAll(".gallery-item img").forEach(function (el) {
      el.addEventListener("click", function () {
        img.src = el.src; img.alt = el.alt || "";
        box.hidden = false; document.body.style.overflow = "hidden";
      });
    });
    if (closeBtn) closeBtn.addEventListener("click", close);
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden) close(); });
  }
  function initHeroSlider() {
    var slider = document.getElementById("hero-slider");
    if (!slider) return;
    var slides = slider.querySelectorAll(".hero-slide");
    var dots = slider.querySelectorAll(".dot");
    if (slides.length < 2) return;
    var i = 0;
    setInterval(function () {
      slides[i].classList.remove("active");
      if (dots[i]) dots[i].classList.remove("active");
      i = (i + 1) % slides.length;
      slides[i].classList.add("active");
      if (dots[i]) dots[i].classList.add("active");
    }, 4000);
  }
  function initMultistep() {
    var form = document.querySelector("form[data-multistep], #booking-form");
    if (!form || !form.querySelector(".form-step")) return;
    var steps = form.querySelectorAll(".form-step");
    var fill = document.getElementById("multistep-fill");
    var status = document.getElementById("multistep-status");
    function go(n) {
      steps.forEach(function (s) { s.classList.toggle("active", parseInt(s.getAttribute("data-step"), 10) === n); });
      if (fill) fill.style.width = (n / steps.length * 100) + "%";
      if (status) status.textContent = "Bước " + n + " trên " + steps.length;
    }
    form.querySelectorAll("[data-next-step]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = parseInt(btn.getAttribute("data-next-step"), 10);
        if (next === 2) {
          var name = document.getElementById("booking-name");
          var phone = document.getElementById("booking-phone");
          var err = document.getElementById("booking-error");
          if (!name.value.trim()) { err.textContent = "Vui lòng nhập họ tên của bạn."; err.classList.remove("hidden"); name.focus(); return; }
          if (!phone.value.trim() || phone.value.replace(/[\s.]/g, "").length < 9) { err.textContent = "Vui lòng nhập số điện thoại hợp lệ (tối thiểu 9 số)."; err.classList.remove("hidden"); phone.focus(); return; }
          err.classList.add("hidden");
        }
        go(next);
      });
    });
    form.querySelectorAll("[data-prev-step]").forEach(function (btn) {
      btn.addEventListener("click", function () { go(parseInt(btn.getAttribute("data-prev-step"), 10)); });
    });
  }
  function initChips() {
    var select = document.getElementById("booking-service");
    if (!select) return;
    var chips = document.querySelectorAll("[data-chip-service]");
    if (!chips.length) return;
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.classList.remove("active"); });
        chip.classList.add("active");
        select.value = chip.getAttribute("data-chip-service");
      });
    });
  }
  function initBookingModal() {
    var modal = document.getElementById("booking-modal");
    if (!modal) return;
    function open() { modal.hidden = false; document.body.style.overflow = "hidden"; }
    function close() { modal.hidden = true; document.body.style.overflow = ""; }
    document.querySelectorAll("[data-open-booking]").forEach(function (btn) {
      btn.addEventListener("click", open);
    });
    modal.querySelectorAll("[data-close-booking]").forEach(function (btn) {
      btn.addEventListener("click", close);
    });
    modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) close(); });
    // Nut "Dat lich" tren bang gia: dien san form roi mo modal dat phong (chan handler mac dinh).
    document.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest("[data-service-name]") : null;
      if (!btn) return;
      e.stopPropagation(); e.preventDefault();
      var name = btn.getAttribute("data-service-name");
      var select = document.getElementById("booking-service");
      if (select) {
        var matched = false;
        Array.prototype.forEach.call(select.options, function (opt) {
          if (opt.text === name) { select.value = opt.value || opt.text; matched = true; }
        });
        if (!matched) { var opt = document.createElement("option"); opt.text = name; opt.value = name; opt.selected = true; select.appendChild(opt); }
      }
      open();
    }, true);
    var form = document.getElementById("booking-form");
    if (form) form.addEventListener("submit", function () { setTimeout(close, 400); });
  }
  document.addEventListener("DOMContentLoaded", function () {
    initToast(); initLightbox(); initHeroSlider(); initMultistep(); initChips(); initBookingModal();
  });
})();
