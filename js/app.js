const state={terms:[],categories:[],lang:"ar",theme:localStorage.getItem("petroterm-theme")||"dark",favorites:new Set(JSON.parse(localStorage.getItem("petroterm-favorites")||"[]")),category:"all",query:"",cardIndex:0};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const dict={
ar:{eyebrow:"مرجعك الهندسي في عالم النفط والغاز",heroTitle:"افهم المصطلح.<br><em>أتقن المفهوم.</em>",heroText:"قاموس تقني يجمع المصطلحات النفطية وتعريفاتها ومعادلاتها وتطبيقاتها في مرجع واحد.",searchPlaceholder:"ابحث بالعربية أو الإنجليزية...",terms:"مصطلحاً تقنياً",offlineReady:"جاهز للعمل دون إنترنت",explore:"استكشف التخصصات",categoriesTitle:"تصفّح حسب التخصص",categoriesNote:"المعرفة تبدأ من الأساسيات",glossaryTitle:"المصطلحات النفطية",calculators:"الحاسبة",quiz:"الاختبارات",favorites:"المفضلة",calcTitle:"حاسبة هندسية",calcNote:"أدخل القيمة واحصل على نتيجة فورية",apiCalc:"حاسبة درجة API",calculate:"احسب الدرجة",disclaimer:"تنبيه: الحاسبة لأغراض تعليمية. تحقّق من الوحدات والافتراضات ولا تستخدم النتائج وحدها لاتخاذ قرارات تشغيلية أو قرارات سلامة.",favoritesTitle:"مصطلحاتك المفضلة",footerText:"مرجع معرفي مفتوح لطلاب ومهندسي النفط والغاز.",footerMade:"صُنع للعقول الفضولية.",all:"كل التخصصات",allDiscs:"الكل",results:"نتيجة",noResults:"لا توجد مصطلحات مطابقة. جرّب كلمة أخرى.",noFavorites:"لم تضف أي مصطلحات إلى المفضلة بعد.",definition:"التعريف",explanation:"الشرح العربي",formula:"المعادلة / طريقة الحساب",unit:"وحدة القياس",example:"مثال حسابي",applications:"التطبيقات",related:"مصطلحات مرتبطة",notes:"ملاحظات علمية",saved:"أُضيف إلى المفضلة",removed:"أُزيل من المفضلة",invalid:"تحقق من إدخال قيمة صحيحة أكبر من صفر.",selectCategory:"كل التخصصات",quizTitle:"بطاقات الاختبار السريع",quizNote:"تدرب على المصطلحات واختبر معلوماتك",fcHint:"اضغط لقلب البطاقة ومعرفة المعنى",flipBtn:"اقلب البطاقة",nextBtn:"التالي ←",prevBtn:"→ السابق"},
en:{eyebrow:"YOUR ENGINEERING REFERENCE IN OIL & GAS",heroTitle:"Know the term.<br><em>Master the concept.</em>",heroText:"A technical glossary bringing petroleum terms, definitions, equations and applications together.",searchPlaceholder:"Search in Arabic or English...",terms:"technical terms",offlineReady:"Ready for offline use",explore:"EXPLORE THE DISCIPLINES",categoriesTitle:"Browse by discipline",categoriesNote:"Knowledge starts with fundamentals",glossaryTitle:"Petroleum glossary",calculators:"Calculator",quiz:"Quiz",favorites:"Favorites",calcTitle:"Engineering calculator",calcNote:"Enter value for an instant result",apiCalc:"API gravity calculator",calculate:"Calculate",disclaimer:"Notice: Calculator is for educational purposes. Verify units and assumptions; do not use results alone for operational or safety decisions.",favoritesTitle:"Your favorites",footerText:"An open knowledge reference for petroleum students and engineers.",footerMade:"Built for curious minds.",all:"All disciplines",allDiscs:"All",results:"results",noResults:"No matching terms. Try another search.",noFavorites:"You have not saved any terms yet.",definition:"Definition",explanation:"Arabic explanation",formula:"Formula / calculation",unit:"Unit",example:"Worked example",applications:"Applications",related:"Related terms",notes:"Technical notes",saved:"Added to favorites",removed:"Removed from favorites",invalid:"Enter a valid value greater than zero.",selectCategory:"All disciplines",quizTitle:"Flashcard Quiz",quizNote:"Practice terms and test your knowledge",fcHint:"Click to flip card & reveal meaning",flipBtn:"Flip Card",nextBtn:"Next →",prevBtn:"← Prev"}
};
function t(k){return dict[state.lang][k]||k}
function normalize(s){return (s||"").toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim()}
function getName(c){return state.lang==="ar"?c.ar:c.en}
function categoryName(id){const c=state.categories.find(x=>x.id===id);return c?getName(c):id}
function allTerms(){return state.terms.flat()}
function saveFav(){localStorage.setItem("petroterm-favorites",JSON.stringify([...state.favorites]))}
function renderCategories(){
 const icons=["◈","⌁","↗","⌖","⌬","▤","◇","⎔","⌕","⌂","⌖","⍜","⍚","⎈"];
 $("#categoryGrid").innerHTML=state.categories.map((c,i)=>`<button class="category-card" data-category="${c.id}"><span class="category-icon">${icons[i%icons.length]}</span><span class="count">${state.terms[i]?.length||0} TERMS</span><h3>${getName(c)}</h3><p>${state.lang==="ar"?c.descriptionAr||c.description:c.description}</p></button>`).join("");
 $("#categoryFilter").innerHTML=`<option value="all">${t("selectCategory")}</option>`+state.categories.map(c=>`<option value="${c.id}">${getName(c)}</option>`).join("");
 renderQuickTags();
}
function renderQuickTags(){
 const tagsContainer=$("#quickTags");
 if(!tagsContainer)return;
 let html=`<button class="tag-pill ${state.category==="all"?"active":""}" data-category="all">${t("allDiscs")}</button>`;
 html+=state.categories.map(c=>`<button class="tag-pill ${state.category===c.id?"active":""}" data-category="${c.id}">${getName(c)}</button>`).join("");
 tagsContainer.innerHTML=html;
}
function termCard(term){return `<article class="term-card" data-term="${term.id}"><div class="term-top"><div><h3>${term.term_en}</h3><div class="term-ar">${term.term_ar}</div></div><button class="fav-btn ${state.favorites.has(term.id)?"active":""}" data-fav="${term.id}" title="Favorite">${state.favorites.has(term.id)?"★":"☆"}</button></div><div class="term-cat">${categoryName(term.category)}</div></article>`}
function renderTerms(){
 let list=allTerms().filter(x=>(state.category==="all"||x.category===state.category));
 if(state.query){let q=normalize(state.query);list=list.filter(x=>[x.term_en,x.term_ar,x.definition_en,x.definition_ar,x.formula,...x.related_terms].some(v=>normalize(v).includes(q)))}
 if($("#sortSelect").value==="za")list.sort((a,b)=>b.term_en.localeCompare(a.term_en));else list.sort((a,b)=>a.term_en.localeCompare(b.term_en));
 $("#resultsInfo").textContent=`${list.length} ${t("results")}`;
 $("#termGrid").innerHTML=list.length?list.map(termCard).join(""):`<div class="empty">${t("noResults")}</div>`;
 const favs=allTerms().filter(x=>state.favorites.has(x.id));
 $("#favoriteGrid").innerHTML=favs.length?favs.map(termCard).join(""):`<div class="empty">${t("noFavorites")}</div>`;
 renderQuickTags();
}
function renderLanguage(){
 document.documentElement.lang=state.lang;document.documentElement.dir=state.lang==="ar"?"rtl":"ltr";
 $$("[data-i18n]").forEach(el=>{let k=el.dataset.i18n;if(dict[state.lang][k])el.innerHTML=t(k)});
 $$("[data-i18n-placeholder]").forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));
 $("#langBtn").textContent=state.lang==="ar"?"EN":"عربي";
 renderCategories();renderTerms();updateFlashcard();
}
function toggleFav(id){if(state.favorites.has(id)){state.favorites.delete(id);toast(t("removed"))}else{state.favorites.add(id);toast(t("saved"))}saveFav();renderTerms()}

function getCategorySvg(catId){
 return `<svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" fill="none" stroke-width="1.7"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>`;
}

function openTerm(id){
 const x=allTerms().find(z=>z.id===id);if(!x)return;
 const block=(title,content)=>`<section class="detail-block"><h4>${title}</h4><p>${content||"—"}</p></section>`;
 const svgBanner=`<div class="modal-banner">${getCategorySvg(x.category)}<span>${categoryName(x.category)}</span></div>`;
 $("#modalContent").innerHTML=`${svgBanner}<h2>${x.term_en}</h2><div class="modal-ar">${x.term_ar}</div>${block(t("definition"),x.definition_en)}${block(t("explanation"),x.definition_ar)}<section class="detail-block"><h4>${t("formula")}</h4><div class="formula">${x.formula}</div></section>${block(t("unit"),x.unit)}${block(t("example"),x.example)}${block(t("applications"),x.applications)}<section class="detail-block"><h4>${t("related")}</h4><div class="related-list">${x.related_terms.map(v=>`<span>${v}</span>`).join("")}</div></section>${block(t("notes"),x.notes)}<button class="calc-button" data-fav="${x.id}">${state.favorites.has(x.id)?"★":"☆"} ${state.lang==="ar"?"إضافة / إزالة من المفضلة":"Toggle favorite"}</button>`;
 $("#termModal").classList.add("open");$("#termModal").setAttribute("aria-hidden","false");
}
function toast(msg){let el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),1700)}
function valid(...v){return v.every(x=>Number.isFinite(x)&&x>0)}
function calculate(type){
 if(type==="api"){let val=$("#sg").valueAsNumber;if(!valid(val))return toast(t("invalid"));let result=((141.5/val)-131.5).toFixed(2)+" °API";$("#apiResult").textContent=result}
}

function updateFlashcard(){
 const terms=allTerms();
 if(!terms.length)return;
 if(state.cardIndex<0)state.cardIndex=terms.length-1;
 if(state.cardIndex>=terms.length)state.cardIndex=0;
 const term=terms[state.cardIndex];
 $("#fcCat").textContent=categoryName(term.category);
 $("#fcTerm").textContent=term.term_en;
 $("#fcTermAr").textContent=term.term_ar;
 $("#fcDef").textContent=state.lang==="ar"?term.definition_ar:term.definition_en;
 $("#flashcard").classList.remove("flipped");
}

async function init(){
 const files=["reservoir","drilling","production","geology","petrophysics","processing","hse","completion","economics","geophysics","offshore","pipelines","refining","well-testing"];
 const [cats,...data]=await Promise.all([fetch("data/categories.json").then(r=>r.json()),...files.map(f=>fetch(`data/terms/${f}.json`).then(r=>r.json()))]);
 state.categories=cats;state.terms=data;$("#termCount").textContent=allTerms().length;
 renderLanguage();document.documentElement.dataset.theme=state.theme;
 updateFlashcard();
 $("#searchInput").addEventListener("input",e=>{state.query=e.target.value;renderTerms()});
 $("#categoryFilter").addEventListener("change",e=>{state.category=e.target.value;renderTerms()});
 $("#sortSelect").addEventListener("change",renderTerms);
 document.addEventListener("click",e=>{
  let catBtn=e.target.closest("[data-category]");
  if(catBtn){
   state.category=catBtn.dataset.category;
   const sel=$("#categoryFilter");
   if(sel)sel.value=state.category;
   renderTerms();
   if(!e.target.closest(".category-grid")){$("#glossary").scrollIntoView({behavior:"smooth"})}
   return;
  }
 });
 $("#flashcard").onclick=()=>{$("#flashcard").classList.toggle("flipped")};
 $("#flipCard").onclick=()=>{$("#flashcard").classList.toggle("flipped")};
 $("#nextCard").onclick=()=>{state.cardIndex++;updateFlashcard()};
 $("#prevCard").onclick=()=>{state.cardIndex--;updateFlashcard()};

 document.addEventListener("click",e=>{let fav=e.target.closest("[data-fav]");if(fav){e.stopPropagation();toggleFav(fav.dataset.fav);if($("#termModal").classList.contains("open"))openTerm(fav.dataset.fav);return}let card=e.target.closest("[data-term]");if(card)openTerm(card.dataset.term);if(e.target.matches("[data-close]")){$("#termModal").classList.remove("open");$("#termModal").setAttribute("aria-hidden","true")}});
 $("#langBtn").onclick=()=>{state.lang=state.lang==="ar"?"en":"ar";renderLanguage()};
 $("#themeBtn").onclick=()=>{state.theme=state.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=state.theme;localStorage.setItem("petroterm-theme",state.theme)};
 $$("[data-calc]").forEach(b=>b.onclick=()=>calculate(b.dataset.calc));
 document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#searchInput").focus()}if(e.key==="Escape"){$("#termModal").classList.remove("open")}});
 if("serviceWorker" in navigator && location.protocol!=="file:"){navigator.serviceWorker.register("service-worker.js").catch(()=>{})}
}
init().catch(err=>{console.error(err);$("#termGrid").innerHTML='<div class="empty">تعذر تحميل بيانات القاموس. تأكد من تشغيل الموقع عبر خادم محلي أو استضافته على الويب.</div>'});