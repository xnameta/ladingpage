/* Mẫu landing page — JS thuần, không backend. Mọi form chỉ là demo. */
(function(){
"use strict";
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
function toast(msg){var t=$("#toast");if(!t)return;t.textContent=msg;t.classList.add("show");clearTimeout(t._tm);t._tm=setTimeout(function(){t.classList.remove("show")},2800)}
window.__toast=toast;
/* Menu mobile */
var burger=$("#hamburger-btn"),nav=$("#main-nav");
if(burger&&nav){burger.addEventListener("click",function(){var open=nav.classList.toggle("open");burger.setAttribute("aria-expanded",open?"true":"false")});
$$("a",nav).forEach(function(a){a.addEventListener("click",function(){nav.classList.remove("open")})})}
/* Bộ đếm số liệu */
function fmtCount(v,isDec){return isDec?v.toFixed(1).replace(".",","):Math.round(v).toLocaleString("vi-VN")}
function animateCount(el){var target=parseFloat(el.getAttribute("data-count")||"0"),suffix=el.getAttribute("data-suffix")||"",dur=1400,start=null,isDec=target%1!==0;
function step(ts){if(!start)start=ts;var p=Math.min((ts-start)/dur,1),v=target*(0.2+0.8*p*p);el.textContent=fmtCount(v,isDec)+suffix;if(p<1)requestAnimationFrame(step)}
requestAnimationFrame(step)}
var stats=$("#statistics");
if(stats&&"IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){$$(".stat b",stats).forEach(animateCount);io.disconnect()}})},{threshold:.3});io.observe(stats)}
else{$$(".stat b").forEach(function(el){var t=parseFloat(el.getAttribute("data-count")||"0");el.textContent=fmtCount(t,t%1!==0)+(el.getAttribute("data-suffix")||"")})}
/* FAQ */
$$(".faq-item").forEach(function(item){var q=$(".faq-q",item);if(!q)return;q.addEventListener("click",function(){var was=item.classList.contains("open");$$(".faq-item").forEach(function(i){i.classList.remove("open")});if(!was)item.classList.add("open")})});
/* Bảng giá: lọc + tìm kiếm */
var tabs=$$(".filter-tab"),search=$("#service-search"),items=$$(".pricing-item"),empty=$("#pricing-empty");
function applyPricing(){var f=$(".filter-tab.active")?$(".filter-tab.active").getAttribute("data-filter"):"all";var q=search?search.value.trim().toLowerCase():"";var shown=0;
items.forEach(function(it){var cat=it.getAttribute("data-cat")||"",name=(it.getAttribute("data-name")||"").toLowerCase();var ok=(f==="all"||cat===f)&&(!q||name.indexOf(q)>-1);it.classList.toggle("hidden",!ok);if(ok)shown++});
if(empty)empty.classList.toggle("show",shown===0)}
tabs.forEach(function(t){t.addEventListener("click",function(){tabs.forEach(function(x){x.classList.remove("active");x.setAttribute("aria-selected","false")});t.classList.add("active");t.setAttribute("aria-selected","true");applyPricing()})});
if(search)search.addEventListener("input",applyPricing);
/* Modal chung */
var modal=$("#modal"),mTitle=$("#modal-title"),mBody=$("#modal-body"),mImg=$("#modal-img");
function openModal(title,bodyHtml,img){if(!modal)return;if(mTitle)mTitle.textContent=title;if(mBody)mBody.innerHTML=bodyHtml||"";if(mImg){if(img){mImg.src=img;mImg.style.display="block"}else{mImg.style.display="none"}}modal.classList.add("open");document.body.style.overflow="hidden"}
function closeModal(){if(!modal)return;modal.classList.remove("open");document.body.style.overflow=""}
window.__openModal=openModal;window.__closeModal=closeModal;
if(modal){$$(".modal-close",modal).forEach(function(b){b.addEventListener("click",closeModal)});$(".modal-backdrop",modal).addEventListener("click",closeModal);document.addEventListener("keydown",function(e){if(e.key==="Escape")closeModal()})}
/* Nút xem chi tiết dịch vụ */
$$("[data-detail]").forEach(function(btn){btn.addEventListener("click",function(){var img=btn.getAttribute("data-img")||"";openModal(btn.getAttribute("data-title")||"Chi tiết",btn.getAttribute("data-detail")||"",img)})});
/* Nút điền sẵn form (Đặt lịch / chọn dịch vụ) */
$$("[data-service-name]").forEach(function(btn){btn.addEventListener("click",function(){var name=btn.getAttribute("data-service-name");var sel=$("#booking-service")||$("#form-service");if(sel){var opt=$$("option",sel).find(function(o){return o.value===name||o.textContent.indexOf(name.split("—")[0].trim())>-1});if(opt)sel.value=opt.value;else{var o2=document.createElement("option");o2.value=name;o2.textContent=name;o2.selected=true;sel.appendChild(o2)}}
var target=$("#booking")||$("#booking-form");if(target)target.scrollIntoView({behavior:"smooth",block:"start"});toast("Đã chọn: "+name)})});
/* Link chính sách / MXH */
$$("[data-policy]").forEach(function(el){el.addEventListener("click",function(e){e.preventDefault();openModal(el.getAttribute("data-policy"),el.getAttribute("data-policy-text")||"Nội dung đang được cập nhật. Vui lòng liên hệ 0399xxxxxx để biết thêm chi tiết.")})});
$$("[data-social]").forEach(function(el){el.addEventListener("click",function(e){e.preventDefault();toast("Kênh "+el.getAttribute("data-social")+" đang được cập nhật — liên hệ 0399xxxxxx")})});
/* Gallery: bấm xem lớn */
$$(".gallery-item").forEach(function(g){g.addEventListener("click",function(){var img=$("img",g);var cap=$("figcaption",g);openModal(cap?cap.textContent:"Hình ảnh",'<p>'+(cap?cap.textContent:"")+'</p>',img?img.src:"")})});
/* Kiểm tra form chung */
function validPhone(v){return /^0\d{9}$/.test(v.replace(/[\s.]/g,""))}
function validateForm(form){var ok=true;
$$(".field",form).forEach(function(f){var inp=$("input,select,textarea",f);if(!inp)return;var bad=false;var req=inp.hasAttribute("required");
if(req&&!inp.value.trim())bad=true;
if(inp.type==="tel"&&inp.value.trim()&&!validPhone(inp.value))bad=true;
if(inp.type==="email"&&inp.value.trim()&&!/^\S+@\S+\.\S+$/.test(inp.value))bad=true;
f.classList.toggle("invalid",bad);if(bad)ok=false});
return ok}
$$("form[data-validate]").forEach(function(form){form.addEventListener("submit",function(e){e.preventDefault();
if(!validateForm(form)){toast("Vui lòng kiểm tra lại thông tin (số điện thoại 10 số, bắt đầu bằng 0).");return}
var okBox=$(".form-success",form);if(okBox)okBox.classList.add("show");toast("Đã nhận yêu cầu! Chúng tôi sẽ liên hệ lại qua 0399xxxxxx.");form.reset();
$$(".tl-step",form).forEach(function(s){s.classList.remove("done");var k=$(".ok",s);if(k)k.remove()});
$$(".chip",form).forEach(function(c){c.classList.remove("active")});updateChips();
$$(".model-card",form).forEach(function(m){m.classList.remove("selected")})})});
/* Chips chọn dịch vụ */
var chipWrap=$("#chip-row"),chipResult=$("#chip-result");
function updateChips(){if(!chipWrap)return;var sel=$$(".chip.active",chipWrap).map(function(c){return c.textContent.trim()});if(chipResult)chipResult.textContent=sel.length?("Đã chọn "+sel.length+" tiện ích: "+sel.join(", ")+" — bấm \"Tìm căn hộ phù hợp\" để xem kết quả."):"Chưa chọn tiện ích nào — bấm vào các chip ở trên để lọc theo nhu cầu.";var hid=$("#chip-selected");if(hid)hid.value=sel.join(", ")}
if(chipWrap){$$(".chip",chipWrap).forEach(function(c){c.addEventListener("click",function(){c.classList.toggle("active");updateChips()})});updateChips()}
/* Model xe lái thử */
$$(".model-card").forEach(function(m){m.addEventListener("click",function(){$$(".model-card").forEach(function(x){x.classList.remove("selected")});m.classList.add("selected");var hid=$("#testdrive-model");if(hid)hid.value=m.getAttribute("data-model")||"";toast("Đã chọn mẫu xe: "+(m.getAttribute("data-model")||""))})});
/* Timeline form: đánh dấu bước khi điền xong */
$$(".tl-step").forEach(function(step){$$("input,select",step).forEach(function(inp){inp.addEventListener("change",function(){var filled=$$("input,select",step).every(function(i){return !i.hasAttribute("required")||i.value.trim()});step.classList.toggle("done",filled);var h=$("h3",step);if(h){var ok=$(".ok",h);if(filled&&!ok){var s=document.createElement("span");s.className="ok";s.textContent="✓";h.appendChild(s)}if(!filled&&ok)ok.remove()}})})});
/* Wizard nhiều bước */
var wiz=$("#wizard");
if(wiz){var steps=$$(".wizard-step",wiz),bars=$$(".wizard-progress span",wiz),cur=0;
function showStep(n){cur=n;steps.forEach(function(s,i){s.classList.toggle("active",i===n)});bars.forEach(function(b,i){b.classList.toggle("on",i<=n)})}
$$("[data-wizard-next]",wiz).forEach(function(b){b.addEventListener("click",function(){var curStep=steps[cur];var ok=true;$$(".field",curStep).forEach(function(f){var inp=$("input,select",f);if(inp&&inp.hasAttribute("required")&&!inp.value.trim()){f.classList.add("invalid");ok=false}else if(inp)f.classList.remove("invalid")});if(!ok){toast("Vui lòng điền đủ thông tin ở bước này.");return}if(cur<steps.length-1)showStep(cur+1)})});
$$("[data-wizard-prev]",wiz).forEach(function(b){b.addEventListener("click",function(){if(cur>0)showStep(cur-1)})});showStep(0)}
/* Nút mở form modal (xây dựng) */
$$("[data-open-quote]").forEach(function(b){b.addEventListener("click",function(){var q=$("#quote-modal");if(q)q.classList.add("open");document.body.style.overflow="hidden"})});
$$("#quote-modal .modal-close, #quote-modal .modal-backdrop").forEach(function(b){if(b)b.addEventListener("click",function(){var q=$("#quote-modal");if(q)q.classList.remove("open");document.body.style.overflow=""})});
/* Nút quay lại đầu trang */
var topBtn=$("#back-to-top");
if(topBtn){window.addEventListener("scroll",function(){topBtn.classList.toggle("show",window.scrollY>500)},{passive:true});topBtn.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"})})}
})();
