import { STUDIO_INFO } from "./studio.js";

export const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

export function initIntroCurtain() {
  const curtain = document.getElementById("introCurtain");
  if (!curtain) return;

  if (prefersReducedMotion) {
    curtain.remove();
    return;
  }

  window.setTimeout(() => {
    curtain.classList.add("is-done");
    window.setTimeout(() => curtain.remove(), 650);
  }, 420);
}

export function initNavigation() {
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

export function initCopyEmail() {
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

export function initScrollReveals() {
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

  document.querySelectorAll(".reveal-up").forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 90%",
        once: true,
      },
    });
  });
}
