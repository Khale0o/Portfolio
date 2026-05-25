const skills = {
  "Mobile & Frontend": ["Flutter", "Dart", "Responsive UI", "Dashboard UX"],
  "Backend & Database": ["Firebase Auth", "Cloud Firestore", "Firebase Hosting", "Supabase", "PostgreSQL", "RLS", "REST APIs"],
  "SaaS & Product": ["SaaS Architecture", "Multi-tenant Systems", "Role-based Access", "Business Dashboards", "Subscription Systems"],
  "AI / Computer Vision": ["Python", "Flask", "OpenCV", "MediaPipe"],
  "Tools & Deployment": ["Git", "GitHub", "VS Code", "Deployment", "Debugging"]
};

const projects = [
  {
    title: "SwimSaaS — Swimming Academy Management SaaS",
    shortTitle: "SwimSaaS",
    image: "assets/images/swimsaas.jpg",
    description: "Multi-role academy management system with Firebase Auth, Firestore, swimmers, parents, attendance, subscriptions, finance, parent dashboard, realtime attendance history, and responsive web dashboard.",
    tech: ["Flutter", "Firebase Auth", "Firestore", "Responsive Web", "SaaS"],
    status: "In production-readiness development",
    category: "SaaS / Academy Management",
    filters: ["SaaS", "Firebase"]
  },
  {
    title: "AcademyPro — Multi-tenant Academy Management Platform",
    shortTitle: "AcademyPro",
    image: "assets/images/academypro.jpg",
    description: "Academy SaaS with Supabase backend, RLS security, audit logs, role-based access, multi-academy separation, admin dashboard, and production hardening.",
    tech: ["Flutter", "Supabase", "PostgreSQL", "RLS", "Audit Logs"],
    status: "Advanced prototype",
    category: "SaaS / Multi-tenant Platform",
    filters: ["SaaS"]
  },
  {
    title: "Smart Parking System — Graduation Project",
    shortTitle: "Smart Parking",
    image: "assets/images/smart-parking.jpg",
    description: "Flutter and Firebase smart parking system with booking flow, QR generation, Firestore data, parking slots, analytics dashboard, and planned IoT integration with Arduino/ESP32-CAM.",
    tech: ["Flutter", "Firebase", "Firestore", "QR", "IoT Concept", "Analytics"],
    status: "Graduation project",
    category: "Mobile App / IoT / Firebase",
    filters: ["Firebase", "Mobile App", "IoT"]
  },
  {
    title: "Gym Management SaaS",
    shortTitle: "Gym SaaS",
    image: "assets/images/gym-saas.jpg",
    description: "Multi-tenant gym management SaaS concept with member subscriptions, attendance, NFC/QR check-in, workout tracking, owner dashboard, staff management, and finance modules.",
    tech: ["Flutter", "Firebase/Supabase", "NFC", "QR", "SaaS Architecture"],
    status: "Product concept",
    category: "SaaS / Gym Management",
    filters: ["SaaS", "Firebase"]
  },
  {
    title: "Human Speed Detection",
    shortTitle: "Speed Detection",
    image: "assets/images/speed-detection.jpg",
    description: "Computer vision prototype using Flutter frontend, Flask backend, OpenCV/MediaPipe Pose, and video-based human speed estimation.",
    tech: ["Flutter", "Flask", "Python", "OpenCV", "MediaPipe"],
    status: "Prototype",
    category: "Computer Vision / Flutter Integration",
    filters: ["Computer Vision", "Mobile App"]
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
    .replace(/[—/&]/g, " ")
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
    .map((project, index) => {
      const originalIndex = projects.indexOf(project);
      return `
        <article class="project-card">
          <div class="project-media">
            <img src="${project.image}" alt="${project.shortTitle} project preview" loading="lazy" onerror="this.remove(); this.parentElement.insertAdjacentHTML('beforeend', '<span class=&quot;project-initials&quot;>${initials(project.shortTitle)}</span>');" />
            <button class="overlay-link" type="button" data-project="${originalIndex}">Case Study ↗</button>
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
              <a class="btn btn-ghost" href="#">Live</a>
              <a class="btn btn-ghost" href="#">GitHub</a>
              <button class="btn" type="button" data-project="${originalIndex}">Case Study</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function caseStudyList(project, type) {
  const maps = {
    problem: [
      "Manual workflows make business reporting slow and error-prone.",
      "Owners need clear visibility over users, roles, subscriptions, attendance, and financial activity.",
      "A practical system must stay simple for staff while still supporting future growth."
    ],
    solution: [
      `A focused ${project.category.toLowerCase()} experience with clean screens and reusable workflow patterns.`,
      "Role-aware dashboards that separate daily operations from admin-level decisions.",
      "A data model planned around real users, frequent actions, and audit-friendly business records."
    ],
    features: [
      "Authentication and role-based navigation",
      "Responsive dashboard views for operations and management",
      "Structured records, status badges, search-friendly lists, and business summaries",
      "Future-ready demo, reporting, and deployment path"
    ],
    highlights: [
      `Tech stack: ${project.tech.join(", ")}`,
      "Component thinking for reusable cards, filters, forms, and dashboard modules",
      "Attention to mobile-first layouts and production-readiness details"
    ],
    learned: [
      "Good SaaS products need strong domain understanding before adding features.",
      "Dashboards are most useful when they reduce repeated decisions for the business owner.",
      "Clean UI matters most when it helps staff complete real daily workflows faster."
    ],
    next: [
      "Add richer analytics and exportable reports",
      "Improve onboarding and empty states",
      "Connect a live demo environment and real project media"
    ]
  };
  return maps[type].map((item) => `<li>${item}</li>`).join("");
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
    <ul>${caseStudyList(project, "problem")}</ul>
    <h3>Solution</h3>
    <ul>${caseStudyList(project, "solution")}</ul>
    <h3>Key Features</h3>
    <ul>${caseStudyList(project, "features")}</ul>
    <h3>Technical Highlights</h3>
    <ul>${caseStudyList(project, "highlights")}</ul>
    <h3>What I Learned</h3>
    <ul>${caseStudyList(project, "learned")}</ul>
    <h3>Next Improvements</h3>
    <ul>${caseStudyList(project, "next")}</ul>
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
    <div class="stars" aria-label="Five star sample rating">★★★★★</div>
    <div class="client-avatar" aria-hidden="true">${initials(item.name)}</div>
    <blockquote>“${item.text}”</blockquote>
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

function validateForm(event) {
  event.preventDefault();
  const fields = [...contactForm.querySelectorAll("input, select, textarea")];
  let valid = true;

  fields.forEach((field) => {
    const error = field.parentElement.querySelector(".error");
    error.textContent = "";

    if (!field.value.trim()) {
      error.textContent = `${field.parentElement.firstChild.textContent.trim()} is required.`;
      valid = false;
    } else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) {
      error.textContent = "Enter a valid email address.";
      valid = false;
    }
  });

  const status = contactForm.querySelector(".form-status");
  status.textContent = valid
    ? "Message UI submitted successfully. This portfolio currently uses a front-end only contact form."
    : "";

  if (valid) {
    contactForm.reset();
  }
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

menuToggle.addEventListener("click", openMenu);
menuClose.addEventListener("click", closeMenu);

menu.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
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

contactForm.addEventListener("submit", validateForm);

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", setActiveNavLink, { passive: true });

document.querySelectorAll('a[href="#"]').forEach((link) => {
  link.addEventListener("click", (event) => event.preventDefault());
});

renderSkills();
renderFilters();
renderProjects();
renderTestimonial();
setActiveNavLink();
