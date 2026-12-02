import { PROJECTS } from "./projects.js";
import {
  initIntroCurtain,
  initNavigation,
  initCopyEmail,
  initScrollReveals,
} from "./shared.js";

function renderProjectPage() {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("slug") || PROJECTS[0].slug;
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const idx = currentIndex === -1 ? 0 : currentIndex;
  const project = PROJECTS[idx];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  document.title = `${project.shortTitle} — itch VISUALS Case Study`;

  const root = document.getElementById("caseStudyRoot");
  if (!root) return;

  const paletteHtml = project.palette
    .map(
      (s) => `
      <span class="case-swatch">
        <span class="case-swatch-dot" style="background-color:${s.hex}"></span>
        <span>${s.name} · ${s.hex}</span>
      </span>
    `
    )
    .join("");

  const disciplinesHtml = project.disciplines
    .map((d) => `<span class="discipline-tag">${d}</span>`)
    .join("");

  // Varied editorial gallery rhythm: full-bleed -> 7/5 -> full -> 6/6 -> etc.
  const spanPatterns = [
    "gallery-span-12",
    "gallery-span-7",
    "gallery-span-5",
    "gallery-span-12",
    "gallery-span-6",
    "gallery-span-6",
  ];

  const items = project.gallery.slice(1);
  const galleryHtml = items
    .map((media, i) => {
      const isLastOrphan = i === items.length - 1 && i === 4;
      const spanClass = isLastOrphan
        ? "gallery-span-12"
        : spanPatterns[i % spanPatterns.length];
      return `
        <figure class="case-gallery-figure ${spanClass} reveal-up">
          <img src="${media.url}" alt="${media.alt}" loading="lazy" decoding="async" />
        </figure>
      `;
    })
    .join("");

  root.innerHTML = `
    <section class="case-hero">
      <div class="container">
        <a href="./work.html" class="case-back-link">← Back to Selected Work</a>
        <div class="case-header-grid">
          <div>
            <span class="section-index">${project.index} / ${project.category}</span>
            <h1 class="case-title">${project.title}</h1>
          </div>
          <div class="case-facts">
            <div>
              <span class="mono-label">Published</span>
              <p class="case-fact-value">${project.publishedDate}</p>
            </div>
            <div>
              <span class="mono-label">Tools</span>
              <p class="case-fact-value">${project.tools.join(", ")}</p>
            </div>
            <div style="grid-column: 1 / -1;">
              <span class="mono-label">Disciplines</span>
              <div class="cap-deliverables" style="margin-top:0.5rem;">${disciplinesHtml}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="case-cover-wrap">
      <img class="case-cover-img" src="${project.gallery[0].url}" alt="${project.gallery[0].alt}" />
    </div>

    <section class="case-narrative">
      <div class="container">
        <div class="case-narrative-grid">
          <div class="reveal-up">
            <span class="section-index">Overview</span>
          </div>
          <div>
            <p class="case-narrative-lead reveal-up">${project.overview}</p>
            <div class="case-narrative-cols">
              <div class="reveal-up">
                <h2 class="studio-col-title">Concept & Creative Approach</h2>
                <p class="studio-col-copy">${project.approach}</p>
              </div>
              <div class="reveal-up">
                <h2 class="studio-col-title">Color & Visual System</h2>
                <div class="case-swatches" style="margin-top:0.25rem;">${paletteHtml}</div>
                <div style="margin-top:1.5rem;">
                  <a href="${project.behanceUrl}" target="_blank" rel="noopener noreferrer" class="btn-ghost">View Original on Behance ↗</a>
                </div>
              </div>
            </div>
            <div class="case-note-box reveal-up">
              <span class="mono-label" style="display:block;margin-bottom:0.35rem;color:var(--accent);">Verified Source Note</span>
              All imagery, overview copy, palette notes, and tools above are sourced directly from the published Behance case study. Additional client challenge metrics can be appended in <code>src/data/projects.js</code> when available.
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="case-gallery-section" aria-label="Project Gallery">
      <div class="container">
        <div class="case-gallery-editorial">
          ${galleryHtml}
        </div>
      </div>
    </section>

    <section class="case-next-section" aria-label="Next Project">
      <div class="container">
        <span class="section-index" style="margin-bottom:1.5rem;">Next Case Study</span>
        <a href="./project.html?slug=${nextProject.slug}" class="case-next-card reveal-up">
          <div>
            <span class="mono-label">${nextProject.index} / ${nextProject.category}</span>
            <h2 class="section-title" style="margin-top:0.75rem;">${nextProject.shortTitle}</h2>
            <p class="work-subtitle" style="margin-top:0.65rem;">${nextProject.subtitle}</p>
            <span class="btn-ghost" style="margin-top:1.5rem;">Inspect Case Study →</span>
          </div>
          <div class="case-next-thumb">
            <img src="${nextProject.coverImage}" alt="${nextProject.title}" loading="lazy" decoding="async" />
          </div>
        </a>
      </div>
    </section>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  initIntroCurtain();
  initNavigation();
  renderProjectPage();
  initCopyEmail();
  initScrollReveals();
});
