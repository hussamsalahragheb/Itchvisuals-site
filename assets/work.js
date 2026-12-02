import { PROJECTS } from "./projects.js";
import {
  initIntroCurtain,
  initNavigation,
  initCopyEmail,
  initScrollReveals,
} from "./shared.js";

function renderArchive(filter = "All") {
  const container = document.getElementById("workArchiveGrid");
  const countEl = document.getElementById("workCountLabel");
  if (!container) return;

  const filtered =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) =>
          p.disciplines.some((d) =>
            d.toLowerCase().includes(filter.toLowerCase())
          )
        );

  if (countEl) {
    countEl.textContent = `Showing 0${filtered.length} of 0${PROJECTS.length} Projects`;
  }

  container.innerHTML = filtered
    .map((p, i) => {
      const isWide = i % 3 === 0;
      const tags = p.disciplines
        .slice(0, 3)
        .map((d) => `<span class="discipline-tag">${d}</span>`)
        .join("");

      return `
        <a href="./project.html?slug=${p.slug}" class="work-card ${isWide ? "gallery-span-12" : "gallery-span-6"}">
          <div class="work-media ${isWide ? "work-media--wide" : "work-media--landscape"}">
            <img class="work-img work-img--primary" src="${p.coverImage}" alt="${p.title}" loading="${i < 2 ? "eager" : "lazy"}" decoding="async" />
            <img class="work-img work-img--hover" src="${p.hoverImage}" alt="${p.shortTitle} secondary visual" loading="lazy" decoding="async" />
            <span class="work-media-badge">Open Case Study ↗</span>
          </div>
          <div class="work-meta">
            <div class="work-title-group">
              <div class="work-title-row">
                <span class="work-index">${p.index}</span>
                <h2 class="work-title">${p.shortTitle}</h2>
              </div>
              <p class="work-subtitle">${p.subtitle} — ${p.year}</p>
            </div>
            <div class="work-disciplines">${tags}</div>
          </div>
        </a>
      `;
    })
    .join("");
}

function initFilters() {
  const buttons = document.querySelectorAll("[data-filter]");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderArchive(btn.dataset.filter);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initIntroCurtain();
  initNavigation();
  renderArchive("All");
  initFilters();
  initCopyEmail();
  initScrollReveals();
});
