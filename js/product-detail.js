/* ==========================================================================
   PRODUCT DETAIL PAGE — PAGE-SPECIFIC SCRIPT (product-detail.js)
   ==========================================================================
   Fills one product page from products-data.js: cutout/photo gallery,
   details table, related products, WhatsApp link,
   and passes the selected product cleanly into quote.html?product=... .
   Requires js/products-data.js to be loaded first.
   ========================================================================== */

(function () {
  "use strict";

  const toSlug = (text) =>
    String(text || "")
      .toLowerCase()
      .replace(/&/g, " ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  const buildQuoteUrl = (product) => {
    const params = new URLSearchParams();
    params.set("product", toSlug(product.name) || product.id);
    params.set("code", product.sku);
    return `quote.html?${params.toString()}`;
  };

  document.addEventListener("DOMContentLoaded", () => {
    const catalog = window.BLISS_CATALOG;
    if (!catalog) return;

    // Each product page names its product: <body data-product="bp-101">
    const product = catalog.getProductById(document.body.dataset.product);
    if (!product) return;

    const bcCategory = document.querySelector("[data-pd-bc-category]");
    const bcProduct = document.querySelector("[data-pd-bc-product]");
    if (bcCategory) {
      bcCategory.textContent = product.categoryLabel;
      bcCategory.setAttribute(
        "href",
        `products.html?category=${encodeURIComponent(product.category)}`
      );
    }
    if (bcProduct) {
      bcProduct.textContent = product.name;
    }

    const setText = (selector, value) => {
      const el = document.querySelector(selector);
      if (el) el.textContent = value;
    };

    setText("[data-pd-category-tag]", product.categoryLabel);
    setText("[data-pd-sku]", product.sku);
    setText("[data-pd-title]", product.name);
    setText("[data-pd-short-desc]", product.shortDesc);
    setText("[data-pd-full-desc]", product.fullDesc);
    setText("[data-pd-material]", product.material);
    setText("[data-pd-feature]", product.keyFeature);

    // Gallery Rendering
    const mainFrame = document.querySelector("[data-pd-main-frame]");
    const mainImg = document.querySelector("[data-pd-main-img]");
    const captionEl = document.querySelector("[data-pd-caption]");
    const counterEl = document.querySelector("[data-pd-gallery-count]");
    const thumbsContainer = document.querySelector("[data-pd-thumbs]");

    const setActiveMedia = (index, animate) => {
      const item = product.gallery[index] || product.gallery[0];
      if (!item) return;

      if (mainFrame) {
        mainFrame.classList.toggle("is-photo", item.isCutout === false);
      }

      if (mainImg) {
        mainImg.src = item.src;
        mainImg.alt = item.alt;
        if (animate) {
          mainImg.classList.remove("is-swapping");
          void mainImg.offsetWidth;
          mainImg.classList.add("is-swapping");
        }
      }
      if (captionEl) captionEl.textContent = item.caption;
      if (counterEl) {
        counterEl.textContent = `${String(index + 1).padStart(2, "0")} / ${String(
          product.gallery.length
        ).padStart(2, "0")}`;
      }

      if (thumbsContainer) {
        const btns = thumbsContainer.querySelectorAll(".pd-thumb");
        btns.forEach((btn, idx) => {
          btn.setAttribute("aria-pressed", String(idx === index));
        });
      }
    };

    if (thumbsContainer) {
      thumbsContainer.innerHTML = "";
      product.gallery.forEach((item, index) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pd-thumb" + (item.isCutout === false ? " is-photo-thumb" : "");
        btn.setAttribute("aria-label", `View gallery image ${index + 1}: ${item.caption}`);
        btn.setAttribute("aria-pressed", String(index === 0));

        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.alt;
        img.loading = "lazy";
        btn.appendChild(img);

        btn.addEventListener("click", () => setActiveMedia(index, true));
        thumbsContainer.appendChild(btn);
      });
    }
    setActiveMedia(0, false);

    // Sync Bulk Quote Links + WhatsApp Links
    const quoteLinks = Array.from(document.querySelectorAll("[data-pd-quote-link]"));
    const waLinks = Array.from(document.querySelectorAll("[data-pd-wa-link]"));

    const updateActionLinks = () => {
      const quoteHref = buildQuoteUrl(product);
      quoteLinks.forEach((link) => link.setAttribute("href", quoteHref));

      const baseWa = catalog.whatsappUrl || "https://wa.me/919824066368";
      const waMsg = `Hello Bliss Polymers, I would like to request a bulk quotation for ${product.name} [${product.sku}].`;
      const waHref = `${baseWa}?text=${encodeURIComponent(waMsg)}`;
      waLinks.forEach((link) => link.setAttribute("href", waHref));
    };

    // Spec Table Renderer
    const specBody = document.querySelector("[data-pd-spec-body]");
    const renderSpecTable = () => {
      if (!specBody) return;
      specBody.innerHTML = "";

      // A detail left empty in products-data.js is left out here
      const rows = [
        { label: "Product Code", value: product.sku },
        { label: "Product Range", value: product.categoryLabel },
        { label: "Material", value: product.material },
        { label: "Suitable For", value: product.suitableFor },
        { label: "Key Feature", value: product.keyFeature },
        { label: "Sizes", value: product.sizes },
        { label: "Weight", value: product.weight },
        { label: "Load Capacity", value: product.loadCapacity },
        { label: "Colours", value: product.colours },
        { label: "Minimum Order", value: product.moq },
        { label: "Dispatch Time", value: product.leadTime },
        { label: "Packing", value: product.packaging }
      ].filter((row) => row.value);

      if (!product.sizes || !product.moq) {
        rows.push({ label: "Other Details", value: "Contact us for sizes, weight and minimum order" });
      }

      rows.forEach((row) => {
        const tr = document.createElement("tr");
        const th = document.createElement("th");
        th.setAttribute("scope", "row");
        th.textContent = row.label;

        const td = document.createElement("td");
        td.textContent = row.value;

        tr.appendChild(th);
        tr.appendChild(td);
        specBody.appendChild(tr);
      });
    };

    updateActionLinks();
    renderSpecTable();

    // Related Products
    const relatedContainer = document.querySelector("[data-pd-related]");
    if (relatedContainer) {
      relatedContainer.innerHTML = "";
      const related = catalog.getRelatedProducts(product.id, 3);

      related.forEach((item) => {
        const article = document.createElement("article");
        article.className = "pd-related-card";

        const topWrap = document.createElement("div");
        topWrap.className = "bp-stack";

        const topMeta = document.createElement("div");
        topMeta.className = "bp-between";
        const catTag = document.createElement("span");
        catTag.className = "bp-tag";
        catTag.textContent = item.categoryLabel;
        const skuTag = document.createElement("span");
        skuTag.className = "bp-index";
        skuTag.textContent = item.sku;
        topMeta.appendChild(catTag);
        topMeta.appendChild(skuTag);

        const media = document.createElement("div");
        media.className =
          "pd-related-media" + (item.isCutout === false ? " is-photo" : "");
        const img = document.createElement("img");
        img.src = item.primaryImage;
        img.alt = item.primaryAlt;
        img.loading = "lazy";
        media.appendChild(img);

        const title = document.createElement("h3");
        title.className = "bp-h4";
        title.textContent = item.name;

        const desc = document.createElement("p");
        desc.className = "bp-body";
        desc.textContent = item.shortDesc;

        topWrap.appendChild(topMeta);
        topWrap.appendChild(media);
        topWrap.appendChild(title);
        topWrap.appendChild(desc);

        const bottomWrap = document.createElement("div");
        bottomWrap.className = "bp-stack";

        const materialNote = document.createElement("p");
        materialNote.className = "bp-micro";
        materialNote.textContent = `Material: ${item.material}`;

        const actions = document.createElement("div");
        actions.className = "pd-related-actions";

        const viewBtn = document.createElement("a");
        viewBtn.className = "bp-btn bp-btn-secondary bp-btn-sm";
        viewBtn.href = item.page;
        viewBtn.textContent = "View Details";

        const quoteBtn = document.createElement("a");
        quoteBtn.className = "bp-btn bp-btn-primary bp-btn-sm";
        quoteBtn.href = buildQuoteUrl(item);
        quoteBtn.textContent = "Bulk Quote";

        actions.appendChild(viewBtn);
        actions.appendChild(quoteBtn);

        bottomWrap.appendChild(materialNote);
        bottomWrap.appendChild(actions);

        article.appendChild(topWrap);
        article.appendChild(bottomWrap);

        relatedContainer.appendChild(article);
      });
    }
  });
})();
