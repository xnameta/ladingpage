/* Khách Sạn Hoàng Gia — main.js (JS thuần, không framework) */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var fmt = function (n) { return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "đ"; };

  /* ---------- Header + nút về đầu trang ---------- */
  var header = $("#site-header"), backTop = $("#back-to-top");
  function onScroll() {
    var y = window.scrollY || 0;
    header.classList.toggle("is-scrolled", y > 10);
    backTop.classList.toggle("is-visible", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  backTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* ---------- Menu mobile ---------- */
  var menuToggle = $("#menu-toggle"), mainNav = $("#main-nav");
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

  /* ---------- Toast ---------- */
  var toast = $("#toast"), toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 3800);
  }

  /* ---------- Modal dùng chung ---------- */
  var modal = $("#demo-modal"), modalTitle = $("#modal-title"), modalBody = $("#modal-body"),
      modalMedia = $("#modal-media"), modalImg = $("#modal-img"), modalCaption = $("#modal-caption"),
      modalBookBtn = $("#modal-book-btn"), modalConfirmBtn = $("#modal-confirm-btn");
  var modalBookRoom = null;
  function openModal(title, body, opts) {
    opts = opts || {};
    modalTitle.textContent = title;
    modalBody.textContent = body;
    if (opts.img) { modalImg.src = opts.img; modalImg.alt = opts.caption || title; modalMedia.hidden = false; }
    else { modalMedia.hidden = true; }
    if (opts.caption) { modalCaption.textContent = opts.caption; modalCaption.hidden = false; }
    else { modalCaption.hidden = true; }
    if (opts.bookRoom) { modalBookBtn.hidden = false; modalBookBtn.textContent = "Đặt " + opts.bookRoom; modalBookRoom = opts.bookRoom; }
    else { modalBookBtn.hidden = true; modalBookRoom = null; }
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }
  $("#modal-close-btn").addEventListener("click", closeModal);
  modalConfirmBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeModal(); });
  modalBookBtn.addEventListener("click", function () {
    if (modalBookRoom) { closeModal(); prefillRoom(modalBookRoom); }
  });

  /* ---------- Hero: chuyển ảnh mượt ---------- */
  var slides = $$(".hero-slide"), dots = $$(".hero-dot"), cur = 0, heroTimer = null;
  function goSlide(i) {
    slides[cur].classList.remove("is-active");
    dots[cur].classList.remove("is-active");
    cur = (i + slides.length) % slides.length;
    slides[cur].classList.add("is-active");
    dots[cur].classList.add("is-active");
  }
  function startHero() {
    clearInterval(heroTimer);
    heroTimer = setInterval(function () { goSlide(cur + 1); }, 6000);
  }
  dots.forEach(function (d, i) {
    d.addEventListener("click", function () { goSlide(i); startHero(); });
  });
  startHero();

  /* ---------- Bộ đếm số liệu ---------- */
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
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { runCounters(); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(statsEl);
  } else { runCounters(); }

  /* ---------- Vuốt hạng phòng ---------- */
  var track = $("#room-track");
  $("#swipe-prev").addEventListener("click", function () { track.scrollBy({ left: -360, behavior: "smooth" }); });
  $("#swipe-next").addEventListener("click", function () { track.scrollBy({ left: 360, behavior: "smooth" }); });

  /* ---------- Chi tiết hạng phòng ---------- */
  var ROOM_DETAILS = {
    deluxe: { name: "Phòng Deluxe Hướng Vườn", price: 1290000, body: "32 m² · 2 khách · Giường queen 1,6m\n\n• Ban công nhìn ra vườn hoa hồng\n• Bồn tắm đứng, máy sấy tóc, két an toàn\n• Trà chiều Đà Lạt miễn phí 15:00 – 17:00\n• Ăn sáng buffet & wifi tốc độ cao đã gồm trong giá" },
    executive: { name: "Phòng Executive Đồi Thông", price: 1890000, body: "42 m² · 2 khách · Giường king 1,8m\n\n• Cửa kính tràn nhìn thẳng đồi thông\n• Bồn tắm nằm, minibar miễn phí\n• Bàn làm việc view đồi, ghế đọc sách\n• Ăn sáng buffet & wifi tốc độ cao đã gồm trong giá" },
    suite: { name: "Suite Hoa Hồng", price: 2690000, body: "58 m² · 2 khách · Phòng khách riêng\n\n• Phòng khách + phòng ngủ tách biệt\n• Ban công hoa hồng, rượu vang chào mừng\n• Bồn tắm nằm view vườn, áo choàng lụa\n• Ăn sáng phục vụ tại phòng miễn phí" },
    family: { name: "Phòng Gia Đình Thông Reo", price: 2190000, body: "55 m² · 4 khách · 2 giường lớn\n\n• Hai giường đôi, góc chơi cho bé\n• Ăn sáng miễn phí cho 2 trẻ dưới 6 tuổi\n• Nôi em bé & ghế ăn dặm miễn phí theo yêu cầu\n• Gần thang máy, tiện cho gia đình có bé nhỏ" },
    honeymoon: { name: "Phòng Tuần Trăng Mật", price: 3190000, body: "62 m² · 2 khách · Bồn tắm đôi\n\n• Trang trí hoa tươi & nến khi nhận phòng\n• Bữa tối riêng trên sân thượng (1 bữa)\n• Check-out muộn tới 14:00 miễn phí\n• Tặng album ảnh kỷ niệm chụp tại khách sạn" },
    president: { name: "Phòng Tổng Thống", price: 8900000, body: "120 m² · 4 khách · 2 phòng ngủ\n\n• Toàn tầng áp mái, quản gia riêng 24/7\n• Phòng họp 10 chỗ, bếp riêng\n• Đưa đón sân bay & ăn sáng tại phòng miễn phí\n• Đặt trước ít nhất 3 ngày, cần xác nhận qua điện thoại" }
  };
  $$("[data-room-detail]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var d = ROOM_DETAILS[btn.getAttribute("data-room-detail")];
      if (!d) return;
      openModal(d.name + " — " + fmt(d.price) + "/đêm", d.body, { bookRoom: d.name });
    });
  });

  /* ---------- Đặt phòng: điền sẵn hạng phòng ---------- */
  var roomSelect = $("#room-select");
  function prefillRoom(roomName) {
    var opt = $$("#room-select option").find(function (o) { return o.value === roomName; });
    if (opt) { roomSelect.value = roomName; }
    updateSummary();
    document.getElementById("dat-phong").scrollIntoView({ behavior: "smooth" });
    showToast("Đã chọn " + roomName + " — chỉ cần chọn ngày rồi gửi yêu cầu.");
  }
  $$("[data-book-room]").forEach(function (btn) {
    btn.addEventListener("click", function () { prefillRoom(btn.getAttribute("data-book-room")); });
  });

  /* ---------- Bảng giá: lọc + tìm kiếm ---------- */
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
    emptyMsg.hidden = shown !== 0;
  }
  $$(".filter-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      $$(".filter-btn").forEach(function (x) { x.classList.remove("is-active"); });
      b.classList.add("is-active");
      activeFilter = b.getAttribute("data-filter");
      applyPriceFilter();
    });
  });
  searchInput.addEventListener("input", applyPriceFilter);

  /* ---------- FAQ ---------- */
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

  /* ---------- Form đặt phòng ---------- */
  var form = $("#booking-form"), checkin = $("#checkin"), checkout = $("#checkout"),
      guests = $("#guests"), nameInput = $("#booking-name"), phoneInput = $("#booking-phone"),
      summaryNights = $("#summary-nights"), summaryTotal = $("#summary-total"), formError = $("#form-error");
  function toISO(d) { return d.toISOString().slice(0, 10); }
  var today = new Date(), tomorrow = new Date(Date.now() + 86400000);
  checkin.min = toISO(today); checkout.min = toISO(tomorrow);
  checkin.value = toISO(today); checkout.value = toISO(tomorrow);
  function nightsBetween() {
    if (!checkin.value || !checkout.value) return 0;
    var diff = (new Date(checkout.value) - new Date(checkin.value)) / 86400000;
    return Math.round(diff);
  }
  function updateSummary() {
    var nights = nightsBetween();
    var opt = roomSelect.options[roomSelect.selectedIndex];
    var price = opt ? parseInt(opt.getAttribute("data-price") || "0", 10) : 0;
    if (nights > 0 && price > 0) {
      var total = nights * price;
      var discount = nights >= 3 ? Math.round(total * 0.1) : 0;
      summaryNights.textContent = nights + " đêm · " + opt.value + (discount ? " · Giảm 10% ở từ 3 đêm (−" + fmt(discount) + ")" : "");
      summaryTotal.textContent = "Tổng: " + fmt(total - discount);
    } else if (nights <= 0 && checkin.value && checkout.value) {
      summaryNights.textContent = "Ngày trả phòng phải sau ngày nhận phòng.";
      summaryTotal.textContent = "";
    } else {
      summaryNights.textContent = "Chọn ngày & hạng phòng để xem tổng tiền";
      summaryTotal.textContent = "";
    }
  }
  [checkin, checkout, roomSelect].forEach(function (el) { el.addEventListener("change", updateSummary); });
  updateSummary();

  function setInvalid(el, bad) { el.classList.toggle("is-invalid", !!bad); return !bad; }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    formError.hidden = true;
    var ok = true;
    ok = setInvalid(nameInput, (nameInput.value || "").trim().length < 2) && ok;
    var phone = (phoneInput.value || "").replace(/[\s.]/g, "");
    ok = setInvalid(phoneInput, !/^0\d{8,10}$/.test(phone)) && ok;
    ok = setInvalid(checkin, !checkin.value) && ok;
    ok = setInvalid(checkout, !checkout.value || nightsBetween() <= 0) && ok;
    ok = setInvalid(roomSelect, !roomSelect.value) && ok;
    if (!ok) {
      formError.textContent = "Vui lòng kiểm tra lại: họ tên (từ 2 ký tự), số điện thoại Việt Nam (bắt đầu bằng 0, 9–11 số), ngày trả phòng phải sau ngày nhận phòng và đã chọn hạng phòng.";
      formError.hidden = false;
      formError.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    var nights = nightsBetween();
    var opt = roomSelect.options[roomSelect.selectedIndex];
    var price = parseInt(opt.getAttribute("data-price") || "0", 10);
    var total = nights * price, discount = nights >= 3 ? Math.round(total * 0.1) : 0;
    openModal(
      "Đã nhận yêu cầu đặt phòng!",
      "Cảm ơn " + nameInput.value.trim() + " — lễ tân sẽ gọi tới " + phone + " trong 15 phút (08:00 – 22:00) để xác nhận.\n\n" +
      opt.value + " · " + nights + " đêm · " + guests.value + " khách\n" +
      "Nhận phòng: " + checkin.value + " · Trả phòng: " + checkout.value + "\n" +
      "Tổng dự kiến: " + fmt(total - discount) + (discount ? " (đã giảm 10%)" : "") + "\n\n" +
      "Lưu ý: đây là bản demo — yêu cầu chưa được gửi đi thật, lễ tân sẽ không gọi cho bạn."
    );
    showToast("Đã gửi yêu cầu đặt phòng — lễ tân sẽ gọi xác nhận.");
  });

  /* ---------- Thư viện ảnh (lightbox) ---------- */
  $$(".gallery-item").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openModal("Thư viện ảnh", "", {
        img: btn.getAttribute("data-gallery"),
        caption: btn.getAttribute("data-caption")
      });
    });
  });

  /* ---------- Các nút demo khác ---------- */
  var DEMO = {
    privacy: ["Chính sách bảo mật", "Mẫu demo — nội dung minh họa.\n\nChúng tôi chỉ dùng họ tên & số điện thoại bạn để lại để xác nhận đặt phòng, không chia sẻ cho bên thứ ba và không gửi tin nhắn quảng cáo khi chưa được bạn đồng ý."],
    terms: ["Điều khoản dịch vụ", "Mẫu demo — nội dung minh họa.\n\n• Nhận phòng 14:00, trả phòng 12:00.\n• Hủy miễn phí trước 48 giờ; trong 48 giờ giữ 1 đêm đầu.\n• Không hút thuốc trong phòng; không mang thú cưng trên 10kg.\n• Khách làm hư hỏng tài sản đền bù theo giá trị thực tế."],
    spa: ["Spa Thảo Mộc Hoàng Gia", "Mở cửa 09:00 – 21:00 mỗi ngày.\n\n• Massage đá nóng 60 phút — 450.000đ\n• Gội đầu dưỡng sinh 45 phút — 280.000đ\n• Xông hơi đá muối 30 phút — 180.000đ\n• Gói thư giãn 90 phút (massage + xông hơi) — 680.000đ\n\nĐặt trước 2 giờ qua lễ tân — khách ở khách sạn giảm 10%."],
    "spa-book": ["Đặt lịch spa", "Mẫu demo — chưa đặt lịch thật.\n\nĐể đặt liệu trình spa, vui lòng gọi lễ tân 0399xxxxxx hoặc ghi chú vào form đặt phòng phía trên. Khách ở khách sạn được giảm 10%."],
    pool: ["Hồ bơi vô cực", "Mở cửa 06:00 – 22:00 mỗi ngày, nước ấm 30°C.\n\n• Trẻ dưới 12 tuổi phải có người lớn đi cùng\n• Không mang đồ ăn & ly thủy tinh xuống hồ\n• Khăn tắm & tủ đồ miễn phí cho khách ở khách sạn"],
    menu: ["Thực đơn nhà hàng Thông Reo", "Mẫu demo — thực đơn minh họa.\n\nMón Việt: lẩu gà lá é 320.000đ, cơm lam gà nướng 180.000đ, bánh căn 60.000đ.\nMón Âu: bò lúc lắc 285.000đ, mì Ý truffle 195.000đ, salad vườn 120.000đ.\nTráng miệng: dâu tây kem tươi 85.000đ, sữa chua nếp cẩm 45.000đ.\n\nNhà hàng mở 06:30 – 22:00."],
    table: ["Đặt bàn nhà hàng", "Mẫu demo — chưa đặt bàn thật.\n\nĐể đặt bàn nhà hàng Thông Reo, vui lòng gọi 0399xxxxxx. Bàn view đồi thông nên đặt trước 1 ngày vào cuối tuần."],
    airport: ["Đưa đón sân bay Liên Khương", "Mẫu demo — chưa đặt xe thật.\n\nXe riêng 7 chỗ, 350.000đ/chiều, 30 phút từ sân bay về khách sạn. Miễn phí 1 chiều cho khách ở Suite trở lên hoặc ở từ 3 đêm. Đặt xe khi gửi form đặt phòng — ghi chú giờ bay của bạn."],
    breakfast: ["Buffet sáng Đà Lạt", "Mẫu demo — chưa đặt chỗ thật.\n\nBuffet sáng 06:30 – 10:30 mỗi ngày, 150.000đ/người (khách ngoài). Khách ở khách sạn đã gồm ăn sáng trong giá phòng."],
    hotpot: ["Lẩu gà lá é", "Mẫu demo — chưa đặt món thật.\n\nLẩu gà lá é 320.000đ/nồi (2–3 người), phục vụ tại nhà hàng Thông Reo 11:00 – 22:00. Đặt bàn trước qua 0399xxxxxx vào cuối tuần."],
    story: ["Câu chuyện Hoàng Gia", "Mẫu demo — nội dung minh họa.\n\nHoàng Gia bắt đầu năm 2011 từ một biệt thự Pháp cũ trên đồi thông. Gia đình chủ khách sạn giữ lại mái ngói, lò sưởi và vườn hoa hồng — rồi xây thêm 120 phòng quanh nó. Đến nay, nhiều khách quay lại mỗi năm, có người đã ở đây 10 mùa hoa đào."],
    facebook: ["Facebook — Khách Sạn Hoàng Gia", "Mẫu demo — chưa có trang Facebook thật.\n\nKhi dùng thật, thay nút này bằng link tới fanpage của khách sạn bạn."],
    instagram: ["Instagram — Khách Sạn Hoàng Gia", "Mẫu demo — chưa có trang Instagram thật.\n\nKhi dùng thật, thay nút này bằng link tới Instagram của khách sạn bạn."],
    zalo: ["Zalo — Khách Sạn Hoàng Gia", "Mẫu demo — chưa có Zalo thật.\n\nKhi dùng thật, thay nút này bằng link Zalo OA hoặc số điện thoại Zalo của khách sạn bạn."]
  };
  $$("[data-demo-action]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var d = DEMO[btn.getAttribute("data-demo-action")];
      if (d) openModal(d[0], d[1]);
    });
  });
})();
