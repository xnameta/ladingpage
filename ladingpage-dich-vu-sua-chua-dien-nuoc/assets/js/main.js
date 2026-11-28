
/* Sửa Chữa Điện Nước 24/7 — Landing Page (Vanilla JS, Frontend Demo: không gửi dữ liệu đi đâu) */
(function(){
"use strict";
var BRAND="Sửa Chữa Điện Nước 24/7";
function $(s,c){return (c||document).querySelector(s)}
function $$(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))}

/* ---------- Header + menu + back to top ---------- */
var header=$("#site-header"),backTop=$("#back-to-top");
function onScroll(){var y=window.scrollY||0;
  if(header)header.classList.toggle("scrolled",y>24);
  if(backTop)backTop.classList.toggle("visible",y>420);}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();
if(backTop)backTop.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"})});
var burger=$("#hamburger-btn"),nav=$("#main-nav");
if(burger&&nav){burger.addEventListener("click",function(){
  var open=nav.classList.toggle("is-open");burger.classList.toggle("is-open",open);
  burger.setAttribute("aria-expanded",open?"true":"false");});
  $$("a",nav).forEach(function(a){a.addEventListener("click",function(){nav.classList.remove("is-open")})});}

/* ---------- Toast ---------- */
var toastEl=$("#toast"),toastTimer=null;
function toast(msg){if(!toastEl)return;toastEl.textContent=msg;toastEl.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(function(){toastEl.classList.remove("show")},3600);}

/* ---------- Modal (chi tiết dịch vụ / chính sách / form bảo vệ) ---------- */
var overlay=$("#modal-overlay"),modalTitle=$("#modal-title"),modalBody=$("#modal-body"),modalPrice=$("#modal-price"),modalCta=$("#modal-cta");
function openModal(title,bodyHtml,price,ctaLabel,ctaAction){if(!overlay)return;
  modalTitle.textContent=title;modalBody.innerHTML=bodyHtml;
  if(modalPrice)modalPrice.textContent=price||"";
  if(modalCta){if(ctaLabel){modalCta.style.display="";modalCta.textContent=ctaLabel;
    modalCta.onclick=function(){closeModal();if(ctaAction)ctaAction();};}
    else{modalCta.style.display="none";}}
  overlay.classList.add("open");document.body.style.overflow="hidden";}
function closeModal(){if(!overlay)return;overlay.classList.remove("open");document.body.style.overflow="";}
$$(".modal-close").forEach(function(b){b.addEventListener("click",closeModal)});
if(overlay)overlay.addEventListener("click",function(e){if(e.target===overlay)closeModal()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeModal()});

/* ---------- Chính sách (footer) ---------- */
var POLICY={
  privacy:{t:"Chính sách bảo mật (Demo)",b:"Trang Chính sách bảo mật là nội dung minh họa trong bản Frontend Demo. "+BRAND+" cam kết không thu thập, lưu trữ hay chia sẻ thông tin cá nhân của khách hàng khi chưa có sự đồng ý. Mọi thông tin bạn nhập trong form chỉ hiển thị trên trình duyệt của bạn và không được gửi đi đâu."},
  terms:{t:"Điều khoản dịch vụ (Demo)",b:"Trang Điều khoản dịch vụ là nội dung minh họa trong bản Frontend Demo của "+BRAND+". Giá hiển thị trên trang chỉ mang tính chất minh họa, giá chính thức được báo trước khi thực hiện dịch vụ. Hủy hoặc đổi lịch miễn phí trước giờ hẹn 2 tiếng (đối với dịch vụ đặt lịch)."},
  shipping:{t:"Chính sách giao hàng (Demo)",b:"Trang Chính sách giao hàng là nội dung minh họa trong bản Frontend Demo của "+BRAND+". Giao hàng nội thành trong 2 giờ với đơn đủ điều kiện; đơn tỉnh giao qua đối tác vận chuyển, phí tính theo thực tế. Bạn được kiểm tra hàng trước khi trả tiền."}
};
$$("[data-policy]").forEach(function(el){el.addEventListener("click",function(e){e.preventDefault();
  var p=POLICY[el.getAttribute("data-policy")];if(p)openModal(p.t,"<p>"+p.b+"</p>","");});});
$$("[data-social]").forEach(function(el){el.addEventListener("click",function(e){e.preventDefault();
  toast("Kênh "+el.getAttribute("data-social")+" của "+BRAND+" sẽ cập nhật sau — liên hệ hotline 0399xxxxxx nhé!");});});

/* ---------- Chi tiết dịch vụ ---------- */
$$("[data-service]").forEach(function(btn){btn.addEventListener("click",function(){
  var card=btn.closest(".svc-card");if(!card)return;
  var name=$("h3",card).textContent,desc=$("p",card).textContent,price=$(".svc-price",card).textContent;
  openModal(name,"<p>"+desc+"</p><p>Đội ngũ "+BRAND+" tư vấn chi tiết, báo giá rõ ràng trước khi làm — không phát sinh ngoài thỏa thuận.</p>",price,"Đặt dịch vụ này",function(){
    prefillService(name);
    var f=$("#booking-form");if(f)f.scrollIntoView({behavior:"smooth",block:"center"});
    toast("Đã điền sẵn dịch vụ “"+name+"” vào form đặt lịch.");});});});

/* ---------- Gallery: bấm xem lớn ---------- */
$$(".gallery-item").forEach(function(item){item.addEventListener("click",function(){
  var img=$("img",item),cap=$("figcaption",item);
  openModal(cap?cap.textContent:"Hình ảnh","<p><img src='"+img.getAttribute("src")+"' alt='' style='width:100%;border-radius:10px'></p><p>"+(cap?cap.textContent:"")+" — "+BRAND+".</p>","");});});

/* ---------- FAQ ---------- */
$$(".faq-item").forEach(function(item){var q=$(".faq-q",item);
  q.addEventListener("click",function(){
    var wasOpen=item.classList.contains("open");
    $$(".faq-item").forEach(function(i){i.classList.remove("open")});
    if(!wasOpen)item.classList.add("open");});});

/* ---------- Bộ đếm ---------- */
function animateCounter(el){var target=parseFloat(el.getAttribute("data-target")),suffix=el.getAttribute("data-suffix")||"";
  var dur=1400,start=null;
  function step(ts){if(!start)start=ts;var p=Math.min((ts-start)/dur,1);
    el.textContent=Math.round(target*(0.2+0.8*p))+suffix;
    if(p<1)requestAnimationFrame(step);else el.textContent=target+suffix;}
  requestAnimationFrame(step);}
var counters=$$(".counter .num");
if("IntersectionObserver" in window&&counters.length){
  var io=new IntersectionObserver(function(entries){entries.forEach(function(en){
    if(en.isIntersecting){animateCounter(en.target);io.unobserve(en.target);}});},{threshold:.4});
  counters.forEach(function(c){io.observe(c)});}

/* ---------- Bảng giá: lọc + tìm kiếm ---------- */
var priceRows=$$(".pricing-table tbody tr"),emptyMsg=$("#pricing-empty");
function applyPricingFilter(){var cat=window.__priceCat||"Tất cả";
  var q=(($("#pricing-search")||{}).value||"").toLowerCase().trim();var shown=0;
  priceRows.forEach(function(r){var okCat=(cat==="Tất cả"||r.getAttribute("data-cat")===cat);
    var okQ=!q||r.textContent.toLowerCase().indexOf(q)>-1;
    r.style.display=(okCat&&okQ)?"":"none";if(okCat&&okQ)shown++;});
  if(emptyMsg)emptyMsg.style.display=shown?"none":"block";}
$$(".filter-chip").forEach(function(chip){chip.addEventListener("click",function(){
  $$(".filter-chip").forEach(function(c){c.classList.remove("active")});chip.classList.add("active");
  window.__priceCat=chip.getAttribute("data-filter");applyPricingFilter();});});
var searchInput=$("#pricing-search");
if(searchInput)searchInput.addEventListener("input",applyPricingFilter);

/* ---------- Form: validate chung ---------- */
function validateField(f){var wrap=f.closest(".field");if(!wrap)return true;
  var ok=true,val=(f.value||"").trim();
  if(f.hasAttribute("required")&&!val)ok=false;
  if(f.type==="tel"&&val&&!/^0\d{9}$/.test(val.replace(/[\s.]/g,"")))ok=false;
  if(f.type==="email"&&val&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val))ok=false;
  wrap.classList.toggle("invalid",!ok);return ok;}
function bindValidation(form){if(!form)return;
  $$("input,select,textarea",form).forEach(function(f){
    f.addEventListener("input",function(){validateField(f)});
    f.addEventListener("change",function(){validateField(f)});});}

/* Điền sẵn dịch vụ vào form đặt lịch */
function prefillService(name){var form=$("#booking-form");if(!form)return;
  var sel=$("select",form);
  if(sel){for(var i=0;i<sel.options.length;i++){if(sel.options[i].text.indexOf(name)>-1||name.indexOf(sel.options[i].text)>-1){sel.selectedIndex=i;break;}}}
  var note=$("#field-note",form)||$("textarea",form);
  if(note&&!note.value)note.value="Tôi muốn đặt dịch vụ: "+name;}

/* ---------- Form đặt lịch chính ---------- */
var bookingForm=$("#booking-form");
if(bookingForm){bindValidation(bookingForm);
  bookingForm.addEventListener("submit",function(e){e.preventDefault();
    var ok=true;$$("input,select,textarea",bookingForm).forEach(function(f){if(!validateField(f))ok=false;});
    if(!ok){toast("Vui lòng kiểm tra lại các trường tô đỏ.");return;}
    var name=($("#field-name",bookingForm)||{}).value||"bạn";
    $("#form-success").style.display="block";
    toast("Cảm ơn "+name+"! "+BRAND+" sẽ liên hệ lại qua số 0399xxxxxx trong thời gian sớm nhất.");
    bookingForm.reset();updateTimeline(0);});}

/* ---------- Form nhiều bước (wizard) ---------- */
var wizard=$("#wizard-form");
if(wizard){bindValidation(wizard);
  var steps=$$(".wizard-step",wizard),cur=0;
  function showStep(n){cur=n;steps.forEach(function(s,i){s.classList.toggle("active",i===n)});
    $$(".wstep",wizard).forEach(function(w,i){w.classList.toggle("active",i===n);w.classList.toggle("done",i<n);});}
  $$("[data-wizard-next]",wizard).forEach(function(b){b.addEventListener("click",function(){
    var ok=true;$$("input,select,textarea",steps[cur]).forEach(function(f){if(!validateField(f))ok=false;});
    if(!ok){toast("Vui lòng điền đủ thông tin ở bước này.");return;}
    if(cur<steps.length-1)showStep(cur+1);});});
  $$("[data-wizard-prev]",wizard).forEach(function(b){b.addEventListener("click",function(){if(cur>0)showStep(cur-1);});});
  wizard.addEventListener("submit",function(e){e.preventDefault();
    var ok=true;$$("input,select,textarea",wizard).forEach(function(f){if(!validateField(f))ok=false;});
    if(!ok){toast("Vui lòng kiểm tra lại các trường tô đỏ.");return;}
    var nm=($("#field-name",wizard)||{}).value||"bạn";
    $("#form-success").style.display="block";
    toast("Cảm ơn "+nm+"! Báo giá cấu hình sẽ gửi tới bạn trong 30 phút.");
    wizard.reset();showStep(0);});
  showStep(0);}

/* ---------- Form inline (nhận voucher) ---------- */
var inlineForm=$("#inline-form");
if(inlineForm){bindValidation(inlineForm);
  inlineForm.addEventListener("submit",function(e){e.preventDefault();
    var email=$("input[type=email]",inlineForm);
    if(!validateField(email)){toast("Vui lòng nhập đúng địa chỉ email.");return;}
    toast("Voucher 10% đã gửi tới "+email.value+" — kiểm tra hộp thư nhé!");inlineForm.reset();});}

/* ---------- Chip chọn dịch vụ (vệ sinh) ---------- */
var chipInfo=$("#chip-info");
$$(".svc-chip").forEach(function(chip){chip.addEventListener("click",function(){
  $$(".svc-chip").forEach(function(c){c.classList.remove("active")});chip.classList.add("active");
  if(chipInfo)chipInfo.innerHTML="<b>"+chip.textContent+"</b> — "+chip.getAttribute("data-desc")+" <b>"+chip.getAttribute("data-price")+"</b>";
  prefillService(chip.textContent);});});

/* ---------- Timeline (chuyển nhà): điền form thì sáng bước ---------- */
function updateTimeline(done){$$(".timeline li").forEach(function(li,i){li.classList.toggle("done",i<done);});}
var timelineForm=$("#booking-form");
if(timelineForm&&$("#move-timeline")){
  $$("input,select,textarea",timelineForm).forEach(function(f){
    f.addEventListener("input",function(){
      var filled=$$("input,select,textarea",timelineForm).filter(function(x){return (x.value||"").trim()}).length;
      updateTimeline(Math.min(4,Math.ceil(filled/1.5)));});});}

/* ---------- Form mở bằng modal (bảo vệ) ---------- */
var quoteModal=$("#quote-modal");
function openQuoteForm(){if(!quoteModal)return;quoteModal.classList.add("open");document.body.style.overflow="hidden";}
function closeQuoteForm(){if(!quoteModal)return;quoteModal.classList.remove("open");document.body.style.overflow="";}
$$("[data-open-quote]").forEach(function(b){b.addEventListener("click",function(e){e.preventDefault();openQuoteForm();});});
$$("#quote-modal .modal-close").forEach(function(b){b.addEventListener("click",closeQuoteForm)});
if(quoteModal)quoteModal.addEventListener("click",function(e){if(e.target===quoteModal)closeQuoteForm()});
var quoteForm=$("#quote-form");
if(quoteForm){bindValidation(quoteForm);
  quoteForm.addEventListener("submit",function(e){e.preventDefault();
    var ok=true;$$("input,select,textarea",quoteForm).forEach(function(f){if(!validateField(f))ok=false;});
    if(!ok){toast("Vui lòng kiểm tra lại các trường tô đỏ.");return;}
    closeQuoteForm();quoteForm.reset();
    toast("Đã nhận yêu cầu báo giá! "+BRAND+" sẽ khảo sát miễn phí và gửi phương án trong 24 giờ.");});}

/* ---------- Flash sale đếm ngược ---------- */
var cd=$("#countdown");
if(cd){function tick(){var now=new Date(),end=new Date();end.setHours(23,59,59,999);
    var s=Math.max(0,Math.floor((end-now)/1000));
    var h=String(Math.floor(s/3600)).padStart(2,"0"),m=String(Math.floor(s%3600/60)).padStart(2,"0"),ss=String(s%60).padStart(2,"0");
    cd.textContent=h+":"+m+":"+ss;}
  tick();setInterval(tick,1000);}

/* ---------- Slider Trước / Sau (vệ sinh) ---------- */
var baRange=$("#ba-range"),baAfter=$("#ba-after");
if(baRange&&baAfter){baRange.addEventListener("input",function(){
  baAfter.style.width=baRange.value+"%";});}


/* Nút "Đặt ngay" trên thẻ dịch vụ */
$$("[data-book]").forEach(function(b){b.addEventListener("click",function(){
  var card=b.closest(".svc-card");var name=card?$("h3",card).textContent:"";
  if(document.getElementById("quote-modal")){openQuoteForm();return;}
  prefillService(name);
  var f=$("#booking-form")||$("#wizard-form");
  if(f)f.scrollIntoView({behavior:"smooth",block:"center"});
  toast("Đã điền sẵn dịch vụ “"+name+"” — hoàn tất form để gửi yêu cầu.");});});

/* ---------- Nút CTA cuộn tới form ---------- */
$$("[data-scroll-form]").forEach(function(b){b.addEventListener("click",function(e){e.preventDefault();
  var f=$("#booking-form")||$("#inline-form")||$("#wizard-form");
  if(f)f.scrollIntoView({behavior:"smooth",block:"center"});});});
})();
