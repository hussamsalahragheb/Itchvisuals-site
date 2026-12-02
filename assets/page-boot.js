import { CAPABILITIES } from "./studio.js";
import {
  initIntroCurtain,
  initNavigation,
  initCopyEmail,
  initScrollReveals,
} from "./shared.js";

function renderServicesDetail() {
  const container = document.getElementById("servicesDetailList");
  if (!container) return;

  container.innerHTML = CAPABILITIES.map(
    (cap) => `
      <article class="service-detail-row reveal-up">
        <span class="cap-index">${cap.index}</span>
        <div>
          <h2 class="work-title">${cap.title}</h2>
          <p class="studio-col-copy" style="margin-top:0.75rem;">${cap.summary}</p>
        </div>
        <div>
          <span class="mono-label" style="display:block;margin-bottom:0.75rem;">Deliverables</span>
          <div class="cap-deliverables">
            ${cap.deliverables.map((d) => `<span class="discipline-tag">${d}</span>`).join("")}
          </div>
        </div>
        <div class="service-detail-thumb">
          <img src="${cap.previewImage}" alt="${cap.previewLabel}" loading="lazy" decoding="async" />
        </div>
      </article>
    `
  ).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  initIntroCurtain();
  initNavigation();
  renderServicesDetail();
  initCopyEmail();
  initScrollReveals();
});
