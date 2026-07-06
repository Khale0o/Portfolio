const links = {
  githubProfile: "https://github.com/Khale0o",
  portfolioRepo: "https://github.com/Khale0o/Portfolio",
  linkedIn: "#",
  whatsapp: "#",
  telegram: "#",
  email: "khaled@example.com"
};

const icon = (name) => `<svg aria-hidden="true"><use href="#icon-${name}"></use></svg>`;

const skills = {
  "Mobile & Frontend": ["Flutter", "Dart", "Responsive UI", "Dashboard UX"],
  "Backend & Database": ["Firebase Auth", "Cloud Firestore", "Firebase Hosting", "Supabase", "PostgreSQL", "RLS", "REST APIs"],
  "SaaS & Product": ["SaaS Architecture", "Multi-tenant Systems", "Role-based Access", "Business Dashboards", "Subscription Systems"],
  "AI / Computer Vision": ["Python", "Flask", "OpenCV", "MediaPipe"],
  "Tools & Deployment": ["Git", "GitHub", "VS Code", "Deployment", "Debugging"]
};

const projects = [
  {
    title: "SwimSaaS - Swimming Academy Management SaaS",
    shortTitle: "SwimSaaS",
    image: "assets/images/swimsaas.svg",
    description: "Multi-role academy management system with Firebase Auth, Firestore, swimmers, parents, attendance, subscriptions, finance, parent dashboard, realtime attendance history, and responsive web dashboard.",
    tech: ["Flutter", "Firebase Auth", "Firestore", "Responsive Web", "SaaS"],
    status: "In production-readiness development",
    category: "SaaS / Academy Management",
    filters: ["SaaS", "Firebase"],
    liveUrl: "#",
    githubUrl: links.portfolioRepo,
    caseStudy: {
      problem: [
        "Swimming academies often manage swimmers, parents, attendance, payments, and subscriptions across disconnected tools.",
        "Coaches and admins need fast daily workflows without losing visibility into finance and attendance history.",
        "Parents need clean access to relevant swimmer data without exposing admin-only operations."
      ],
      solution: [
        "Designed a multi-role Flutter and Firebase system around academy workflows: admin, coach, parent, and swimmer records.",
        "Structured Firestore collections for attendance, subscriptions, finance, and parent-facing history.",
        "Built the dashboard direction around quick scanning, responsive layouts, and production-readiness details."
      ],
      features: ["Firebase Auth roles", "Realtime attendance history", "Swimmer and parent profiles", "Subscription and finance modules", "Responsive admin dashboard"],
      highlights: ["Firestore data modeling for operational records", "Role-based screens and protected flows", "Mobile-first UI that also scales into a web dashboard"],
      learned: ["Domain knowledge makes dashboard decisions sharper.", "Attendance and finance flows need simple states, not overcomplicated screens.", "Production readiness starts with clean roles and data boundaries."],
      next: ["Add richer analytics", "Connect demo data", "Polish exportable finance reports"]
    }
  },
  {
    title: "AcademyPro - Multi-tenant Academy Management Platform",
    shortTitle: "AcademyPro",
    image: "assets/images/academypro.svg",
    description: "Academy SaaS with Supabase backend, RLS security, audit logs, role-based access, multi-academy separation, admin dashboard, and production hardening.",
    tech: ["Flutter", "Supabase", "PostgreSQL", "RLS", "Audit Logs"],
    status: "Advanced prototype",
    category: "SaaS / Multi-tenant Platform",
    filters: ["SaaS"],
    liveUrl: "#",
    githubUrl: links.portfolioRepo,
    caseStudy: {
      problem: [
        "A SaaS academy platform needs strict separation between academies while keeping shared product logic maintainable.",
        "Admin teams need audit trails and role permissions before a system can be trusted with real operations.",
        "The platform must support future onboarding for multiple businesses."
      ],
      solution: [
        "Planned a Supabase and PostgreSQL architecture with tenant-aware records and RLS policies.",
        "Mapped admin dashboard modules around users, roles, audit logs, and academy settings.",
        "Focused the prototype on security, separation, and production hardening rather than only UI screens."
      ],
      features: ["Multi-academy separation", "RLS-aware database model", "Audit log planning", "Role-based dashboard", "Admin tools"],
      highlights: ["PostgreSQL schema thinking", "Supabase security rules", "Reusable SaaS dashboard patterns"],
      learned: ["Multi-tenant products need security decisions early.", "Audit logs are product features, not just backend details.", "Clean admin UX reduces operational support later."],
      next: ["Expand onboarding", "Add billing-ready tenant settings", "Create seeded demo accounts"]
    }
  },
  {
    title: "Smart Parking System - Graduation Project",
    shortTitle: "Smart Parking",
    image: "assets/images/smart-parking.svg",
    description: "Flutter and Firebase smart parking system with booking flow, QR generation, Firestore data, parking slots, analytics dashboard, and planned IoT integration with Arduino/ESP32-CAM.",
    tech: ["Flutter", "Firebase", "Firestore", "QR", "IoT Concept", "Analytics"],
    status: "Graduation project",
    category: "Mobile App / IoT / Firebase",
    filters: ["Firebase", "Mobile App", "IoT"],
    liveUrl: "#",
    githubUrl: links.portfolioRepo,
    caseStudy: {
      problem: [
        "Drivers need a simple way to reserve parking slots and confirm booking status.",
        "Parking operators need visibility into availability, usage, and booking activity.",
        "The system needs a path toward IoT validation without making the app experience complicated."
      ],
      solution: [
        "Built the concept around Flutter screens, Firebase data, QR-based booking confirmation, and dashboard analytics.",
        "Planned slot states and booking flows that can later connect to Arduino or ESP32-CAM signals.",
        "Kept the product direction practical for a graduation demo and future hardware integration."
      ],
      features: ["Slot booking flow", "QR generation", "Firestore records", "Analytics dashboard", "IoT integration concept"],
      highlights: ["Realtime Firebase state", "Mobile booking UX", "Hardware-ready data flow planning"],
      learned: ["IoT projects need clear app states before hardware complexity.", "QR flows make demos easier to validate.", "Analytics can explain the project value quickly."],
      next: ["Connect real hardware signals", "Add operator reports", "Improve live slot visualization"]
    }
  },
  {
    title: "Gym Management SaaS",
    shortTitle: "Gym SaaS",
    image: "assets/images/gym-saas.svg",
    description: "Multi-tenant gym management SaaS concept with member subscriptions, attendance, NFC/QR check-in, workout tracking, owner dashboard, staff management, and finance modules.",
    tech: ["Flutter", "Firebase/Supabase", "NFC", "QR", "SaaS Architecture"],
    status: "Product concept",
    category: "SaaS / Gym Management",
    filters: ["SaaS", "Firebase"],
    liveUrl: "#",
    githubUrl: links.portfolioRepo,
    caseStudy: {
      problem: [
        "Small and mid-size gyms need a clear way to manage memberships, check-ins, staff, and subscription status.",
        "Owners need dashboards that show business health without digging through spreadsheets.",
        "Members and staff need quick check-in options that fit real front-desk workflows."
      ],
      solution: [
        "Planned a SaaS product around memberships, NFC/QR check-in, owner dashboards, and finance modules.",
        "Designed the concept to support multi-tenant expansion and role-based access.",
        "Focused on simple daily operations backed by scalable architecture decisions."
      ],
      features: ["Member subscriptions", "NFC/QR check-in", "Workout tracking concept", "Owner dashboard", "Staff management"],
      highlights: ["Multi-tenant SaaS planning", "Check-in workflow design", "Finance and subscription modules"],
      learned: ["Operational tools need fast repeated actions.", "Subscription visibility is central to gym management.", "Role boundaries matter for owners, staff, and members."],
      next: ["Prototype member portal", "Create check-in demo", "Add subscription analytics"]
    }
  },
  {
    title: "Human Speed Detection",
    shortTitle: "Speed Detection",
    image: "assets/images/speed-detection.svg",
    description: "Computer vision prototype using Flutter frontend, Flask backend, OpenCV/MediaPipe Pose, and video-based human speed estimation.",
    tech: ["Flutter", "Flask", "Python", "OpenCV", "MediaPipe"],
    status: "Prototype",
    category: "Computer Vision / Flutter Integration",
    filters: ["Computer Vision", "Mobile App"],
    liveUrl: "#",
    githubUrl: links.portfolioRepo,
    caseStudy: {
      problem: [
        "Motion analysis is useful, but raw video processing can be difficult to present inside a clean app experience.",
        "The prototype needs to bridge Flutter UI with Python-based computer vision logic.",
        "Speed estimation requires clear visual feedback and understandable metrics."
      ],
      solution: [
        "Connected the product concept around a Flutter interface and Flask backend for processing.",
        "Used OpenCV and MediaPipe Pose as the computer vision direction for tracking movement.",
        "Presented the output as analytics-style feedback rather than raw technical output only."
      ],
      features: ["Flutter frontend", "Flask processing backend", "Pose detection concept", "Video-based estimation", "Analytics-style display"],
      highlights: ["Flutter and Python integration thinking", "OpenCV/MediaPipe workflow", "Prototype-friendly architecture"],
      learned: ["AI prototypes need strong UI explanations.", "Computer vision output becomes more useful when visualized clearly.", "A clean app wrapper makes technical demos easier to understand."],
      next: ["Improve calibration", "Add sample videos", "Create clearer accuracy notes"]
    }
  }
];

const testimonials = [
  {
    text: "Clean communication, strong UI thinking, and a practical approach to turning business workflows into usable software.",
    name: "Sample Client",
    role: "Replaceable feedback placeholder"
  },
  {
    text: "Focused on solving real operational problems, not just building screens. The product thinking is clear.",
    name: "Product Feedback",
    role: "Replaceable feedback placeholder"
  },
  {
    text: "Good understanding of dashboards, subscriptions, roles, and business systems for real-world use cases.",
    name: "Business Owner",
    role: "Replaceable feedback placeholder"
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
const testimonialCard = document.querySelector(".testimonial-card");
const dots = document.querySelector(".dots");
const contactForm = document.querySelector(".contact-form");
const backToTop = document.querySelector(".back-to-top");

let activeSkill = Object.keys(skills)[0];
let activeFilter = "All";
let activeTestimonial = 0;

function setLocked(locked) {
  body.classList.toggle("locked", locked);
}

function openMenu() {
  menu.classList.add("open");
  menu.setAttribute("aria-hidden", "false");
  menuToggle.setAttribute("aria-expanded", "true");
  setLocked(true);
}

function closeMenu() {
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
    .map((category) => `<button class="tab-btn ${category === activeSkill ? "active" : ""}" type="button" role="tab" aria-selected="${category === activeSkill}" data-skill="${category}">${category}</button>`)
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

function renderFilters() {
  const filterNames = ["All", "SaaS", "Firebase", "Mobile App", "IoT", "Computer Vision"];
  filters.innerHTML = filterNames
    .map((name) => `<button class="filter-btn ${name === activeFilter ? "active" : ""}" type="button" data-filter="${name}">${name}</button>`)
    .join("");
}

function projectMatches(project) {
  return activeFilter === "All" || project.filters.includes(activeFilter);
}

function renderProjects() {
  projectGrid.innerHTML = projects
    .filter(projectMatches)
    .map((project) => {
      const originalIndex = projects.indexOf(project);
      return `
        <article class="project-card">
          <div class="project-media">
            <img src="${project.image}" alt="${project.shortTitle} project showcase cover" loading="lazy" data-fallback="${initials(project.shortTitle)}" />
            <button class="overlay-link" type="button" data-project="${originalIndex}">
              ${icon("external")}
              Case Study
            </button>
          </div>
          <div class="project-body">
            <h3>${project.title}</h3>
            <div class="meta-row">
              <span class="category">${project.category}</span>
              <span class="badge">${project.status}</span>
            </div>
            <p>${project.description}</p>
            <div class="chips">${project.tech.map((tech) => `<span class="chip">${tech}</span>`).join("")}</div>
            <div class="project-actions">
              <a class="btn btn-ghost" href="${project.liveUrl}" aria-label="Open ${project.shortTitle} live demo">${icon("external")}Live</a>
              <a class="btn btn-ghost" href="${project.githubUrl}" aria-label="Open ${project.shortTitle} GitHub link">${icon("github")}GitHub</a>
              <button class="btn" type="button" data-project="${originalIndex}">Case Study</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function listItems(items) {
  return items.map((item) => `<li>${item}</li>`).join("");
}

function openCaseStudy(index) {
  const project = projects[index];
  modalContent.innerHTML = `
    <h2 id="modalTitle">${project.title}</h2>
    <div class="meta-row">
      <span class="category">${project.category}</span>
      <span class="badge">${project.status}</span>
    </div>
    <p>${project.description}</p>
    <h3>Tech Stack</h3>
    <div class="chips">${project.tech.map((tech) => `<span class="chip">${tech}</span>`).join("")}</div>
    <h3>Problem</h3>
    <ul>${listItems(project.caseStudy.problem)}</ul>
    <h3>Solution</h3>
    <ul>${listItems(project.caseStudy.solution)}</ul>
    <h3>Key Features</h3>
    <ul>${listItems(project.caseStudy.features)}</ul>
    <h3>Technical Highlights</h3>
    <ul>${listItems(project.caseStudy.highlights)}</ul>
    <h3>What I Learned</h3>
    <ul>${listItems(project.caseStudy.learned)}</ul>
    <h3>Next Improvements</h3>
    <ul>${listItems(project.caseStudy.next)}</ul>
  `;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  setLocked(true);
  modalClose.focus();
}

function closeCaseStudy() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  setLocked(false);
}

function renderTestimonial() {
  const item = testimonials[activeTestimonial];
  testimonialCard.innerHTML = `
    <div class="stars" aria-label="Five star sample rating">*****</div>
    <div class="client-avatar" aria-hidden="true">${initials(item.name)}</div>
    <blockquote>"${item.text}"</blockquote>
    <h3>${item.name}</h3>
    <p>${item.role}</p>
  `;

  dots.innerHTML = testimonials
    .map((_, index) => `<button class="dot ${index === activeTestimonial ? "active" : ""}" type="button" aria-label="Show testimonial ${index + 1}" data-dot="${index}"></button>`)
    .join("");
}

function showTestimonial(direction) {
  activeTestimonial = (activeTestimonial + direction + testimonials.length) % testimonials.length;
  renderTestimonial();
}



function setActiveNavLink() {
  const sections = [...document.querySelectorAll("main section[id], header[id]")];
  const scrollPosition = window.scrollY + 130;

  sections.forEach((section) => {
    const link = document.querySelector(`.desktop-nav a[href="#${section.id}"]`);
    if (!link) return;

    const isActive = scrollPosition >= section.offsetTop && scrollPosition < section.offsetTop + section.offsetHeight;
    link.classList.toggle("active", isActive);
  });
}

function installImageFallbacks() {
  projectGrid.querySelectorAll("img").forEach((image) => {
    image.addEventListener("error", () => {
      const fallback = document.createElement("span");
      fallback.className = "project-initials";
      fallback.textContent = image.dataset.fallback || "KS";
      image.replaceWith(fallback);
    }, { once: true });
  });
}

menuToggle.addEventListener("click", openMenu);
menuClose.addEventListener("click", closeMenu);

menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    closeMenu();
  }
});

skillTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-skill]");
  if (!button) return;
  activeSkill = button.dataset.skill;
  renderSkills();
});

filters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  renderFilters();
  renderProjects();
  installImageFallbacks();
});

projectGrid.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-project]");
  if (!trigger) return;
  openCaseStudy(Number(trigger.dataset.project));
});

modalClose.addEventListener("click", closeCaseStudy);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeCaseStudy();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (modal.classList.contains("open")) closeCaseStudy();
    if (menu.classList.contains("open")) closeMenu();
  }
});

document.querySelector(".prev").addEventListener("click", () => showTestimonial(-1));
document.querySelector(".next").addEventListener("click", () => showTestimonial(1));

dots.addEventListener("click", (event) => {
  const dot = event.target.closest("[data-dot]");
  if (!dot) return;
  activeTestimonial = Number(dot.dataset.dot);
  renderTestimonial();
});

emailjs.init({
    publicKey: "xZ77FASx4p7NnVQLo",
});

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

        status.textContent = "✅ Message sent successfully!";
        contactForm.reset();

    } catch (error) {
        console.error(error);
        status.textContent = "❌ Failed to send message.";
    }

    submitBtn.disabled = false;
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", setActiveNavLink, { passive: true });

document.addEventListener("click", (event) => {
  const placeholderLink = event.target.closest('a[href="#"]');
  if (placeholderLink) {
    event.preventDefault();
  }
});

renderSkills();
renderFilters();
renderProjects();
installImageFallbacks();
renderTestimonial();
setActiveNavLink();
