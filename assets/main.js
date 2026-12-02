import { PROJECTS } from "./projects.js";
import { CAPABILITIES, STUDIO_INFO } from "./studio.js";

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

/* --------------------------------------------------------------------------
   1. Intro Curtain Sequence
   -------------------------------------------------------------------------- */
function initIntroCurtain() {
  const curtain = document.getElementById("introCurtain");
  if (!curtain) return;

  if (prefersReducedMotion) {
    curtain.remove();
    return;
  }

  window.setTimeout(() => {
    curtain.classList.add("is-done");
    window.setTimeout(() => curtain.remove(), 750);
  }, 550);
}

/* --------------------------------------------------------------------------
   2. Header Scroll State & Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initNavigation() {
  const header = document.getElementById("siteHeader");
  const toggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (!toggle || !drawer) return;

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("drawer-open", open);
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   3. Hero Authentic Behance Montage + Pointer Parallax
   -------------------------------------------------------------------------- */
function initHeroMontage() {
  const stage = document.getElementById("heroStage");
  const thumbsWrap = document.getElementById("heroThumbs");
  const titleEl = document.getElementById("heroStageTitle");
  const catEl = document.getElementById("heroStageCat");
  if (!stage || !thumbsWrap) return;

  let activeIndex = 0;
  let timer = null;

  const slidesHtml = PROJECTS.map(
    (p, i) => `
      <div class="hero-stage-slide ${i === 0 ? "is-active" : ""}" data-slide="${i}">
        <img src="${p.coverImage}" alt="${p.title}" loading="${i === 0 ? "eager" : "lazy"}" decoding="async" />
      </div>
    `
  ).join("");

  stage.insertAdjacentHTML("afterbegin", slidesHtml);

  thumbsWrap.innerHTML = PROJECTS.map(
    (p, i) => `
      <button type="button" class="hero-thumb-btn ${i === 0 ? "is-active" : ""}" data-index="${i}" aria-label="Preview ${p.shortTitle}">
        <span>${p.index}</span>
        <span>${p.shortTitle}</span>
      </button>
    `
  ).join("");

  const slides = stage.querySelectorAll(".hero-stage-slide");
  const buttons = thumbsWrap.querySelectorAll(".hero-thumb-btn");

  const setActive = (idx) => {
    activeIndex = idx;
    slides.forEach((el, i) => el.classList.toggle("is-active", i === idx));
    buttons.forEach((btn, i) => btn.classList.toggle("is-active", i === idx));
    const current = PROJECTS[idx];
    if (titleEl) titleEl.textContent = current.shortTitle;
    if (catEl) catEl.textContent = `${current.index} / ${current.category}`;
  };

  setActive(0);

  buttons.forEach((btn) => {
    const idx = Number(btn.dataset.index);
    btn.addEventListener("click", () => {
      setActive(idx);
      restartAutoplay();
    });
    btn.addEventListener("mouseenter", () => {
      setActive(idx);
      restartAutoplay();
    });
  });

  stage.addEventListener("click", () => {
    window.location.href = `./project.html?slug=${PROJECTS[activeIndex].slug}`;
  });

  const restartAutoplay = () => {
    if (timer) window.clearInterval(timer);
    if (prefersReducedMotion) return;
    timer = window.setInterval(() => {
      setActive((activeIndex + 1) % PROJECTS.length);
    }, 4500);
  };
  restartAutoplay();

  // Subtle pointer-responsive depth on desktop
  if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    stage.addEventListener("pointermove", (e) => {
      const rect = stage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const activeImg = stage.querySelector(".hero-stage-slide.is-active img");
      if (activeImg) {
        activeImg.style.transform = `scale(1.04) translate(${x * -12}px, ${y * -12}px)`;
      }
    });

    stage.addEventListener("pointerleave", () => {
      const activeImg = stage.querySelector(".hero-stage-slide.is-active img");
      if (activeImg) {
        activeImg.style.transform = "scale(1) translate(0, 0)";
      }
    });
  }
}

/* --------------------------------------------------------------------------
   4. Selected Work Asymmetric Editorial Grid
   -------------------------------------------------------------------------- */
function renderWorkCard(project, mediaClass, extraCardClass = "") {
  const tags = project.disciplines
    .slice(0, 3)
    .map((d) => `<span class="discipline-tag">${d}</span>`)
    .join("");

  return `
    <a href="./project.html?slug=${project.slug}" class="work-card reveal-up ${extraCardClass}" aria-label="View case study: ${project.title}">
      <div class="work-media ${mediaClass}">
        <img class="work-img work-img--primary" src="${project.coverImage}" alt="${project.title}" loading="lazy" decoding="async" />
        <img class="work-img work-img--hover" src="${project.hoverImage}" alt="${project.shortTitle} secondary visual" loading="lazy" decoding="async" />
        <span class="work-media-badge">View Case Study ↗</span>
      </div>
      <div class="work-meta">
        <div class="work-title-group">
          <div class="work-title-row">
            <span class="work-index">${project.index}</span>
            <h3 class="work-title">${project.shortTitle}</h3>
          </div>
          <p class="work-subtitle">${project.subtitle} — ${project.year}</p>
        </div>
        <div class="work-disciplines">${tags}</div>
      </div>
    </a>
  `;
}

function initSelectedWork() {
  const container = document.getElementById("workEditorial");
  if (!container) return;

  const [p1, p2, p3, p4, p5, p6] = PROJECTS;

  container.innerHTML = `
    <!-- Row 1: Full-width Flagship (KNOT) -->
    <div class="work-row work-row--full">
      ${renderWorkCard(p1, "work-media--wide")}
    </div>

    <!-- Row 2: Asymmetric 7/5 Split with Stagger (OPAC + VEILÉ) -->
    <div class="work-row work-row--split-7-5">
      ${renderWorkCard(p2, "work-media--landscape")}
      ${renderWorkCard(p3, "work-media--portrait", "work-card--stagger")}
    </div>

    <!-- Row 3: Right-Aligned Offset Feature (CALA) -->
    <div class="work-row work-row--offset-right">
      <div class="work-offset-note reveal-up">
        <span class="mono-label">Curated Archive</span>
        <p class="work-subtitle">Six recent brand worlds—spanning hospitality, luxury beauty, eyewear, fashion, and fragrance.</p>
      </div>
      ${renderWorkCard(p4, "work-media--wide")}
    </div>

    <!-- Row 4: Asymmetric 5/7 Split (HOLDIT. + SILLAGE NUIT) -->
    <div class="work-row work-row--split-5-7">
      ${renderWorkCard(p5, "work-media--portrait")}
      ${renderWorkCard(p6, "work-media--landscape", "work-card--stagger")}
    </div>
  `;

  container.querySelectorAll("[data-project-slug]").forEach((card) => {
    const slug = card.dataset.projectSlug;
    card.addEventListener("click", () => openCaseModal(slug));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openCaseModal(slug);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   5. Interactive Capabilities Typographic List
   -------------------------------------------------------------------------- */
function initCapabilities() {
  const listEl = document.getElementById("capabilitiesList");
  const previewFrame = document.getElementById("capPreviewFrame");
  const previewLabel = document.getElementById("capPreviewLabel");
  const previewIndex = document.getElementById("capPreviewIndex");
  if (!listEl || !previewFrame) return;

  listEl.innerHTML = CAPABILITIES.map(
    (cap, i) => `
      <li class="cap-item ${i === 0 ? "is-active" : ""}" data-cap-index="${i}">
        <button type="button" class="cap-trigger" aria-expanded="${i === 0 ? "true" : "false"}">
          <span class="cap-index">${cap.index}</span>
          <span class="cap-name">${cap.title}</span>
          <span class="cap-plus" aria-hidden="true">+</span>
        </button>
        <div class="cap-panel">
          <div class="cap-panel-inner">
            <div class="cap-panel-content">
              <p class="cap-summary">${cap.summary}</p>
              <div class="cap-deliverables">
                ${cap.deliverables
                  .map((d) => `<span class="discipline-tag">${d}</span>`)
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      </li>
    `
  ).join("");

  previewFrame.innerHTML = CAPABILITIES.map(
    (cap, i) => `
      <img class="cap-preview-img ${i === 0 ? "is-active" : ""}" src="${cap.previewImage}" alt="${cap.previewLabel}" loading="lazy" decoding="async" data-preview="${i}" />
    `
  ).join("");

  const items = listEl.querySelectorAll(".cap-item");
  const imgs = previewFrame.querySelectorAll(".cap-preview-img");

  const setActiveCap = (idx) => {
    items.forEach((item, i) => {
      const active = i === idx;
      item.classList.toggle("is-active", active);
      const btn = item.querySelector(".cap-trigger");
      if (btn) btn.setAttribute("aria-expanded", String(active));
    });
    imgs.forEach((img, i) => img.classList.toggle("is-active", i === idx));
    const cap = CAPABILITIES[idx];
    if (previewLabel) previewLabel.textContent = cap.previewLabel;
    if (previewIndex) previewIndex.textContent = `${cap.index} / 06`;
  };

  setActiveCap(0);

  items.forEach((item) => {
    const idx = Number(item.dataset.capIndex);
    const trigger = item.querySelector(".cap-trigger");
    if (!trigger) return;
    trigger.addEventListener("click", () => setActiveCap(idx));
    trigger.addEventListener("mouseenter", () => setActiveCap(idx));
    trigger.addEventListener("focus", () => setActiveCap(idx));
  });
}

/* --------------------------------------------------------------------------
   6. Case Study Quick-View Modal (Verified Behance Content)
   -------------------------------------------------------------------------- */
let lastFocusedEl = null;

function openCaseModal(slug) {
  const modal = document.getElementById("caseModal");
  const body = document.getElementById("caseModalBody");
  const barTitle = document.getElementById("caseModalBarTitle");
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  if (!modal || !body || projectIndex === -1) return;

  const project = PROJECTS[projectIndex];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  lastFocusedEl = document.activeElement;
  if (barTitle) {
    barTitle.textContent = `${project.index} / ${project.shortTitle} — ${project.year}`;
  }

  const swatchesHtml = project.palette
    .map(
      (s) => `
      <span class="case-swatch">
        <span class="case-swatch-dot" style="background-color:${s.hex}"></span>
        <span>${s.name} ${s.hex}</span>
      </span>
    `
    )
    .join("");

  const galleryHtml = project.gallery
    .map(
      (item) => `
      <figure class="case-gallery-item ${item.layout === "full" ? "case-gallery-item--full" : ""}">
        <img src="${item.url}" alt="${item.alt}" loading="lazy" decoding="async" />
      </figure>
    `
    )
    .join("");

  body.innerHTML = `
    <span class="section-index">${project.index} — ${project.category}</span>
    <h2 class="case-hero-title">${project.title}</h2>

    <div class="case-meta-grid">
      <div>
        <p class="mono-label" style="margin-bottom:0.75rem;">Overview</p>
        <p class="case-overview-text">${project.overview}</p>
      </div>
      <div>
        <p class="mono-label" style="margin-bottom:0.75rem;">Creative Approach</p>
        <p class="case-overview-text">${project.approach}</p>
      </div>
      <div>
        <p class="mono-label" style="margin-bottom:0.75rem;">Details</p>
        <p class="case-overview-text" style="margin-bottom:0.75rem;">Published: ${project.publishedDate}<br/>Tools: ${project.tools.join(", ")}</p>
        <div class="case-swatches">${swatchesHtml}</div>
        <div style="margin-top:1.25rem;">
          <a href="${project.behanceUrl}" target="_blank" rel="noopener noreferrer" class="btn-ghost">Open on Behance ↗</a>
        </div>
      </div>
    </div>

    <div class="case-gallery">
      ${galleryHtml}
    </div>

    <div class="case-modal-next">
      <div>
        <span class="mono-label">Next Project</span>
        <p class="work-title" style="margin-top:0.35rem;">${nextProject.index} — ${nextProject.shortTitle}</p>
      </div>
      <button type="button" class="btn-primary" id="nextCaseBtn">View ${nextProject.shortTitle} →</button>
    </div>
  `;

  modal.scrollTop = 0;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  const nextBtn = document.getElementById("nextCaseBtn");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => openCaseModal(nextProject.slug));
  }

  const closeBtn = document.getElementById("caseModalClose");
  if (closeBtn) closeBtn.focus();
}

function closeCaseModal() {
  const modal = document.getElementById("caseModal");
  if (!modal || !modal.classList.contains("is-open")) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
    lastFocusedEl.focus();
  }
}

function initCaseModal() {
  const closeBtn = document.getElementById("caseModalClose");
  const modal = document.getElementById("caseModal");
  if (closeBtn) closeBtn.addEventListener("click", closeCaseModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeCaseModal();
    });
  }
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCaseModal();
  });
}

/* --------------------------------------------------------------------------
   7. Copy Email Utility
   -------------------------------------------------------------------------- */
function initCopyEmail() {
  const btn = document.getElementById("copyEmailBtn");
  const feedback = document.getElementById("copyFeedback");
  if (!btn || !feedback) return;

  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_INFO.email);
      feedback.textContent = "Copied to clipboard";
      window.setTimeout(() => {
        feedback.textContent = "";
      }, 2400);
    } catch {
      feedback.textContent = STUDIO_INFO.email;
    }
  });
}

/* --------------------------------------------------------------------------
   8. GSAP & ScrollTrigger Choreography
   -------------------------------------------------------------------------- */
function initMotion() {
  if (prefersReducedMotion || typeof window.gsap === "undefined") {
    document.querySelectorAll(".reveal-up").forEach((el) => {
      el.style.opacity = "1";
      el.style.transform = "none";
    });
    return;
  }

  const gsap = window.gsap;
  if (window.ScrollTrigger) {
    gsap.registerPlugin(window.ScrollTrigger);
  }

  // Hero entrance
  gsap.from(".hero-headline .line-inner", {
    yPercent: 110,
    duration: 0.95,
    stagger: 0.1,
    ease: "power4.out",
    delay: 0.45,
  });

  gsap.from(".hero-montage", {
    opacity: 0,
    y: 26,
    duration: 0.95,
    ease: "power3.out",
    delay: 0.6,
  });

  // Scroll reveals
  document.querySelectorAll(".reveal-up").forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.85,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        once: true,
      },
    });
  });
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  initIntroCurtain();
  initNavigation();
  initHeroMontage();
  initSelectedWork();
  initCapabilities();
  initCaseModal();
  initCopyEmail();
  initMotion();
});
