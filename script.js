(() => {
  "use strict";

  /* ========================================================================
     1. Project Catalog Data
     ======================================================================== */
  const ICONS = {
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    spark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`,
    erp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>`,
    store: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
    health: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
    cloud: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/><path d="M12 13v6"/><path d="m9 16 3-3 3 3"/></svg>`,
    game: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="15" y1="13" x2="15.01" y2="13"/><line x1="18" y1="11" x2="18.01" y2="11"/><rect x="2" y="6" width="20" height="12" rx="4"/></svg>`,
    tower: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21h16"/><path d="M6 21V8l2-2V3h3v2h2V3h3v3l2 2v13"/><path d="M10 21v-5a2 2 0 0 1 4 0v5"/></svg>`,
    target: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>`,
    cards: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>`
  };

  const PROJECTS = [
    {
      id: "zynbox",
      title: "ZynBox",
      badge: "Web & Tools",
      categories: ["web", "ai"],
      theme: "theme-cyan",
      icon: ICONS.download,
      metric: "Multi-Tool Utility Suite",
      shortDesc: "Django-based social media video/audio downloader, WhatsApp status saver, and real-time internet speed tester.",
      fullDesc: "ZynBox is an all-in-one web utility platform built with Django, combining high-speed social media video & audio extraction, WhatsApp status saving, and a built-in network speed tester behind a responsive, clutter-free interface.",
      highlights: [
        "Fast video & audio format parsing across popular social platforms",
        "Dedicated WhatsApp status saver workflow with instant preview",
        "Integrated real-time download/upload bandwidth speed tester",
        "Clean mobile-first web UI deployed live for public access"
      ],
      tech: ["Python", "Django", "REST APIs", "Media Pipelines", "HTML5/CSS3"],
      liveUrl: "https://zynbox.duckdns.org/",
      serviceType: "Web Development & SaaS"
    },
    {
      id: "clarix",
      title: "Clarix AI Photo Enhancer",
      badge: "AI & Tools",
      categories: ["ai"],
      theme: "theme-violet",
      icon: ICONS.spark,
      metric: "GFPGAN · Real-ESRGAN",
      shortDesc: "Browser-based AI photo restoration tool using GFPGAN, Real-ESRGAN, and custom WebGL shaders.",
      fullDesc: "Clarix brings studio-grade image restoration and upscaling directly to the browser. Combining GFPGAN facial restoration, Real-ESRGAN super-resolution, and GPU-accelerated WebGL shaders, users can revive blurry or low-resolution photos effortlessly.",
      highlights: [
        "Face detail recovery powered by GFPGAN neural enhancement",
        "Crisp high-resolution upscaling with Real-ESRGAN pipelines",
        "Real-time WebGL shader post-processing and before/after comparison",
        "Live hosted web application on clarix.faizansoft.site"
      ],
      tech: ["GFPGAN", "Real-ESRGAN", "WebGL Shaders", "Python", "AI Vision"],
      liveUrl: "https://clarix.faizansoft.site",
      serviceType: "AI & Automation Tools"
    },
    {
      id: "gsms",
      title: "GSMS – General Store Management System",
      badge: "Web & SaaS",
      categories: ["web"],
      theme: "theme-indigo",
      icon: ICONS.erp,
      metric: "13 Apps · 51 Models · 127 Routes",
      shortDesc: "Full-scale retail ERP built with Django featuring 13 modular apps, 51 relational models, and 127 routes.",
      fullDesc: "GSMS is a comprehensive enterprise retail ERP engineered in Django to power end-to-end store operations—from POS billing, inventory batches, supplier ledgers, and staff permissions to financial analytics and automated reporting.",
      highlights: [
        "Modular Django architecture spanning 13 dedicated business apps",
        "Normalized relational schema with 51 production database models",
        "127 secured routes covering POS, stock control, accounting & RBAC",
        "Real-time sales dashboards, invoice generation & low-stock alerts"
      ],
      tech: ["Python", "Django", "PostgreSQL / SQL", "ERP Architecture", "RBAC"],
      liveUrl: null,
      serviceType: "Web Development & SaaS"
    },
    {
      id: "faizanmart",
      title: "FaizanMart",
      badge: "Web & SaaS",
      categories: ["web"],
      theme: "theme-cyan",
      icon: ICONS.store,
      metric: "Multi-Vendor Marketplace",
      shortDesc: "Multi-vendor Django e-commerce marketplace with storefront management, cart checkout, and order tracking.",
      fullDesc: "FaizanMart is a multi-vendor e-commerce platform built with Django, letting independent sellers manage catalogs, track orders, and process customer checkouts within one clean storefront.",
      highlights: [
        "Dedicated vendor onboarding, product inventory & commission workflows",
        "Searchable catalog with category filtering, cart & order lifecycle",
        "Role-separated dashboards for customers, sellers & platform admins",
        "Optimized database queries and responsive storefront templates"
      ],
      tech: ["Python", "Django", "E-Commerce", "REST APIs", "Responsive UI"],
      liveUrl: null,
      serviceType: "Web Development & SaaS"
    },
    {
      id: "healthcare-triage",
      title: "AI-Powered Healthcare Triage & Appointment System",
      badge: "AI & Tools",
      categories: ["ai"],
      theme: "theme-emerald",
      icon: ICONS.health,
      metric: "Triage & Lab Reports",
      shortDesc: "Intelligent patient triage, doctor appointment scheduling, and digital lab report management system.",
      fullDesc: "Designed to streamline clinical intake, this system pairs AI-assisted symptom triage with structured doctor appointment booking and centralized laboratory report tracking for patients and healthcare providers.",
      highlights: [
        "AI-assisted preliminary symptom triage and priority categorization",
        "Direct doctor slot booking, queue updates & appointment history",
        "Digital lab report upload, verification & patient portal access",
        "Role-based workflows for patients, doctors, and clinic staff"
      ],
      tech: ["Python", "Django", "AI Triage", "Healthcare SaaS", "REST APIs"],
      liveUrl: null,
      serviceType: "AI & Automation Tools"
    },
    {
      id: "midasbuy-automation",
      title: "Midasbuy Automation",
      badge: "AI & Tools",
      categories: ["ai"],
      theme: "theme-indigo",
      icon: ICONS.cloud,
      metric: "Cloud Pipeline",
      shortDesc: "Cloud-deployed automation pipeline engineered for reliable, high-speed transaction workflows and monitoring.",
      fullDesc: "A resilient cloud-deployed automation pipeline built to execute repetitive digital top-up and verification operations with automated retries, structured logging, and real-time operational alerts.",
      highlights: [
        "Headless cloud execution with fault-tolerant retry & state handling",
        "Queue-driven job orchestration for consistent throughput",
        "Automated status notifications, audit logs & error recovery",
        "Designed for unattended 24/7 cloud operation"
      ],
      tech: ["Python", "Cloud Automation", "Task Queues", "Bot Pipelines", "Linux"],
      liveUrl: null,
      serviceType: "AI & Automation Tools"
    },
    {
      id: "tamelands",
      title: "TameLands",
      badge: "Games",
      categories: ["games"],
      theme: "theme-amber",
      icon: ICONS.game,
      metric: "Unity 6 · 3D Survival",
      shortDesc: "3D survival & creature-taming prototype in Unity 6 with first-person viewmodel, PBR textures, and mobile controls.",
      fullDesc: "TameLands is a 3D survival and creature-taming game prototype engineered in Unity 6 URP, showcasing responsive first-person viewmodel animations, realistic PBR environments, and ergonomic mobile touch controls.",
      highlights: [
        "Built on Unity 6 with Universal Render Pipeline (URP) & PBR materials",
        "Custom first-person viewmodel controller with smooth camera feel",
        "Creature-taming & survival interaction mechanics",
        "Optimized virtual joystick & touch input scheme for mobile devices"
      ],
      tech: ["Unity 6", "C#", "URP", "PBR Materials", "Mobile Controls"],
      liveUrl: null,
      serviceType: "Game Development"
    },
    {
      id: "trooprush",
      title: "TroopRush",
      badge: "Games",
      categories: ["games"],
      theme: "theme-amber",
      icon: ICONS.tower,
      metric: "3-Tier Towers · 3-Star Loop",
      shortDesc: "Mobile tower-capture strategy game in Unity featuring 3-tier tower silhouettes and 3-star progression.",
      fullDesc: "TroopRush is a fast-paced mobile tower-capture strategy game built in Unity where players deploy tactical troop waves, upgrade distinct 3-tier tower silhouettes, and master levels through a rewarding 3-star progression system.",
      highlights: [
        "Intuitive drag-and-deploy troop routing and real-time lane battles",
        "Readable 3-tier tower upgrade silhouettes with distinct visual feedback",
        "Level-based 3-star rating & balanced difficulty progression",
        "Tuned for smooth frame rates across mid-range Android devices"
      ],
      tech: ["Unity", "C#", "Strategy AI", "Mobile UI", "Game Systems"],
      liveUrl: null,
      serviceType: "Game Development"
    },
    {
      id: "arrow-out-3d",
      title: "Arrow Out 3D",
      badge: "Games",
      categories: ["games"],
      theme: "theme-violet",
      icon: ICONS.target,
      metric: "3D Mobile Puzzle / Action",
      shortDesc: "Tactile 3D mobile puzzle and action game engineered for snappy sessions, physics feedback, and crisp visuals.",
      fullDesc: "Arrow Out 3D blends spatial puzzle solving with crisp 3D action mechanics. Designed for mobile play, it delivers immediate tactile satisfaction, escalating stage challenges, and clean visual clarity.",
      highlights: [
        "Responsive touch-driven 3D puzzle/action mechanics",
        "Snappy physics feedback, visual polish & particle cues",
        "Progressive level design built for high player retention",
        "Lightweight mobile build footprint with smooth 60 FPS performance"
      ],
      tech: ["Unity", "C#", "3D Physics", "URP", "Mobile Game"],
      liveUrl: null,
      serviceType: "Game Development"
    },
    {
      id: "flashcard-quiz-app",
      title: "Flashcard Quiz App",
      badge: "Web & Tools",
      categories: ["web", "ai"],
      theme: "theme-emerald",
      icon: ICONS.cards,
      metric: "Interactive Learning Tool",
      shortDesc: "Interactive flashcard & quiz study application with deck organization, score tracking, and active recall.",
      fullDesc: "A focused web study tool built around active recall, letting learners create custom flashcard decks, flip through interactive prompts, run timed quiz sessions, and monitor mastery progress over time.",
      highlights: [
        "Smooth interactive card-flip animations and deck categorization",
        "Instant quiz scoring with progress & accuracy tracking",
        "Keyboard-friendly, mobile-responsive learning interface",
        "Clean modular architecture ready for spaced-repetition workflows"
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "Web App", "UX Design"],
      liveUrl: null,
      serviceType: "Web Development & SaaS"
    },
    {
      id: "escrow-verification-system",
      title: "Escrow Verification System",
      badge: "Web & Tools",
      categories: ["web", "ai"],
      theme: "theme-cyan",
      icon: ICONS.shield,
      metric: "Trust & Milestone Security",
      shortDesc: "Secure escrow & transaction verification system with milestone approvals, audit trails, and dispute safeguards.",
      fullDesc: "Built to protect buyers and sellers in digital deals, the Escrow Verification System provides structured identity/transaction verification, milestone release checkpoints, and transparent audit histories.",
      highlights: [
        "Step-by-step verification workflow for parties and deliverables",
        "Milestone-based status transitions with immutable audit logging",
        "Dispute review states and clear transaction transparency",
        "Designed for secure integration into marketplaces and agencies"
      ],
      tech: ["Python", "Django", "Security Workflows", "REST APIs", "Verification"],
      liveUrl: null,
      serviceType: "Web Development & SaaS"
    }
  ];

  /* ========================================================================
     2. Utility: Toast Notifications
     ======================================================================== */
  const toastContainer = document.getElementById("toast-container");

  function showToast(message, type = "info", duration = 4200) {
    if (!toastContainer) return;
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.setAttribute("role", "status");

    const dot = document.createElement("span");
    dot.className = "toast-dot";
    dot.setAttribute("aria-hidden", "true");

    const text = document.createElement("span");
    text.textContent = message;

    toast.append(dot, text);
    toastContainer.appendChild(toast);

    window.setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "opacity 200ms ease, transform 200ms ease";
      window.setTimeout(() => toast.remove(), 220);
    }, duration);
  }

  /* ========================================================================
     3. Portfolio Rendering & Category Filtering
     ======================================================================== */
  const portfolioGrid = document.getElementById("portfolio-grid");
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  let currentFilter = "all";

  function updateFilterCounts() {
    const counts = {
      all: PROJECTS.length,
      web: PROJECTS.filter((p) => p.categories.includes("web")).length,
      ai: PROJECTS.filter((p) => p.categories.includes("ai")).length,
      games: PROJECTS.filter((p) => p.categories.includes("games")).length
    };

    document.querySelectorAll(".filter-count").forEach((el) => {
      const key = el.getAttribute("data-count");
      if (key && key in counts) {
        el.textContent = String(counts[key]);
      }
    });
  }

  const FLAGSHIP_IDS = ["clarix", "zynbox", "gsms", "faizanmart", "tamelands"];

  function createFlagshipRow(project, rowIndex) {
    const row = document.createElement("article");
    row.className = `flagship-row${rowIndex % 2 === 1 ? " is-reversed" : ""}`;
    row.dataset.id = project.id;

    const livePillHtml = project.liveUrl
      ? `<span class="live-pill"><span class="live-pill-dot" aria-hidden="true"></span>Live</span>`
      : "";

    const liveButtonHtml = project.liveUrl
      ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-live" aria-label="Open ${project.title} live site">Visit live &nearr;</a>`
      : "";

    const techTagsHtml = project.tech
      .slice(0, 4)
      .map((t) => `<span class="tech-tag">${t}</span>`)
      .join("");

    row.innerHTML = `
      <div class="flagship-specimen">
        <div class="specimen-top">
          <span class="specimen-category">${project.badge}</span>
          ${livePillHtml}
        </div>
        <div class="specimen-bottom">
          <span class="specimen-metric">${project.metric}</span>
          <span class="specimen-icon" aria-hidden="true">${project.icon}</span>
        </div>
      </div>
      <div class="flagship-content">
        <h3 class="flagship-title">${project.title}</h3>
        <p class="flagship-desc">${project.shortDesc}</p>
        <div class="tag-row">${techTagsHtml}</div>
        <div class="project-actions">
          <button type="button" class="btn-details" data-project-id="${project.id}">
            <span>Inspect details</span>
            <span aria-hidden="true">&rarr;</span>
          </button>
          ${liveButtonHtml}
        </div>
      </div>
    `;

    return row;
  }

  function createCompactRow(project) {
    const row = document.createElement("article");
    row.className = "compact-row";
    row.dataset.id = project.id;

    const liveButtonHtml = project.liveUrl
      ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-live" aria-label="Open ${project.title} live site">Live &nearr;</a>`
      : "";

    row.innerHTML = `
      <div class="compact-row-main">
        <h3 class="compact-title">${project.title}</h3>
        <span class="compact-category">${project.badge} &middot; ${project.metric}</span>
      </div>
      <p class="compact-desc">${project.shortDesc}</p>
      <div class="compact-row-actions">
        <button type="button" class="btn-details" data-project-id="${project.id}">
          <span>Details</span>
          <span aria-hidden="true">&rarr;</span>
        </button>
        ${liveButtonHtml}
      </div>
    `;

    return row;
  }

  function renderPortfolio(filter = "all") {
    if (!portfolioGrid) return;
    currentFilter = filter;
    const filtered =
      filter === "all"
        ? PROJECTS
        : PROJECTS.filter((project) => project.categories.includes(filter));

    const flagships = FLAGSHIP_IDS
      .map((id) => filtered.find((project) => project.id === id))
      .filter(Boolean);
    const remaining = filtered.filter((project) => !FLAGSHIP_IDS.includes(project.id));

    portfolioGrid.innerHTML = "";
    const fragment = document.createDocumentFragment();

    if (flagships.length > 0) {
      const flagshipList = document.createElement("div");
      flagshipList.className = "flagship-list";
      flagships.forEach((project, idx) => {
        flagshipList.appendChild(createFlagshipRow(project, idx));
      });
      fragment.appendChild(flagshipList);
    }

    if (remaining.length > 0) {
      const compactBlock = document.createElement("div");
      compactBlock.className = "compact-work-block";

      if (flagships.length > 0) {
        const heading = document.createElement("h3");
        heading.className = "compact-work-heading";
        heading.textContent = "More shipped work";
        compactBlock.appendChild(heading);
      }

      const compactList = document.createElement("div");
      compactList.className = "compact-list";
      remaining.forEach((project) => {
        compactList.appendChild(createCompactRow(project));
      });
      compactBlock.appendChild(compactList);
      fragment.appendChild(compactBlock);
    }

    portfolioGrid.appendChild(fragment);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter") || "all";
      if (filter === currentFilter) return;

      filterButtons.forEach((item) => {
        const isSelected = item === btn;
        item.classList.toggle("active", isSelected);
        item.setAttribute("aria-selected", String(isSelected));
      });

      renderPortfolio(filter);
    });
  });

  updateFilterCounts();
  renderPortfolio("all");

  /* ========================================================================
     4. Project Details Modal
     ======================================================================== */
  const modal = document.getElementById("project-modal");
  const modalDialog = modal ? modal.querySelector(".modal-dialog") : null;
  const modalCloseBtn = document.getElementById("modal-close");
  const modalHero = document.getElementById("modal-hero");
  const modalCategory = document.getElementById("modal-category");
  const modalLivePill = document.getElementById("modal-live-pill");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalTech = document.getElementById("modal-tech");
  const modalLiveBtn = document.getElementById("modal-live-btn");
  const modalInquireBtn = document.getElementById("modal-inquire-btn");

  let activeProject = null;
  let lastFocusedTrigger = null;

  function openProjectModal(projectId, triggerEl = null) {
    const project = PROJECTS.find((item) => item.id === projectId);
    if (!project || !modal) return;

    activeProject = project;
    lastFocusedTrigger = triggerEl || document.activeElement;

    modalHero.className = `modal-hero ${project.theme}`;
    modalCategory.textContent = project.badge;
    modalTitle.textContent = project.title;
    modalSummary.textContent = project.fullDesc;

    modalHighlights.innerHTML = "";
    project.highlights.forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      modalHighlights.appendChild(li);
    });

    modalTech.innerHTML = "";
    project.tech.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "tech-tag";
      span.textContent = tag;
      modalTech.appendChild(span);
    });

    if (project.liveUrl) {
      modalLivePill.hidden = false;
      modalLiveBtn.hidden = false;
      modalLiveBtn.href = project.liveUrl;
    } else {
      modalLivePill.hidden = true;
      modalLiveBtn.hidden = true;
      modalLiveBtn.href = "#";
    }

    modal.hidden = false;
    document.body.classList.add("modal-open");
    if (modalDialog) {
      modalDialog.focus();
    }
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
    activeProject = null;
  }

  if (portfolioGrid) {
    portfolioGrid.addEventListener("click", (event) => {
      const btn = event.target.closest(".btn-details");
      if (!btn) return;
      const projectId = btn.getAttribute("data-project-id");
      if (projectId) {
        openProjectModal(projectId, btn);
      }
    });
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeProjectModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
  }

  if (modalInquireBtn) {
    modalInquireBtn.addEventListener("click", () => {
      const selectedProject = activeProject;
      closeProjectModal();

      const contactSection = document.getElementById("contact");
      const serviceSelect = document.getElementById("inquiry-service");
      const detailsInput = document.getElementById("inquiry-details");

      if (selectedProject) {
        if (serviceSelect) {
          serviceSelect.value = selectedProject.serviceType;
        }
        if (detailsInput && !detailsInput.value.trim()) {
          detailsInput.value = `Hi FaizanSoft Labs, I'm interested in building a project similar to ${selectedProject.title}. Here are my requirements:\n`;
        }
      }

      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
      window.setTimeout(() => {
        const nameInput = document.getElementById("inquiry-name");
        if (nameInput) nameInput.focus();
      }, 450);
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (modal && !modal.hidden) {
        closeProjectModal();
      }
      closeMobileMenu();
    }
  });

  /* ========================================================================
     5. Interactive Horizontal Accordions (Services & Careers)
     ======================================================================== */
  document.querySelectorAll(".accordion-list").forEach((list) => {
    const isSingleOpen = list.getAttribute("data-accordion") === "services";
    const items = Array.from(list.querySelectorAll(".accordion-item"));

    items.forEach((item) => {
      const trigger = item.querySelector(".accordion-trigger");
      if (!trigger) return;

      trigger.addEventListener("click", () => {
        const isCurrentlyOpen = item.classList.contains("is-open");

        if (isSingleOpen && !isCurrentlyOpen) {
          items.forEach((sibling) => {
            if (sibling !== item) {
              sibling.classList.remove("is-open");
              const sibTrigger = sibling.querySelector(".accordion-trigger");
              if (sibTrigger) sibTrigger.setAttribute("aria-expanded", "false");
            }
          });
        }

        item.classList.toggle("is-open", !isCurrentlyOpen);
        trigger.setAttribute("aria-expanded", String(!isCurrentlyOpen));
      });
    });
  });

  /* ========================================================================
     6. Header Scroll State & Mobile Menu
     ======================================================================== */
  const siteHeader = document.querySelector(".site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  function updateHeaderOnScroll() {
    if (!siteHeader) return;
    siteHeader.classList.toggle("scrolled", window.scrollY > 20);
  }

  window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });
  updateHeaderOnScroll();

  function openMobileMenu() {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.classList.add("open");
    mobileMenu.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation menu");
    document.body.classList.add("menu-open");
  }

  function closeMobileMenu() {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.classList.remove("open");
    mobileMenu.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    document.body.classList.remove("menu-open");
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.contains("open");
      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    mobileMenu.querySelectorAll(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 860 && mobileMenu.classList.contains("open")) {
        closeMobileMenu();
      }
    });
  }

  // Highlight active section in navbar (only for in-page hash links)
  const hashNavLinks = navLinks.filter((link) => (link.getAttribute("href") || "").startsWith("#"));
  const observedSections = Array.from(document.querySelectorAll("main section[id]"));
  if ("IntersectionObserver" in window && observedSections.length > 0 && hashNavLinks.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          hashNavLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );

    observedSections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* ========================================================================
     6. Scroll Reveal Animations
     ======================================================================== */
  const revealElements = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && revealElements.length > 0) {
    document.documentElement.classList.add("js-enhanced");

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ========================================================================
     7. Copy Email Action
     ======================================================================== */
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.getAttribute("data-copy") || "contact@faizansoft.site";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const tempInput = document.createElement("input");
          tempInput.value = email;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand("copy");
          tempInput.remove();
        }
        copyEmailBtn.textContent = "Copied!";
        showToast(`Copied ${email} to clipboard.`, "success");
        window.setTimeout(() => {
          copyEmailBtn.textContent = "Copy email";
        }, 2200);
      } catch {
        showToast(`Email: ${email}`, "info");
      }
    });
  }

  /* ========================================================================
     8. Contact Form (Web3Forms AJAX Ready + Graceful Fallback)
     ======================================================================== */
  const contactForm = document.getElementById("contact-form");
  const submitBtn = document.getElementById("form-submit-btn");
  const submitBtnLabel = submitBtn ? submitBtn.querySelector(".btn-label") : null;
  const defaultSubmitLabel = submitBtnLabel ? submitBtnLabel.textContent.trim() : "Send Project Inquiry";
  const loadingSubmitLabel =
    (submitBtn && submitBtn.getAttribute("data-loading-label")) || "Sending Inquiry...";
  const isCareersForm = Boolean(contactForm && contactForm.dataset.formType === "careers");
  const formStatus = document.getElementById("form-status");

  function showInlineStatus(type, htmlContent) {
    if (!formStatus) return;
    formStatus.className = `form-status ${type}`;
    formStatus.innerHTML = htmlContent;
    formStatus.hidden = false;
  }

  function setLoadingState(isLoading) {
    if (!submitBtn) return;
    submitBtn.disabled = isLoading;
    submitBtn.classList.toggle("loading", isLoading);
    if (submitBtnLabel) {
      submitBtnLabel.textContent = isLoading ? loadingSubmitLabel : defaultSubmitLabel;
    }
  }

  if (contactForm) {
    const inputs = Array.from(contactForm.querySelectorAll("input[required], select[required], textarea[required]"));
    inputs.forEach((field) => {
      field.addEventListener("input", () => field.classList.remove("invalid"));
      field.addEventListener("change", () => field.classList.remove("invalid"));
    });

    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const nameField = document.getElementById("inquiry-name");
      const emailField = document.getElementById("inquiry-email");
      const serviceField = document.getElementById("inquiry-service");
      const detailsField = document.getElementById("inquiry-details");

      const name = nameField.value.trim();
      const email = emailField.value.trim();
      const service = serviceField.value.trim();
      const message = detailsField.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      let firstInvalid = null;
      if (!name) {
        nameField.classList.add("invalid");
        firstInvalid = firstInvalid || nameField;
      }
      if (!emailPattern.test(email)) {
        emailField.classList.add("invalid");
        firstInvalid = firstInvalid || emailField;
      }
      if (!service) {
        serviceField.classList.add("invalid");
        firstInvalid = firstInvalid || serviceField;
      }
      if (message.length < 10) {
        detailsField.classList.add("invalid");
        firstInvalid = firstInvalid || detailsField;
      }

      if (firstInvalid) {
        firstInvalid.focus();
        showInlineStatus(
          "error",
          isCareersForm
            ? "Please complete all required fields (valid email and at least 10 characters about your background)."
            : "Please complete all required fields (valid email and at least 10 characters in project details)."
        );
        showToast("Please check the highlighted form fields.", "error");
        return;
      }

      const formData = new FormData(contactForm);
      const accessKey = String(formData.get("access_key") || "").trim();

      // Build direct WhatsApp & Email handoff URLs using entered values
      const summaryText = isCareersForm
        ? `Hello FaizanSoft Labs!\nName: ${name}\nEmail: ${email}\nRole: ${service}\nDetails: ${message}`
        : `Hello FaizanSoft Labs!\nName: ${name}\nEmail: ${email}\nService: ${service}\nProject Details: ${message}`;
      const waUrl = `https://wa.me/923411581043?text=${encodeURIComponent(summaryText)}`;
      const mailtoUrl = `mailto:contact@faizansoft.site?subject=${encodeURIComponent(
        isCareersForm ? `${service} — ${name}` : `Project Inquiry: ${service} — ${name}`
      )}&body=${encodeURIComponent(summaryText)}`;

      if (!accessKey) {
        showInlineStatus(
          "error",
          `Form submission key is missing. You can reach us directly below:
          <div class="form-status-actions">
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer">Send via WhatsApp &rarr;</a>
            <a href="${mailtoUrl}">Open in Email Client &rarr;</a>
          </div>`
        );
        showToast("Unable to submit form. Direct contact links are ready below.", "error", 5200);
        return;
      }

      // Live Web3Forms AJAX submission
      setLoadingState(true);
      try {
        const payload = {
          access_key: accessKey,
          subject: String(formData.get("subject") || "New Project Inquiry — FaizanSoft Labs"),
          from_name: String(formData.get("from_name") || "FaizanSoft Labs Website"),
          botcheck: Boolean(formData.get("botcheck")),
          name,
          email,
          service,
          message
        };
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(payload)
        });

        const result = await response.json();
        if (response.ok && result.success) {
          showInlineStatus(
            "success",
            isCareersForm
              ? "<strong>Application received!</strong> Thank you for applying as a Client Hunter at FaizanSoft Labs. We will review and respond within 24 hours."
              : "<strong>Thank you!</strong> Your project inquiry has been sent to FaizanSoft Labs. We will respond within 24 hours."
          );
          showToast(
            isCareersForm
              ? "Application sent successfully! We'll be in touch soon."
              : "Inquiry sent successfully! We'll be in touch soon.",
            "success"
          );
          contactForm.reset();
        } else {
          throw new Error(result.message || "Submission failed");
        }
      } catch (error) {
        showInlineStatus(
          "error",
          `We couldn't submit the form automatically right now. You can send your exact inquiry directly below:
          <div class="form-status-actions">
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer">Send via WhatsApp &rarr;</a>
            <a href="${mailtoUrl}">Send via Email &rarr;</a>
          </div>`
        );
        showToast("Could not submit form. Direct WhatsApp & Email links are ready below.", "error", 5200);
      } finally {
        setLoadingState(false);
      }
    });
  }
})();
