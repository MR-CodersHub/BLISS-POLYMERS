/* ==========================================================================
   HOME PAGE SCRIPT (home.js)
   ==========================================================================
   Powers:
   1. Product range showcase that plays by itself ([data-home-orbit])
   2. Segmented Manufacturing Capabilities Tabs ([data-bp-tabs])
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
          } else if (event.key === "Home") {
            event.preventDefault();
            activate(0);
            tabs[0].focus();
          } else if (event.key === "End") {
            event.preventDefault();
            const last = tabs.length - 1;
            activate(last);
            tabs[last].focus();
          }
        });
      });
    });
  }

  function initCategoryOrbit() {
    const root = document.querySelector("[data-home-orbit]");
    if (!root) return;

    const slides = [
      {
        src: "assets/images/prod-crate-ventilated.webp",
        alt: "Ventilated folding perforated HDPE industrial plastic crate cutout",
        eyebrow: "Crates",
        title: "Industrial Crates",
        desc: "Folding and lidded crates for moving, stacking and storing goods.",
        href: "products.html?category=crates",
        ctaLabel: "Browse Crates"
      },
      {
        src: "assets/images/prod-crate-lidded.webp",
        alt: "Plastic storage crate with a hinged lid",
        eyebrow: "Containers",
        title: "Storage Containers",
        desc: "Tote boxes, square packs and bottles for shops and warehouses.",
        href: "products.html?category=containers",
        ctaLabel: "Browse Containers"
      },
      {
        src: "assets/images/prod-bucket-pail.webp",
        alt: "Plastic pail with a secure lid",
        eyebrow: "Buckets and drums",
        title: "Buckets & Drums",
        desc: "Pails with secure lids and heavy-duty drums for bulk supply.",
        href: "products.html?category=buckets",
        ctaLabel: "Browse Buckets & Drums"
      },
      {
        src: "assets/images/prod-moulded-parts.webp",
        alt: "Black moulded plastic parts",
        eyebrow: "Pallets and custom parts",
        title: "Custom & Pallets",
        desc: "Warehouse pallets and parts moulded to your drawing or sample.",
        href: "products.html?category=custom",
        ctaLabel: "Browse Custom & Pallets"
      }
    ];

    const mainImg = root.querySelector("[data-orbit-main-img]");
    const leftImg = root.querySelector("[data-orbit-left-img]");
    const rightImg = root.querySelector("[data-orbit-right-img]");
    const eyebrowEl = root.querySelector("[data-orbit-eyebrow]");
    const titleEl = root.querySelector("[data-orbit-title]");
    const descEl = root.querySelector("[data-orbit-desc]");
    const linkEl = root.querySelector("[data-orbit-link]");
    const linkLabelEl = root.querySelector("[data-orbit-link-label]");
    const countEl = root.querySelector("[data-orbit-count]");
    const progressEl = root.querySelector("[data-orbit-progress]");
    const prevBtn = root.querySelector("[data-orbit-prev]");
    const nextBtn = root.querySelector("[data-orbit-next]");
    const sideLeftBtn = root.querySelector("[data-orbit-side-left]");
    const sideRightBtn = root.querySelector("[data-orbit-side-right]");
    const thumbs = Array.from(root.querySelectorAll("[data-orbit-thumb]"));

    const disc = mainImg ? mainImg.parentElement : null;
    const stage = root.querySelector(".bp-ed-orbit");
    const playBtn = root.querySelector("[data-orbit-play]");
    const cards = Array.from(root.querySelectorAll(".home-cat-card"));
    const copyEls = [eyebrowEl, titleEl, descEl, linkEl].filter(Boolean);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

    let current = 0;

    // The old product glides out one side while the new one glides in from the other
    const glide = (oldSrc, direction) => {
      if (!mainImg.animate || reduceMotion.matches) return;
      disc.querySelectorAll(".home-orbit-ghost").forEach((el) => el.remove());

      const ghost = document.createElement("img");
      ghost.src = oldSrc;
      ghost.alt = "";
      ghost.className = "home-orbit-ghost";
      disc.appendChild(ghost);
      ghost.animate(
        [
          { transform: "none", opacity: 1 },
          { transform: `translateX(${-70 * direction}%) scale(0.8)`, opacity: 0 }
        ],
        { duration: 450, easing: EASE, fill: "forwards" }
      ).onfinish = () => ghost.remove();

      mainImg.animate(
        [
          { transform: `translateX(${70 * direction}%) scale(0.8)`, opacity: 0 },
          { transform: "none", opacity: 1 }
        ],
        { duration: 550, easing: EASE }
      );
      [leftImg, rightImg].forEach((img) => {
        if (!img) return;
        img.animate(
          [
            { transform: `translateX(${35 * direction}%)`, opacity: 0 },
            { transform: "none", opacity: 1 }
          ],
          { duration: 550, easing: EASE }
        );
      });
      copyEls.forEach((el, idx) => {
        el.animate(
          [
            { transform: "translateY(12px)", opacity: 0 },
            { transform: "none", opacity: 1 }
          ],
          { duration: 350, delay: 50 * idx, easing: EASE, fill: "backwards" }
        );
      });
    };

    const render = (index, animate, direction) => {
      const oldSrc = slides[current].src;
      current = (index + slides.length) % slides.length;
      const prevIdx = (current - 1 + slides.length) % slides.length;
      const nextIdx = (current + 1) % slides.length;
      const active = slides[current];

      if (mainImg) {
        mainImg.src = active.src;
        mainImg.alt = active.alt;
      }
      if (leftImg) leftImg.src = slides[prevIdx].src;
      if (rightImg) rightImg.src = slides[nextIdx].src;
      if (eyebrowEl) eyebrowEl.textContent = active.eyebrow;
      if (titleEl) titleEl.textContent = active.title;
      if (descEl) descEl.textContent = active.desc;
      if (linkEl) linkEl.setAttribute("href", active.href);
      if (linkLabelEl) linkLabelEl.textContent = active.ctaLabel;
      if (countEl) countEl.textContent = `0${current + 1} / 0${slides.length}`;

      thumbs.forEach((btn, idx) => {
        btn.classList.toggle("is-active", idx === current);
        btn.setAttribute("aria-pressed", String(idx === current));
      });
      cards.forEach((card, idx) => card.classList.toggle("is-current", idx === current));

      if (animate) glide(oldSrc, direction || 1);
      restartTimer();
    };

    /* Autoplay: the progress bar is the timer. When it is full, the next product
       shows. It waits while the visitor points at the section, uses the keyboard
       in it, has scrolled away or has pressed Pause. */
    let playing = !reduceMotion.matches;
    let hovering = false;
    let focused = false;
    let inView = false;

    const updateTimer = () => {
      if (!progressEl) return;
      const run = playing && inView && !hovering && !focused;
      progressEl.style.animationPlayState = run ? "running" : "paused";
    };

    const restartTimer = () => {
      if (!progressEl) return;
      progressEl.classList.remove("is-timing");
      void progressEl.offsetWidth;
      if (playing) progressEl.classList.add("is-timing");
      updateTimer();
    };

    const setPlaying = (value) => {
      playing = value;
      if (playBtn) {
        playBtn.setAttribute("aria-label", playing ? "Pause slideshow" : "Play slideshow");
        playBtn.classList.toggle("is-paused", !playing);
      }
      restartTimer();
    };

    if (progressEl) {
      progressEl.addEventListener("animationend", () => render(current + 1, true, 1));
    }
    if (playBtn) playBtn.addEventListener("click", () => setPlaying(!playing));

    [stage, root.querySelector(".home-cat-strip")].forEach((area) => {
      if (!area) return;
      area.addEventListener("pointerenter", (event) => {
        if (event.pointerType !== "mouse") return;
        hovering = true;
        updateTimer();
      });
      area.addEventListener("pointerleave", () => {
        hovering = false;
        updateTimer();
      });
    });
    root.addEventListener("focusin", (event) => {
      focused = event.target !== playBtn && event.target.matches(":focus-visible");
      updateTimer();
    });
    root.addEventListener("focusout", () => {
      focused = false;
      updateTimer();
    });
    if ("IntersectionObserver" in window && stage) {
      new IntersectionObserver(
        (entries) => {
          inView = entries[entries.length - 1].isIntersecting;
          updateTimer();
        },
        { threshold: 0.35 }
      ).observe(stage);
    } else {
      inView = true;
    }

    if (prevBtn) prevBtn.addEventListener("click", () => render(current - 1, true, -1));
    if (nextBtn) nextBtn.addEventListener("click", () => render(current + 1, true, 1));
    if (sideLeftBtn) sideLeftBtn.addEventListener("click", () => render(current - 1, true, -1));
    if (sideRightBtn) sideRightBtn.addEventListener("click", () => render(current + 1, true, 1));
    thumbs.forEach((btn, idx) => btn.addEventListener("click", () => render(idx, true, idx < current ? -1 : 1)));

    render(0, false);
    setPlaying(playing);
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTabs();
    initCategoryOrbit();
  });
})();
