/* ==========================================================================
   BLISS POLYMERS: PRODUCT DATA
   ==========================================================================
   To add confirmed details, fill in sizes, weight, loadCapacity, moq, leadTime,
   packaging or colours for a product, for example:  moq: "200 pcs"
   A detail left as "" is not shown. The page asks buyers to contact us instead.
   Each product has its own page, named in "page".
   Product cards on index.html and products.html are plain HTML: update them too.
   ========================================================================== */

(function (global) {
  "use strict";

  const WHATSAPP_URL = "https://wa.me/919824066368";

  const PRODUCTS = [
    {
      id: "bp-101",
      page: "ventilated-folding-crate.html",
      sku: "BP-CRT-101",
      name: "Ventilated Folding Crate",
      category: "crates",
      categoryLabel: "Industrial Crates",
      isCutout: true,
      shortDesc: "Foldable ventilated crate for moving and storing goods, with airflow through every side.",
      fullDesc: "A stackable crate with open, ventilated walls. It folds flat when empty, so it takes less space on return trips and in storage.",
      material: "HDPE",
      suitableFor: "Farm produce, cold storage and return transport",
      keyFeature: "Folds flat when empty",
      sizes: "",
      weight: "",
      loadCapacity: "",
      moq: "",
      leadTime: "",
      packaging: "",
      colours: "",
      primaryImage: "assets/images/prod-crate-ventilated.webp",
      primaryAlt: "Ventilated folding perforated HDPE industrial plastic crate",
      gallery: [
        {
          src: "assets/images/prod-crate-ventilated.webp",
          alt: "Ventilated folding perforated HDPE crate — assembled open view",
          caption: "Assembled View · Perforated Walls",
          isCutout: true
        },
        {
          src: "assets/images/prod-crate-folded.webp",
          alt: "Collapsed flat-folded HDPE crate profile for compact return transit",
          caption: "Collapsed Flat Profile",
          isCutout: true
        }
      ]
    },
    {
      id: "bp-102",
      page: "attached-lid-distribution-crate.html",
      sku: "BP-CRT-102",
      name: "Attached-Lid Distribution Crate",
      category: "crates",
      categoryLabel: "Industrial Crates",
      isCutout: true,
      shortDesc: "Storage and delivery crate with a hinged lid that closes over the contents.",
      fullDesc: "A tapered crate with attached lids that fold over to protect goods. Crates stack when closed and nest inside each other when empty.",
      material: "HDPE / PP",
      suitableFor: "Warehouse storage and store deliveries",
      keyFeature: "Hinged lid attached to the crate",
      sizes: "",
      weight: "",
      loadCapacity: "",
      moq: "",
      leadTime: "",
      packaging: "",
      colours: "",
      primaryImage: "assets/images/prod-crate-lidded.webp",
      primaryAlt: "Slate grey attached-lid solid-wall plastic logistics crate",
      gallery: [
        {
          src: "assets/images/prod-crate-lidded.webp",
          alt: "Attached-lid solid-wall tote — closed interlocked view",
          caption: "Closed Interlocked Lid",
          isCutout: true
        },
        {
          src: "assets/images/prod-crate-open.webp",
          alt: "Attached-lid tote — open lid showing ribbed interior hinge",
          caption: "Open Hinged Lid & Rim",
          isCutout: true
        },
        {
          src: "assets/images/prod-crate-tower.webp",
          alt: "Stacked wholesale distribution crate tower on wheeled dolly",
          caption: "Multi-Tier Dispatch Stack",
          isCutout: true
        }
      ]
    },
    {
      id: "bp-201",
      page: "heavy-duty-stack-nest-tote.html",
      sku: "BP-CNT-201",
      name: "Heavy-Duty Stack & Nest Tote",
      category: "containers",
      categoryLabel: "Containers & Bottles",
      isCutout: false,
      shortDesc: "Strong tote box that stacks when full and nests when empty.",
      fullDesc: "A sturdy tote for daily warehouse use. Turn it one way to stack and the other way to nest, which saves space when the boxes are empty.",
      material: "HDPE",
      suitableFor: "Warehouse picking, storage and transport",
      keyFeature: "Stacks when full, nests when empty",
      sizes: "",
      weight: "",
      loadCapacity: "",
      moq: "",
      leadTime: "",
      packaging: "",
      colours: "",
      primaryImage: "assets/images/about-hero.webp",
      primaryAlt: "Stacked plastic storage boxes",
      gallery: [
        {
          src: "assets/images/about-hero.webp",
          alt: "Stacked plastic storage boxes",
          caption: "Stacked storage boxes",
          isCutout: false
        }
      ]
    },
    {
      id: "bp-202",
      page: "square-hdpe-dispenser-pack.html",
      sku: "BP-CNT-202",
      name: "Square HDPE Dispenser & Pack",
      category: "containers",
      categoryLabel: "Containers & Bottles",
      isCutout: true,
      shortDesc: "Square plastic pack with a dispenser or screw closure for liquid products.",
      fullDesc: "A square bottle that sits neatly on shelves and packs closely in cartons, with a clean surface for your label.",
      material: "HDPE",
      suitableFor: "Liquids, cleaning products and refills",
      keyFeature: "Square shape packs closely in cartons",
      sizes: "",
      weight: "",
      loadCapacity: "",
      moq: "",
      leadTime: "",
      packaging: "",
      colours: "",
      primaryImage: "assets/images/prod-container-hdpe.webp",
      primaryAlt: "Matte white square-profile blow-moulded HDPE dispenser container",
      gallery: [
        {
          src: "assets/images/prod-container-hdpe.webp",
          alt: "Matte white square HDPE dispenser bottle container",
          caption: "Matte Square HDPE Body",
          isCutout: true
        }
      ]
    },
    {
      id: "bp-203",
      page: "drinking-water-bottle.html",
      sku: "BP-BTL-203",
      name: "Drinking Water Bottle",
      category: "containers",
      categoryLabel: "Containers & Bottles",
      isCutout: true,
      shortDesc: "Clear drinking water bottle with a screw cap, supplied in bulk.",
      fullDesc: "A clear bottle with a grip-friendly shape and a screw cap. Tell us your bottle size and cap colour when you ask for a quote.",
      material: "PET",
      suitableFor: "Drinking water brands and bottlers",
      keyFeature: "Clear body with screw cap",
      sizes: "",
      weight: "",
      loadCapacity: "",
      moq: "",
      leadTime: "",
      packaging: "",
      colours: "",
      primaryImage: "assets/images/prod-water-bottle.webp",
      primaryAlt: "Clear polymer drinking water bottle with ribbed tamper-evident white screw cap",
      gallery: [
        {
          src: "assets/images/prod-water-bottle.webp",
          alt: "Clear PET polymer drinking water bottle with ribbed white screw cap",
          caption: "Primary View · Tamper-Evident Cap",
          isCutout: true
        },
        {
          src: "assets/images/prod-water-bottle-studio.webp",
          alt: "Studio profile of clear ridged PET drinking water bottle on grey seamless surface",
          caption: "Studio Profile · Ridged Grip Wall",
          isCutout: false
        }
      ]
    },
    {
      id: "bp-301",
      page: "tamper-evident-utility-pail.html",
      sku: "BP-BCK-301",
      name: "Tamper-Evident Utility Pail",
      category: "buckets",
      categoryLabel: "Buckets & Drums",
      isCutout: true,
      shortDesc: "Round pail with a tamper-evident lid and carry handle.",
      fullDesc: "A strong pail for liquid, paste and dry products. The lid shows if it has been opened, and the handle makes it easy to carry.",
      material: "PP",
      suitableFor: "Paints, coatings, adhesives and dry goods",
      keyFeature: "Tamper-evident lid and carry handle",
      sizes: "",
      weight: "",
      loadCapacity: "",
      moq: "",
      leadTime: "",
      packaging: "",
      colours: "",
      primaryImage: "assets/images/prod-bucket-pail.webp",
      primaryAlt: "Unbranded 20L industrial polypropylene tamper-evident utility bucket with dark lid",
      gallery: [
        {
          src: "assets/images/prod-bucket-pail.webp",
          alt: "Industrial polypropylene 20L tamper-evident pail with dark sealed lid",
          caption: "Primary View · Tamper-Evident Seal",
          isCutout: true
        }
      ]
    },
    {
      id: "bp-302",
      page: "bulk-hdpe-drums.html",
      sku: "BP-DRM-302",
      name: "Bulk HDPE Drums",
      category: "buckets",
      categoryLabel: "Buckets & Drums",
      isCutout: false,
      shortDesc: "Heavy-duty drums for storing and moving liquids in bulk.",
      fullDesc: "Large drums for factories and bulk users. Tell us what you plan to store so that we can suggest the right one.",
      material: "HDPE",
      suitableFor: "Bulk liquid storage and transport",
      keyFeature: "Heavy-wall construction",
      sizes: "",
      weight: "",
      loadCapacity: "",
      moq: "",
      leadTime: "",
      packaging: "",
      colours: "",
      primaryImage: "assets/images/prod-drums-bulk.webp",
      primaryAlt: "Large blue plastic drums",
      gallery: [
        {
          src: "assets/images/prod-drums-bulk.webp",
          alt: "Large blue plastic drums",
          caption: "Bulk drums",
          isCutout: false
        }
      ]
    },
    {
      id: "bp-401",
      page: "custom-oem-moulded-parts.html",
      sku: "BP-CST-401",
      name: "Custom OEM Moulded Parts",
      category: "custom",
      categoryLabel: "Custom Moulding",
      isCutout: true,
      shortDesc: "Plastic parts moulded to your drawing or sample.",
      fullDesc: "Send us a drawing, photo or physical sample with the quantity you need. We will review it and reply with a quotation.",
      material: "Chosen for your part",
      suitableFor: "Industrial housings, racks, trays and components",
      keyFeature: "Made to your drawing or sample",
      sizes: "",
      weight: "",
      loadCapacity: "",
      moq: "",
      leadTime: "",
      packaging: "",
      colours: "",
      primaryImage: "assets/images/prod-moulded-parts.webp",
      primaryAlt: "Twin black multi-cavity injection-moulded OEM polymer components on runner",
      gallery: [
        {
          src: "assets/images/prod-moulded-parts.webp",
          alt: "Twin glossy black injection-moulded OEM parts joined by sprue gate",
          caption: "Multi-Cavity OEM Shot",
          isCutout: true
        },
        {
          src: "assets/images/prod-moulded-rack.webp",
          alt: "Precision injection-moulded modular grid rack component",
          caption: "Precision Grid Tooling",
          isCutout: true
        }
      ]
    },
    {
      id: "bp-402",
      page: "flat-deck-warehouse-pallet.html",
      sku: "BP-PLT-402",
      name: "Flat-Deck Warehouse Pallet",
      category: "custom",
      categoryLabel: "Custom Moulding",
      isCutout: true,
      shortDesc: "Flat-deck plastic pallet for warehouse storage and transport.",
      fullDesc: "A washable, splinter-free alternative to wooden pallets, with a flat deck and openings for forklifts.",
      material: "HDPE",
      suitableFor: "Warehouses, storage and transport",
      keyFeature: "Flat deck with forklift entry",
      sizes: "",
      weight: "",
      loadCapacity: "",
      moq: "",
      leadTime: "",
      packaging: "",
      colours: "",
      primaryImage: "assets/images/photo-on-request.svg",
      primaryAlt: "Drawing of a flat-deck pallet. Photo on request.",
      gallery: [
        {
          src: "assets/images/photo-on-request.svg",
          alt: "Drawing of a flat-deck pallet. Photo on request.",
          caption: "Photo on request",
          isCutout: true
        }
      ]
    }
  ];

  global.BLISS_CATALOG = {
    whatsappUrl: WHATSAPP_URL,
    products: PRODUCTS,
    getProductById: function (id) {
      const wanted = String(id || "").trim().toLowerCase();
      return PRODUCTS.find((item) => item.id === wanted) || null;
    },
    getRelatedProducts: function (currentId, limit) {
      const current = this.getProductById(currentId);
      const others = PRODUCTS.filter((p) => p.id !== current.id);
      return others
        .filter((p) => p.category === current.category)
        .concat(others.filter((p) => p.category !== current.category))
        .slice(0, limit || 3);
    }
  };
})(window);
