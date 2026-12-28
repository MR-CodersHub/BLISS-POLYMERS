/* ==========================================================================
   ABOUT PAGE SCRIPT (about.js)
   ==========================================================================
   Powers:
   1. Circular Orbit Showcase (Ref Image 1 style: centered disc + peeking sides)
   2. Buyer Desk Segmented Tab Switcher (accessible keyboard navigation)
   ========================================================================== */

(function () {
  "use strict";

  function initTabs() {
    document.querySelectorAll("[data-bp-tabs]").forEach((group) => {
      const tabs = Array.from(group.querySelectorAll('[role="tab"]'));
      const panels = tabs
        .map((t) => document.getElementById(t.getAttribute("aria-controls")))
        .filter(Boolean);

      const activate = (index) => {
        tabs.forEach((tab, idx) => {
          const selected = idx === index;
          tab.setAttribute("aria-selected", String(selected));
          tab.tabIndex = selected ? 0 : -1;
          if (panels[idx]) panels[idx].hidden = !selected;
        });
      };

      tabs.forEach((tab, idx) => {
        tab.addEventListener("click", () => activate(idx));
        tab.addEventListener("keydown", (event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            const next = (idx + 1) % tabs.length;
            activate(next);
            tabs[next].focus();
          } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            const prev = (idx - 1 + tabs.length) % tabs.length;
            activate(prev);
            tabs[prev].focus();
          }
        });
      });
    });
  }

  function initOrbitShowcase() {
    const root = document.querySelector("[data-about-orbit]");
    if (!root) return;

    const slides = [
      {
        src: "assets/images/about-hero.webp",
        alt: "Stacked neutral, sage, and charcoal plastic storage crates",
        eyebrow: "Products",
        title: "Everyday Products",
        desc: "Practical plastic products that are easy to stack and carry.",
        graded: false,
      },
      {
        src: "assets/images/about-materials.webp",
        alt: "Sorted trays of raw polymer resin pellets on a neutral grey surface",
        eyebrow: "Material",
        title: "Clean Raw Material",
        desc: "Material is kept clean and dry before it is used.",
        graded: false,
      },
      {
        src: "assets/images/about-distribution.webp",
        alt: "Organized wholesale distribution warehouse aisle with stacked orders",
        eyebrow: "Delivery",
        title: "Packed for Transport",
        desc: "Counted and packed for buyers, distributors and shops.",
        graded: true,
      },
      {
        src: "assets/images/about-team.webp",
        alt: "Warehouse workers, for illustration",
        eyebrow: "Service",
        title: "Direct Contact",
        desc: "Clear answers from your first enquiry until your order is sent.",
        graded: true,
      },
    ];

    const mainImg = root.querySelector("[data-orbit-main-img]");
    const leftImg = root.querySelector("[data-orbit-left-img]");
    const rightImg = root.querySelector("[data-orbit-right-img]");
    const eyebrowEl = root.querySelector("[data-orbit-eyebrow]");
    const titleEl = root.querySelector("[data-orbit-title]");
    const descEl = root.querySelector("[data-orbit-desc]");
    const countEl = root.querySelector("[data-orbit-count]");
    const progressEl = root.querySelector("[data-orbit-progress]");
    const prevBtn = root.querySelector("[data-orbit-prev]");
    const nextBtn = root.querySelector("[data-orbit-next]");
    const sideLeftBtn = root.querySelector("[data-orbit-side-left]");
    const sideRightBtn = root.querySelector("[data-orbit-side-right]");
    const thumbs = Array.from(root.querySelectorAll("[data-orbit-thumb]"));

    let current = 0;

    const render = (index) => {
      current = (index + slides.length) % slides.length;
      const prevIdx = (current - 1 + slides.length) % slides.length;
      const nextIdx = (current + 1) % slides.length;
      const active = slides[current];

      if (mainImg) {
        mainImg.src = active.src;
        mainImg.alt = active.alt;
        mainImg.classList.toggle("bp-ed-photo", active.graded);
      }
      if (leftImg) {
        leftImg.src = slides[prevIdx].src;
        leftImg.alt = slides[prevIdx].alt;
        leftImg.classList.toggle("bp-ed-photo", slides[prevIdx].graded);
      }
      if (rightImg) {
        rightImg.src = slides[nextIdx].src;
        rightImg.alt = slides[nextIdx].alt;
        rightImg.classList.toggle("bp-ed-photo", slides[nextIdx].graded);
      }
      if (eyebrowEl) eyebrowEl.textContent = active.eyebrow;
      if (titleEl) titleEl.textContent = active.title;
      if (descEl) descEl.textContent = active.desc;
      if (countEl) countEl.textContent = `0${current + 1} / 0${slides.length}`;
      if (progressEl) progressEl.style.width = `${((current + 1) / slides.length) * 100}%`;

      thumbs.forEach((btn, idx) => {
        const isCurrent = idx === current;
        btn.classList.toggle("is-active", isCurrent);
        btn.setAttribute("aria-pressed", String(isCurrent));
      });
    };

    if (prevBtn) prevBtn.addEventListener("click", () => render(current - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => render(current + 1));
    if (sideLeftBtn) sideLeftBtn.addEventListener("click", () => render(current - 1));
    if (sideRightBtn) sideRightBtn.addEventListener("click", () => render(current + 1));
    thumbs.forEach((btn, idx) => btn.addEventListener("click", () => render(idx)));

    render(0);
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTabs();
    initOrbitShowcase();
  });
})();
