const skills = {
  "Flutter": ["Dart", "Android & iOS", "Flutter Web", "Riverpod", "Provider", "go_router"],
  "Backend & data": ["Firebase Auth", "Cloud Firestore", "SQLite", "REST APIs", "Dio", "Supabase"],
  "Web": ["Next.js", "TypeScript", "Responsive layouts", "EmailJS", "Firebase Hosting", "Vercel"],
  "Engineering": ["Clean Architecture", "SOLID", "Git", "GitHub Actions", "Unit tests", "Widget tests"]
};
const icon = name => `<svg aria-hidden="true"><use href="#icon-${name}"></use></svg>`;
const projects = [
  {
    id:"heroes-maker", title:"Heroes Maker Dubai", category:"Website Design & Development", groups:["Web"],
    tech:[],live:"https://heroesmakerdubai.vercel.app/",
    intro:"A professional bilingual website developed for a swimming academy in Dubai, designed to showcase swimming programs, attract new customers, and generate inquiries and bookings.",
    task:"The academy needs a clear way to present its swimming programs to families in Dubai and receive inquiries and booking requests.",
    build:["Developed a bilingual website for a swimming academy in Dubai, presenting its programs and helping visitors contact the academy about lessons and bookings."]
  },
  {
    id:"easy-swim", title:"Easy Swim", category:"Multi-academy SaaS", groups:["Web","Flutter","SaaS"],
    tech:["Flutter Web","Riverpod","Firestore","Firebase Auth"],live:"https://swimsaas-production.web.app/",
    intro:"Two academies use Easy Swim to manage attendance, subscriptions and evaluations for over 250 swimmers.",
    task:"Coaches need the right group list at the pool. Parents need updates about their own children, while managers need a view across groups.",
    build:["Built an Arabic, right-to-left Flutter Web interface with separate workspaces for staff, coaches and parents.","Organized Firestore data by academy and used Firebase Authentication to identify each user. Membership determines the groups and records shown in the interface.","Used Riverpod to manage the active academy, attendance records, evaluations and billing views."]
  },
  {
    id:"apex-gym",title:"Apex Gym",category:"ApexSolutions EG · Member app",groups:["Flutter","SaaS","Web"],
    tech:["Flutter","Riverpod","Firestore","go_router"],live:"https://apex-gym-system.firebaseapp.com/#/member-app",repo:"gym",codeLabel:"Prototype",
    intro:"A member app and operations dashboard for three gyms. Staff can track occupancy, manage memberships and record sales.",
    task:"A receptionist, a coach and a member all need different information during the same gym visit.",
    build:["Built the member experience and staff dashboard as part of my work at ApexSolutions EG.","Connected check-ins to live occupancy data with Firestore and Riverpod. Staff views cover attendance, member records and point-of-sale activity.","Separated member navigation from staff controls using role-specific routes. The public repository shows the prototype."]
  },
  {
    id:"qaid-al-tahqiq",title:"Qaid Al-Tahqiq",category:"قيد التحقيق · Android & Web",groups:["Flutter","Games"],
    tech:["Flutter","Dart","Riverpod","SQLite","JSON","RTL"],live:"https://qaid-altahqiq.vercel.app/",
    intro:"An Arabic detective game that runs offline. Players compare witness accounts, inspect evidence and test a theory before making an accusation.",
    task:"A player should be able to close a case file mid-investigation and return to the same clues, even in airplane mode.",
    build:["Separated case content from Flutter screens. JSON defines clues, puzzle conditions and the sequence that unlocks new evidence.","Saved progress in SQLite and packaged audio, video and documents locally. An Arabic RTL viewer supports replay, seeking and document zoom.","Tested case progression and resets with Flutter and Python. Verified offline play on Android 14, including a restart during an investigation.","The web version runs the same Last Seen case. Riverpod switches the save location from SQLite on Android to local browser storage."]
  },
  {
    id:"swim-academy",title:"Swim Academy Manager",category:"Single-academy app",groups:["Flutter","Web"],
    tech:["Flutter","Provider","Firebase Auth","Firestore"],repo:"SwimSaaS",live:"https://swim-38b51.web.app/",
    intro:"A separate app for one academy with more than 50 active swimmers, their parents and coaches.",
    task:"A coach needs to mark attendance quickly after a session. A parent needs the latest evaluation without searching through a group chat.",
    build:["Designed parent and coach views specifically for one academy. Each parent sees records linked to their swimmers.","Used Provider with Flutter and Firestore to keep attendance, evaluation history and subscription details up to date.","Added a coach approval step and directed each account to the appropriate dashboard after sign-in."]
  },
  {
    id:"apex-web",title:"APEX Solutions",category:"ApexSolutions EG · Website",groups:["Web"],
    tech:["Next.js","TypeScript","EmailJS","Framer Motion"],live:"https://apexsolutionseg.vercel.app",repo:"apex-solutions-website",
    intro:"A responsive company website presenting APEX’s services, project work and contact options.",
    task:"Visitors need to understand what the team builds and reach the right person from a phone or desktop.",
    build:["Organized the site into reusable Next.js and TypeScript components for services, project previews and the delivery process.","Built the project carousel and integrated an EmailJS inquiry form with a separate WhatsApp contact option.","Refined the loading screen and brand assets for the published website."]
  },
  {
    id:"leaf-loom",title:"Leaf & Loom",category:"Bookstore · Portfolio project",groups:["Flutter","Web"],
    tech:["Flutter","Riverpod","Dio","GitHub Actions"],live:"https://book-app-three-sable.vercel.app",repo:"BookApp",
    intro:"A bookstore app with searchable titles, book details, a persistent session and a shopping cart connected to a REST API.",
    task:"The same catalog needs to work on phones and wide screens, including when a book cover is unavailable or an API request fails.",
    build:["Kept network requests out of widgets by routing Riverpod state through repositories and a Dio API client.","Added cover fallbacks, paginated results, session recovery and cart validation. Checkout hands off to an external page.","Configured GitHub Actions to check formatting, analyze Dart code, run tests and build the Flutter web app."]
  },
  {
    id:"smart-parking",title:"Smart Parking",category:"IoT · Graduation project, A+",groups:["Flutter","IoT & Vision"],
    tech:["Flutter","Firebase","IoT","AI"],
    intro:"A parking app that shows available spaces, lets drivers reserve a slot and generates a QR code for arrival.",
    task:"A driver needs to know whether a space is available before approaching the entrance.",
    build:["Connected parking sensors and embedded hardware to a Firebase backend that updates the Flutter interface.","Linked the reservation flow to a QR code and used occupancy data to predict availability."]
  },
  {
    id:"barber",title:"Barber Management",category:"Offline business app",groups:["Flutter"],
    tech:["Flutter","SQLite","Provider"],repo:"Barber",live:"https://salon-pro-khaled.vercel.app/",
    intro:"An offline checkout and reporting app for barbershops. Each invoice links a barber to the services sold, discounts and payment method.",
    task:"At closing time, the owner needs to reconcile receipts with each barber’s sales, advances and deductions, even when the shop is offline.",
    build:["Stored invoices and staff transactions locally in SQLite. Used Provider to update Flutter views and generated printable PDF receipts.","The web release uses the Flutter app with SQLite in browser storage. File backups are available in the desktop app."]
  },
  {
    id:"speed",title:"Human Speed Detection",category:"Computer vision",groups:["Flutter","IoT & Vision"],
    tech:["Flutter","Python","Flask","OpenCV","MediaPipe"],
    intro:"A Flutter interface for viewing movement speed estimates from video.",
    task:"Movement analysis needs an interface that makes the result easier to read than a sequence of processed frames.",
    build:["Connected the mobile interface to a Python and Flask API for processing video.","Used pose tracking to estimate movement across frames and present a speed estimate in the app."]
  }
];

const body = document.body;
const menu = document.querySelector("#mobileMenu");
const menuToggle = document.querySelector(".menu-toggle");
const menuClose = document.querySelector(".menu-close");
const skillTabs = document.querySelector(".tabs");
const skillGrid = document.querySelector("#skillGrid");
const filters = document.querySelector(".filters");
const projectGrid = document.querySelector("#projectGrid");
const modal = document.querySelector("#caseStudyModal");
const modalContent = document.querySelector(".modal-content");
const modalClose = document.querySelector(".modal-close");
const contactForm = document.querySelector(".contact-form");
const backToTop = document.querySelector(".back-to-top");

let activeSkill = Object.keys(skills)[0];
let activeFilter = "All";

function setLocked(locked) {
  document.documentElement.classList.toggle("locked", locked);
  body.classList.toggle("locked", locked);
}

function openMenu() {
  menu.inert = false;
  menu.classList.add("open");
  menu.scrollTop = 0;
  menu.setAttribute("aria-hidden", "false");
  menuToggle.setAttribute("aria-expanded", "true");
  menuClose.focus({preventScroll:true});
  appRegions.forEach(el => el.inert = true);
  setLocked(true);
}

function closeMenu() {
  if (!menu.classList.contains("open")) return;
  appRegions.forEach(el => el.inert = false);
  menu.inert = true;
  menu.classList.remove("open");
  menu.setAttribute("aria-hidden", "true");
  menuToggle.setAttribute("aria-expanded", "false");
  setLocked(false);
}

function initials(value) {
  return value
    .replace(/[-/&]/g, " ")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function renderSkills() {
  skillTabs.innerHTML = Object.keys(skills)
    .map((category) => `<button class="tab-btn ${category === activeSkill ? "active" : ""}" type="button" aria-pressed="${category === activeSkill}" data-skill="${category}">${category}</button>`)
    .join("");

  skillGrid.innerHTML = skills[activeSkill]
    .map((skill) => `
      <article class="skill-card">
        <span class="skill-icon" aria-hidden="true">${initials(skill)}</span>
        <h3>${skill}</h3>
      </article>
    `)
    .join("");
}


let currentSlide = 0;
const featured = projects.filter(p=>["heroes-maker","easy-swim","apex-gym","qaid-al-tahqiq","apex-web"].includes(p.id));
const appRegions = [...document.querySelectorAll("header,main,footer")];
const escapeText = value => value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const art = {
  "heroes-maker":'<img src="assets/images/heroes-maker-academy.svg" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-1">',
  "easy-swim":'<div class="lanes"></div><b>Easy<span>Swim</span></b>',
  "apex-gym":'<i class="plate"></i><b>APEX <span>GYM</span></b>',
  "qaid-al-tahqiq":'<i class="case-file"></i><b dir="rtl" lang="ar">قيد التحقيق</b>',
  "swim-academy":'<i class="clock"></i><b>SWIM<br>ACADEMY</b>',
  "apex-web":'<i class="prism"></i><b>APEX<small>SOLUTIONS</small></b>',
  "leaf-loom":'<i class="books"></i><b>Leaf <em>&amp;</em> Loom</b>',
  "smart-parking":'<b>P</b><i class="bays"></i>',
  "barber":'<i class="pole"></i><b>Barber</b>',
  "speed":'<i class="track"></i><b>Motion</b>'
};
const cover = p => `<span class="poster ${p.id}" aria-hidden="true">${art[p.id]}</span>`;
const chips = p => `<div class="chips">${p.tech.map(x=>`<span class="chip">${escapeText(x)}</span>`).join("")}</div>`;
function linksFor(p) {
  const external=(url,label,type)=>`<a class="btn btn-ghost" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${escapeText(p.title)} - ${label}">${icon(type)}${label}</a>`;
  return (p.live?external(p.live,p.id==="apex-web"?"Website":"Live demo","external"):"")+
    (p.repo?external("https://github.com/Khale0o/"+p.repo,p.codeLabel||"GitHub","github"):"");
}
function selectSlide(pos){
  currentSlide=(pos+featured.length)%featured.length;
  const p=featured[currentSlide];
  document.getElementById("featurePanel").innerHTML=`<button type="button" data-project="${p.id}" aria-label="Read about ${escapeText(p.title)}">${cover(p)}<span class="spot-caption">${escapeText(p.title)} ${icon("external")}</span></button>`;
  document.getElementById("featureCount").textContent=String(currentSlide+1).padStart(2,"0")+" / 0"+featured.length;
}
function renderFilters(){
  const names=["All","Live demos","Flutter","SaaS","Web","Games","IoT & Vision"];
  filters.innerHTML=names.map(k=>`<button class="filter-btn" data-filter="${escapeText(k)}" type="button">${escapeText(k)}</button>`).join("");
}
function renderProjects(){
  filters.querySelectorAll("button").forEach(b=>{
    const on=b.dataset.filter===activeFilter;
    b.classList.toggle("active",on);
    b.setAttribute("aria-pressed",String(on));
  });
  const list=projects.filter(p=>activeFilter==="All" || (activeFilter==="Live demos" && p.live) || p.groups.includes(activeFilter));
  projectGrid.innerHTML=list.map(p=>`<article class="project-card">
    <button class="cover-btn" type="button" data-project="${p.id}" aria-label="Read about ${escapeText(p.title)}">${cover(p)}</button>
    <div class="project-body">
      <span class="project-type">${escapeText(p.category)}</span>
      <h3>${escapeText(p.title)}</h3>
      <p>${escapeText(p.intro)}</p>${chips(p)}
      <div class="project-actions">${linksFor(p)}
      <button class="btn" type="button" data-project="${p.id}" aria-label="${escapeText(p.title)} case study">Case study</button></div>
    </div></article>`).join("");
}
let previousFocus;
function openCaseStudy(p){
  if(!modal.classList.contains("open")) previousFocus=document.activeElement;
  modalContent.innerHTML=`<p class="project-type">${escapeText(p.category)}</p>
    <h2 id="modalTitle">${escapeText(p.title)}</h2><p>${escapeText(p.intro)}</p>${chips(p)}
    <h3>The challenge</h3><p>${escapeText(p.task)}</p>
    <h3>How I built it</h3><ul>${p.build.map(x=>`<li>${escapeText(x)}</li>`).join("")}</ul>
    <div class="project-actions">${linksFor(p)}</div>`;
  modal.inert=false;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
  modal.querySelector(".modal-panel").scrollTop=0;
  modalClose.focus({preventScroll:true});
  appRegions.forEach(el=>el.inert=true);
  setLocked(true);
}
function dismiss(){
  if(!modal.classList.contains("open"))return;
  appRegions.forEach(el=>el.inert=false);
  modal.classList.remove("open");
  modal.inert=true;
  modal.setAttribute("aria-hidden","true");
  setLocked(false);
  previousFocus?.focus({preventScroll:true});
}
function syncProject(){
  closeMenu();
  const p=projects.find(p=>location.hash==="#project-"+p.id);
  if(p)openCaseStudy(p);else dismiss();
}
function closeCaseStudy(){
  if(history.state?.overlay) history.back();
  else {
    history.replaceState(null,"","#projects");
    dismiss();
    document.getElementById("projects").scrollIntoView();
  }
}
window.matchMedia("(min-width: 980px)").addEventListener("change", e => {
  if (e.matches) closeMenu();
});
menuToggle.addEventListener("click",openMenu);
menuClose.addEventListener("click",()=>{closeMenu();menuToggle.focus()});
menu.addEventListener("click",e=>{if(e.target.closest("a"))closeMenu()});
skillTabs.addEventListener("click",e=>{
  const b=e.target.closest("[data-skill]");
  if(!b)return;
  activeSkill=b.dataset.skill;
  renderSkills();
  skillTabs.querySelector(".active").focus({preventScroll:true});
});
filters.addEventListener("click",e=>{
  const b=e.target.closest("[data-filter]");
  if(!b)return;
  activeFilter=b.dataset.filter;
  renderProjects();
});
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-project]");
  if(b){
    history.pushState({overlay:true},"","#project-"+b.dataset.project);
    syncProject();
  }
  const arrow=e.target.closest("[data-slide]");
  if(arrow)selectSlide(currentSlide+Number(arrow.dataset.slide));
});
modalClose.addEventListener("click",closeCaseStudy);
modal.addEventListener("click",e=>{if(e.target===modal)closeCaseStudy()});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){
    if(modal.classList.contains("open"))closeCaseStudy();
    else if(menu.classList.contains("open")){closeMenu();menuToggle.focus()}
  }
  const root=modal.classList.contains("open")?modal:menu.classList.contains("open")?menu:null;
  if(root && e.key==="Tab"){
    const controls=[...root.querySelectorAll("a[href],button")];
    if(e.shiftKey&&document.activeElement===controls[0]){e.preventDefault();controls.at(-1).focus()}
    if(!e.shiftKey&&document.activeElement===controls.at(-1)){e.preventDefault();controls[0].focus()}
  }
});
function updateNav(){
  const active=[...document.querySelectorAll("main section[id]")].filter(s=>s.getBoundingClientRect().top<145).at(-1);
  document.querySelectorAll(".desktop-nav a:not(.btn)").forEach(a=>a.classList.toggle("active",a.hash==="#"+active?.id));
}
window.addEventListener("hashchange",syncProject);
window.addEventListener("popstate",syncProject);
window.addEventListener("scroll",updateNav,{passive:true});
renderSkills();
renderFilters();
renderProjects();
selectSlide(0);
syncProject();
updateNav();

contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const fields = [...contactForm.querySelectorAll("input, select, textarea")];
    let valid = true;

    fields.forEach((field) => {
        const error = field.parentElement.querySelector(".error");
        if (error) error.textContent = "";

        const label = field.parentElement.firstChild.textContent.trim();

        if (!field.value.trim()) {
            if (error) error.textContent = `${label} is required.`;
            valid = false;
        } else if (
            field.type === "email" &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())
        ) {
            if (error) error.textContent = "Enter a valid email address.";
            valid = false;
        }
    });

    if (!valid) return;

    const status = contactForm.querySelector(".form-status");
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    submitBtn.disabled = true;
    status.textContent = "Sending...";

    try {
        if(!window.emailjs) throw new Error("Email service unavailable");
        emailjs.init({publicKey: "xZ77FASx4p7NnVQLo"});
        await emailjs.send(
            "service_7avqs28",
            "template_kk25l6s",
            {
                name: contactForm.querySelector('[name="name"]').value,
                email: contactForm.querySelector('[name="email"]').value,
                type: contactForm.querySelector('[name="type"]').value,
                message: contactForm.querySelector('[name="message"]').value
            }
        );

        status.textContent = "Message sent. Thank you!";
        contactForm.reset();

    } catch (error) {
        
        status.textContent = "The form could not send your message. Please use the email link instead.";
    }

    submitBtn.disabled = false;
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
