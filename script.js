/*
  TravelVista - Shared JavaScript (Vanilla)
  Features:
  - Mobile nav toggle
  - Dynamic rendering for destinations & packages (single source of truth)
  - Homepage hero slider (auto + controls)
  - Search (home -> destinations with query param)
  - Filters on destinations (region + max price + search)
  - Scroll reveal animations (IntersectionObserver)
  - Booking form validation + confirmation modal (dummy booking)
  - Prefill booking from query params (destination/package)
*/

(() => {
  "use strict";

  // -----------------------------
  // EmailJS configuration (frontend-only)
  // -----------------------------
  // TODO: Replace the placeholder values below with your real EmailJS keys
  // 1. Create an account at https://www.emailjs.com/
  // 2. Add an email service (SERVICE ID)
  // 3. Create an email template (TEMPLATE ID) with variables:
  //    - from_name
  //    - from_email
  //    - subject
  //    - message
  // 4. Copy your PUBLIC KEY
  //
  // IMPORTANT: Only use the PUBLIC key here. Do NOT paste any secret/private keys in frontend code.
  const EMAILJS_PUBLIC_KEY = "malinilakshmi02@gmail.com";
  const EMAILJS_SERVICE_ID = "service_xxxxxxx";
  const EMAILJS_TEMPLATE_ID = "template_yyyyyyy";

  // -----------------------------
  // Dummy Data (edit freely)
  // -----------------------------
  const DESTINATIONS = [
    {
      id: "goa",
      name: "Goa",
      region: "West",
      price: 8999,
      duration: "3D/2N",
      tagline: "Beaches, nightlife, and coastal vibes.",
      description:
        "A perfect blend of golden beaches, Portuguese heritage, and vibrant markets. Ideal for friends, couples, and quick getaways.",
      image:
        "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1400&q=80",
      highlights: ["Baga & Calangute", "Fort Aguada", "Cruise & water sports"],
    },
    {
      id: "ooty",
      name: "Ooty",
      region: "South",
      price: 7499,
      duration: "3D/2N",
      tagline: "Cool hills and tea gardens.",
      description:
        "A serene hill station known for misty mornings, tea plantations, and scenic viewpoints—great for a relaxed trip.",
      image:
        "https://pankajsinghphotographie.com/places-to-visit-in-ooty/",
      highlights: ["Tea estates", "Ooty Lake", "Nilgiri Mountain Railway"],
    },
    {
      id: "manali",
      name: "Manali",
      region: "North",
      price: 10999,
      duration: "4D/3N",
      tagline: "Snowy peaks and adventure trails.",
      description:
        "A gateway to Himalayan adventures with stunning valleys, cafes, and optional snow activities depending on season.",
      image:
        "https://images.unsplash.com/photo-1600240644455-3edc55c375fe?auto=format&fit=crop&w=1400&q=80",
      highlights: ["Solang Valley", "Rohtang route (seasonal)", "Old Manali cafes"],
    },
    {
      id: "kerala",
      name: "Kerala",
      region: "South",
      price: 12999,
      duration: "5D/4N",
      tagline: "Backwaters, beaches, and Ayurveda.",
      description:
        "Experience tranquil backwaters, lush greenery, and coastal charm. A premium nature + culture escape.",
      image:
        "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1400&q=80",
      highlights: ["Alleppey backwaters", "Munnar", "Kovalam beach"],
    },
    {
      id: "jaipur",
      name: "Jaipur",
      region: "North",
      price: 7999,
      duration: "3D/2N",
      tagline: "Royal palaces and colorful bazaars.",
      description:
        "The Pink City offers heritage forts, iconic architecture, and famous Rajasthani cuisine—perfect for culture lovers.",
      image:
        "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1400&q=80",
      highlights: ["Amber Fort", "Hawa Mahal", "City Palace"],
    },
    {
      id: "darjeeling",
      name: "Darjeeling",
      region: "East",
      price: 9999,
      duration: "4D/3N",
      tagline: "Tea, toy train, and sunrise views.",
      description:
        "A charming hill town with Himalayan viewpoints, tea gardens, and the famous toy train experience.",
      image:
        "https://images.unsplash.com/photo-1543248939-4296e1fea89b?auto=format&fit=crop&w=1400&q=80",
      highlights: ["Tiger Hill", "Tea gardens", "Toy train ride"],
    },
    {
      id: "andaman",
      name: "Andaman",
      region: "Islands",
      price: 18999,
      duration: "5D/4N",
      tagline: "Turquoise waters and island hopping.",
      description:
        "A premium island escape with coral beaches, snorkeling spots, and postcard-perfect sunsets.",
      image:
        "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?auto=format&fit=crop&w=1400&q=80",
      highlights: ["Radhanagar Beach", "Snorkeling", "Cellular Jail (Port Blair)"],
    },
    {
      id: "ladakh",
      name: "Ladakh",
      region: "North",
      price: 22999,
      duration: "6D/5N",
      tagline: "High passes and surreal landscapes.",
      description:
        "A bucket-list destination for dramatic mountains, monasteries, and high-altitude road trips (seasonal).",
      image:
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80",
      highlights: ["Pangong Lake", "Nubra Valley", "Monasteries"],
    },
  ];

  const PACKAGES = [
    {
      id: "student-saver",
      name: "Student Saver",
      duration: "3 Days / 2 Nights",
      price: 6999,
      level: "Budget",
      includes: ["Hotel stay", "Local sightseeing", "Breakfast", "24/7 support"],
      recommended: "Best for college groups",
    },
    {
      id: "family-delight",
      name: "Family Delight",
      duration: "5 Days / 4 Nights",
      price: 14999,
      level: "Comfort",
      includes: ["Resort stay", "Airport/rail pickup", "Guided tours", "Breakfast + dinner"],
      recommended: "Best for families",
    },
    {
      id: "luxury-escape",
      name: "Luxury Escape",
      duration: "6 Days / 5 Nights",
      price: 24999,
      level: "Premium",
      includes: ["Premium hotel", "Private cab", "Curated experiences", "All meals"],
      recommended: "Best for couples",
    },
  ];

  const HERO_SLIDES = [
    {
      title: "Discover unforgettable experiences",
      image:
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80",
      alt: "Mountain landscape with a traveler standing at viewpoint",
    },
    {
      title: "Find destinations that match your vibe",
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
      alt: "Aerial view of beach shoreline and waves",
    },
    {
      title: "Book with confidence (dummy booking)",
      image:
        "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1600&q=80",
      alt: "Travel planning desk with map and camera",
    },
  ];

  // -----------------------------
  // Utilities
  // -----------------------------
  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const formatINR = (amount) => {
    try {
      return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(
        amount
      );
    } catch {
      return `₹${amount}`;
    }
  };

  const clampText = (text, max = 105) => (text.length > max ? `${text.slice(0, max).trim()}…` : text);

  const getParams = () => new URLSearchParams(window.location.search);

  const normalize = (s) => (s ?? "").toString().trim().toLowerCase();

  // -----------------------------
  // Navbar: mobile toggle
  // -----------------------------
  function initNav() {
    const toggle = qs("[data-nav-toggle]");
    const links = qs("[data-nav-links]");
    if (!toggle || !links) return;

    const close = () => {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", () => {
      const isOpen = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Close menu when a link is clicked (mobile)
    qsa("a", links).forEach((a) => a.addEventListener("click", close));

    // Close menu on Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });

    // Active link based on current page
    const path = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    qsa(".nav__link").forEach((a) => a.classList.remove("is-active"));
    qsa(".nav__link").forEach((a) => {
      const href = (a.getAttribute("href") || "").toLowerCase();
      if (href === path) a.classList.add("is-active");
    });
  }

  // -----------------------------
  // Footer year
  // -----------------------------
  function initYear() {
    qsa("[data-year]").forEach((el) => (el.textContent = String(new Date().getFullYear())));
  }

  // -----------------------------
  // Scroll reveal animations
  // -----------------------------
  function initReveal() {
    const els = qsa(".reveal");
    if (!els.length) return;

    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    els.forEach((el) => io.observe(el));
  }

  // -----------------------------
  // Homepage: slider
  // -----------------------------
  function initHeroSlider() {
    const slider = qs("[data-slider]");
    const slidesWrap = qs("[data-slides]");
    const dotsWrap = qs("[data-dots]");
    const btnPrev = qs("[data-prev]");
    const btnNext = qs("[data-next]");
    if (!slider || !slidesWrap || !dotsWrap || !btnPrev || !btnNext) return;

    slidesWrap.innerHTML = HERO_SLIDES.map(
      (s, idx) => `
        <div class="hero__slide ${idx === 0 ? "is-active" : ""}" data-slide="${idx}">
          <img src="${s.image}" alt="${s.alt}" loading="${idx === 0 ? "eager" : "lazy"}" />
        </div>
      `
    ).join("");

    dotsWrap.innerHTML = HERO_SLIDES.map(
      (_, idx) => `<button class="dot ${idx === 0 ? "is-active" : ""}" type="button" aria-label="Go to slide ${
        idx + 1
      }" data-dot="${idx}"></button>`
    ).join("");

    const slides = qsa("[data-slide]", slidesWrap);
    const dots = qsa("[data-dot]", dotsWrap);
    let active = 0;
    let timer = null;

    const go = (next) => {
      const n = (next + slides.length) % slides.length;
      slides[active]?.classList.remove("is-active");
      dots[active]?.classList.remove("is-active");
      slides[n]?.classList.add("is-active");
      dots[n]?.classList.add("is-active");
      active = n;
    };

    const start = () => {
      stop();
      timer = window.setInterval(() => go(active + 1), 5000);
    };
    const stop = () => {
      if (timer) window.clearInterval(timer);
      timer = null;
    };

    btnPrev.addEventListener("click", () => {
      go(active - 1);
      start();
    });
    btnNext.addEventListener("click", () => {
      go(active + 1);
      start();
    });
    dots.forEach((d) =>
      d.addEventListener("click", () => {
        const idx = Number(d.getAttribute("data-dot"));
        go(Number.isFinite(idx) ? idx : 0);
        start();
      })
    );

    // Pause on hover (desktop) and when tab not visible
    slider.addEventListener("mouseenter", stop);
    slider.addEventListener("mouseleave", start);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));

    start();
  }

  // -----------------------------
  // Cards rendering
  // -----------------------------
  function destinationCard(dest, { compact = false } = {}) {
    const price = formatINR(dest.price);
    const desc = compact ? clampText(dest.tagline, 80) : clampText(dest.description, 120);
    return `
      <article class="card reveal" data-destination-card data-id="${dest.id}">
        <div class="card__media">
          <img src="${dest.image}" alt="${dest.name} destination photo" loading="lazy" />
        </div>
        <div class="card__body">
          <div class="card__meta" style="margin-bottom: 10px;">
            <span class="badge"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> ${dest.region}</span>
            <span class="badge"><i class="fa-regular fa-clock" aria-hidden="true"></i> ${dest.duration}</span>
          </div>
          <h3 class="card__title">${dest.name}</h3>
          <p class="card__text">${desc}</p>
          <div class="card__meta">
            <span>Estimated</span>
            <span class="price">${price}</span>
          </div>
          <div class="card__actions">
            <button class="btn btn--ghost" type="button" data-view-details="${dest.id}">
              <i class="fa-regular fa-eye" aria-hidden="true"></i>
              View Details
            </button>
            <a class="btn btn--primary" href="booking.html?destination=${encodeURIComponent(dest.name)}">
              <i class="fa-solid fa-calendar-check" aria-hidden="true"></i>
              Book
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function packageCard(pkg) {
    return `
      <article class="card reveal" data-package-card data-id="${pkg.id}">
        <div class="card__body">
          <div class="card__meta" style="margin-bottom: 10px;">
            <span class="badge"><i class="fa-solid fa-layer-group" aria-hidden="true"></i> ${pkg.level}</span>
            <span class="badge"><i class="fa-regular fa-clock" aria-hidden="true"></i> ${pkg.duration}</span>
          </div>
          <h3 class="card__title">${pkg.name}</h3>
          <p class="card__text">${pkg.recommended}</p>
          <div class="card__meta">
            <span>Total</span>
            <span class="price">${formatINR(pkg.price)}</span>
          </div>
          <div style="margin-top: 12px; color: rgba(255,255,255,0.75);">
            <b style="color: rgba(255,255,255,0.92)">Includes:</b>
            <ul style="margin: 10px 0 0; padding-left: 18px;">
              ${pkg.includes.map((x) => `<li>${x}</li>`).join("")}
            </ul>
          </div>
          <div class="card__actions">
            <a class="btn btn--primary" href="booking.html?package=${encodeURIComponent(pkg.name)}">
              <i class="fa-solid fa-suitcase-rolling" aria-hidden="true"></i>
              Book Package
            </a>
          </div>
        </div>
      </article>
    `;
  }

  // -----------------------------
  // Home: featured grid + search redirect
  // -----------------------------
  function initHome() {
    const featured = qs("[data-featured-grid]");
    if (featured) {
      const picks = ["goa", "manali", "kerala", "jaipur", "ooty", "darjeeling"]
        .map((id) => DESTINATIONS.find((d) => d.id === id))
        .filter(Boolean);

      featured.innerHTML = picks.map((d) => destinationCard(d, { compact: true })).join("");
    }

    const homeSearch = qs("[data-home-search]");
    if (homeSearch) {
      homeSearch.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = qs("[data-search-input]", homeSearch);
        const q = normalize(input?.value);
        const url = new URL("destinations.html", window.location.href);
        if (q) url.searchParams.set("q", q);
        window.location.href = url.toString();
      });
    }
  }

  // -----------------------------
  // Destinations: render + filters + details modal
  // -----------------------------
  function initDestinations() {
    const grid = qs("[data-destinations-grid]");
    if (!grid) return;

    const input = qs("[data-dest-search]");
    const regionSel = qs("[data-region]");
    const maxPriceSel = qs("[data-max-price]");
    const clearBtn = qs("[data-clear-filters]");
    const countEl = qs("[data-results-count]");

    const params = getParams();
    const initialQ = normalize(params.get("q"));
    if (input && initialQ) input.value = initialQ;

    const apply = () => {
      const q = normalize(input?.value);
      const region = normalize(regionSel?.value);
      const maxPrice = Number(maxPriceSel?.value || 0);

      let list = [...DESTINATIONS];
      if (q) {
        list = list.filter((d) => normalize(d.name).includes(q) || normalize(d.region).includes(q));
      }
      if (region && region !== "all") {
        list = list.filter((d) => normalize(d.region) === region);
      }
      if (maxPrice > 0) {
        list = list.filter((d) => d.price <= maxPrice);
      }

      grid.innerHTML =
        list.length > 0
          ? list.map((d) => destinationCard(d)).join("")
          : `
              <div class="note reveal" style="grid-column: 1 / -1;">
                <b style="color: rgba(255,255,255,0.92)">No matches found.</b>
                <div style="margin-top: 6px;">Try clearing filters or searching another destination.</div>
              </div>
            `;

      if (countEl) countEl.textContent = `${list.length} result${list.length === 1 ? "" : "s"}`;

      // Re-init reveal for newly added cards
      initReveal();
    };

    // Populate region options dynamically (so you can add more data easily)
    if (regionSel && regionSel.options.length <= 1) {
      const regions = Array.from(new Set(DESTINATIONS.map((d) => d.region))).sort();
      regions.forEach((r) => {
        const opt = document.createElement("option");
        opt.value = r;
        opt.textContent = r;
        regionSel.appendChild(opt);
      });
    }

    const onChange = () => apply();
    input?.addEventListener("input", onChange);
    regionSel?.addEventListener("change", onChange);
    maxPriceSel?.addEventListener("change", onChange);
    clearBtn?.addEventListener("click", () => {
      if (input) input.value = "";
      if (regionSel) regionSel.value = "all";
      if (maxPriceSel) maxPriceSel.value = "0";
      apply();
    });

    // Details modal (optional)
    const modal = qs("[data-details-modal]");
    const modalTitle = qs("[data-details-title]");
    const modalBody = qs("[data-details-body]");
    const modalCloseBtns = qsa("[data-details-close]");
    const modalBackdrop = qs("[data-details-backdrop]");

    const openModal = (dest) => {
      if (!modal || !modalTitle || !modalBody) return;
      modalTitle.textContent = dest.name;
      modalBody.innerHTML = `
        <p style="margin: 0 0 10px;">${dest.description}</p>
        <div class="modal__row">
          <div class="kv"><span><i class="fa-solid fa-map-pin" aria-hidden="true"></i> Region</span><b>${dest.region}</b></div>
          <div class="kv"><span><i class="fa-regular fa-clock" aria-hidden="true"></i> Typical</span><b>${dest.duration}</b></div>
          <div class="kv"><span><i class="fa-solid fa-tag" aria-hidden="true"></i> Estimate</span><b>${formatINR(dest.price)}</b></div>
        </div>
        <div style="margin-top: 12px;">
          <b style="color: rgba(255,255,255,0.92)">Highlights:</b>
          <ul style="margin: 8px 0 0; padding-left: 18px;">
            ${dest.highlights.map((h) => `<li>${h}</li>`).join("")}
          </ul>
        </div>
        <div style="margin-top: 14px; display: flex; gap: 10px; flex-wrap: wrap;">
          <a class="btn btn--primary" href="booking.html?destination=${encodeURIComponent(dest.name)}">Book this destination</a>
          <a class="btn btn--ghost" href="packages.html">View packages</a>
        </div>
      `;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    };

    const closeModal = () => {
      if (!modal) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    };

    // Delegate click for "View Details"
    document.addEventListener("click", (e) => {
      const btn = e.target.closest?.("[data-view-details]");
      if (!btn) return;
      const id = btn.getAttribute("data-view-details");
      const dest = DESTINATIONS.find((d) => d.id === id);
      if (dest) openModal(dest);
    });

    modalCloseBtns.forEach((btn) => btn.addEventListener("click", closeModal));
    modalBackdrop?.addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    apply();
  }

  // -----------------------------
  // Packages page: render
  // -----------------------------
  function initPackages() {
    const grid = qs("[data-packages-grid]");
    if (!grid) return;
    grid.innerHTML = PACKAGES.map((p) => packageCard(p)).join("");
  }

  // -----------------------------
  // Booking: prefill + validation + confirmation modal + local history
  // -----------------------------
  function initBooking() {
    const form = qs("[data-booking-form]");
    if (!form) return;

    const nameEl = qs("#name");
    const emailEl = qs("#email");
    const phoneEl = qs("#phone");
    const destEl = qs("#destination");
    const dateEl = qs("#date");
    const travelersEl = qs("#travelers");
    const pkgEl = qs("#package");

    // Populate destination select
    if (destEl && destEl.options.length <= 1) {
      DESTINATIONS.slice()
        .sort((a, b) => a.name.localeCompare(b.name))
        .forEach((d) => {
          const opt = document.createElement("option");
          opt.value = d.name;
          opt.textContent = `${d.name} (${d.region}) — ${formatINR(d.price)}`;
          destEl.appendChild(opt);
        });
    }

    // Populate package select
    if (pkgEl && pkgEl.options.length <= 1) {
      PACKAGES.forEach((p) => {
        const opt = document.createElement("option");
        opt.value = p.name;
        opt.textContent = `${p.name} — ${formatINR(p.price)}`;
        pkgEl.appendChild(opt);
      });
    }

    // Minimum date: today (local)
    if (dateEl) {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, "0");
      const dd = String(today.getDate()).padStart(2, "0");
      dateEl.min = `${yyyy}-${mm}-${dd}`;
    }

    // Prefill from query params
    const params = getParams();
    const destParam = params.get("destination");
    const pkgParam = params.get("package");
    if (destEl && destParam) destEl.value = destParam;
    if (pkgEl && pkgParam) pkgEl.value = pkgParam;

    // Field validation helpers
    const setInvalid = (field, message) => {
      const wrap = field?.closest(".field");
      if (!wrap) return;
      wrap.classList.add("is-invalid");
      const err = qs(".error", wrap);
      if (err) err.textContent = message;
    };
    const clearInvalid = (field) => field?.closest(".field")?.classList.remove("is-invalid");

    const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(s).trim());
    const isPhone = (s) => /^[6-9]\d{9}$/.test(String(s).trim()); // simple Indian mobile format

    const validate = () => {
      let ok = true;
      [nameEl, emailEl, phoneEl, destEl, dateEl, travelersEl].forEach(clearInvalid);

      const name = String(nameEl?.value || "").trim();
      const email = String(emailEl?.value || "").trim();
      const phone = String(phoneEl?.value || "").trim();
      const dest = String(destEl?.value || "").trim();
      const date = String(dateEl?.value || "").trim();
      const travelers = Number(travelersEl?.value || 0);

      if (name.length < 2) {
        ok = false;
        setInvalid(nameEl, "Please enter your full name.");
      }
      if (!isEmail(email)) {
        ok = false;
        setInvalid(emailEl, "Please enter a valid email address.");
      }
      if (!isPhone(phone)) {
        ok = false;
        setInvalid(phoneEl, "Enter a valid 10-digit mobile number (India).");
      }
      if (!dest) {
        ok = false;
        setInvalid(destEl, "Please select a destination.");
      }
      if (!date) {
        ok = false;
        setInvalid(dateEl, "Please choose a travel date.");
      }
      if (!Number.isFinite(travelers) || travelers < 1 || travelers > 20) {
        ok = false;
        setInvalid(travelersEl, "Number of travelers must be between 1 and 20.");
      }
      return ok;
    };

    // Confirmation modal
    const modal = qs("[data-booking-modal]");
    const mBackdrop = qs("[data-booking-backdrop]");
    const mCloseBtns = qsa("[data-booking-close]");
    const mOk = qs("[data-booking-ok]");
    const mBody = qs("[data-booking-summary]");

    const openModal = (summary) => {
      if (!modal || !mBody) return;
      mBody.innerHTML = summary;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    };
    const closeModal = () => {
      modal?.classList.remove("is-open");
      modal?.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    };
    mBackdrop?.addEventListener("click", closeModal);
    mCloseBtns.forEach((btn) => btn.addEventListener("click", closeModal));
    mOk?.addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    // Local booking history (dummy)
    const STORAGE_KEY = "travelvista_bookings";
    const saveBooking = (b) => {
      try {
        const arr = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        arr.unshift(b);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(arr.slice(0, 5))); // keep latest 5
      } catch {
        // ignore storage errors (private mode, etc.)
      }
    };

    const renderRecent = () => {
      const box = qs("[data-recent-bookings]");
      if (!box) return;
      try {
        const arr = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        if (!Array.isArray(arr) || arr.length === 0) {
          box.innerHTML = `<div class="note">No recent dummy bookings found on this device.</div>`;
          return;
        }
        box.innerHTML = `
          <div class="note">
            <b style="color: rgba(255,255,255,0.92)">Recent dummy bookings</b>
            <div style="margin-top: 10px; display: grid; gap: 10px;">
              ${arr
                .map(
                  (b) => `
                    <div class="kv">
                      <span>${b.name} • ${b.destination}</span>
                      <b>${b.date} • ${b.travelers} pax</b>
                    </div>
                  `
                )
                .join("")}
            </div>
            <div style="margin-top: 12px; display: flex; gap: 10px; flex-wrap: wrap;">
              <button class="btn btn--danger" type="button" data-clear-history>
                <i class="fa-solid fa-trash" aria-hidden="true"></i>
                Clear History
              </button>
            </div>
          </div>
        `;
      } catch {
        box.innerHTML = `<div class="note">Recent bookings unavailable.</div>`;
      }
    };

    document.addEventListener("click", (e) => {
      const btn = e.target.closest?.("[data-clear-history]");
      if (!btn) return;
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore
      }
      renderRecent();
    });

    // Live clear invalid on input
    qsa("input, select, textarea", form).forEach((el) => el.addEventListener("input", () => clearInvalid(el)));

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validate()) return;

      // Build booking summary
      const booking = {
        id: `TV-${Math.random().toString(16).slice(2, 6).toUpperCase()}-${Date.now().toString().slice(-4)}`,
        name: String(nameEl?.value || "").trim(),
        email: String(emailEl?.value || "").trim(),
        phone: String(phoneEl?.value || "").trim(),
        destination: String(destEl?.value || "").trim(),
        package: String(pkgEl?.value || "").trim(),
        date: String(dateEl?.value || "").trim(),
        travelers: Number(travelersEl?.value || 1),
      };

      saveBooking(booking);
      renderRecent();

      const destObj = DESTINATIONS.find((d) => d.name === booking.destination);
      const estimate = destObj ? formatINR(destObj.price * booking.travelers) : "—";

      const summary = `
        <p style="margin: 0;">
          Your booking request has been created successfully (dummy confirmation).
        </p>
        <div class="modal__row">
          <div class="kv"><span>Booking ID</span><b>${booking.id}</b></div>
          <div class="kv"><span>Name</span><b>${booking.name}</b></div>
          <div class="kv"><span>Destination</span><b>${booking.destination}</b></div>
          <div class="kv"><span>Travel Date</span><b>${booking.date}</b></div>
          <div class="kv"><span>Travelers</span><b>${booking.travelers}</b></div>
          <div class="kv"><span>Estimated Total</span><b>${estimate}</b></div>
        </div>
        <p style="margin: 12px 0 0; color: rgba(255,255,255,0.7);">
          Note: This project is frontend-only; no real payment or backend storage is used.
        </p>
      `;

      openModal(summary);

      // Optional reset (keep destination/package selection for convenience)
      form.reset();
      if (destParam && destEl) destEl.value = destParam;
      if (pkgParam && pkgEl) pkgEl.value = pkgParam;
    });

    renderRecent();
  }

  // -----------------------------
  // Contact: basic validation (optional)
  // -----------------------------
  function initContact() {
    const form = qs("[data-contact-form]");
    if (!form) return;
    const nameEl = qs("#cname");
    const emailEl = qs("#cemail");
    const subjectEl = qs("#csubject");
    const msgEl = qs("#cmessage");
    const statusEl = qs("[data-contact-status]");

    const setInvalid = (field, message) => {
      const wrap = field?.closest(".field");
      if (!wrap) return;
      wrap.classList.add("is-invalid");
      const err = qs(".error", wrap);
      if (err) err.textContent = message;
    };
    const clearInvalid = (field) => field?.closest(".field")?.classList.remove("is-invalid");
    const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(s).trim());

    const showStatus = (type, message) => {
      if (!statusEl) return;
      statusEl.style.display = "block";
      statusEl.textContent = message;
    };

    qsa("input, textarea", form).forEach((el) =>
      el.addEventListener("input", () => {
        clearInvalid(el);
        if (statusEl) statusEl.style.display = "none";
      })
    );

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      [nameEl, emailEl, subjectEl, msgEl].forEach(clearInvalid);
      let ok = true;
      if (String(nameEl?.value || "").trim().length < 2) {
        ok = false;
        setInvalid(nameEl, "Please enter your name.");
      }
      if (!isEmail(String(emailEl?.value || "").trim())) {
        ok = false;
        setInvalid(emailEl, "Please enter a valid email.");
      }
      if (String(subjectEl?.value || "").trim().length < 3) {
        ok = false;
        setInvalid(subjectEl, "Please enter a short subject.");
      }
      if (String(msgEl?.value || "").trim().length < 10) {
        ok = false;
        setInvalid(msgEl, "Message should be at least 10 characters.");
      }
      if (!ok) return;

      // If EmailJS is not configured yet, show a friendly message and stop.
      if (
        !window.emailjs ||
        !EMAILJS_PUBLIC_KEY ||
        EMAILJS_PUBLIC_KEY === "YOUR_PUBLIC_KEY_HERE" ||
        EMAILJS_SERVICE_ID === "YOUR_SERVICE_ID_HERE" ||
        EMAILJS_TEMPLATE_ID === "YOUR_TEMPLATE_ID_HERE"
      ) {
        showStatus(
          "error",
          "Email sending is not configured yet. Please add your EmailJS public key, service ID, and template ID in script.js."
        );
        return;
      }

      // Initialize EmailJS with the public key (safe for frontend)
      try {
        emailjs.init(EMAILJS_PUBLIC_KEY);
      } catch {
        // ignore if already initialized
      }

      const submitBtn = form.querySelector("button[type='submit']");
      const originalText = submitBtn?.innerHTML;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Sending...';
      }

      const templateParams = {
        from_name: String(nameEl?.value || "").trim(),
        from_email: String(emailEl?.value || "").trim(),
        subject: String(subjectEl?.value || "").trim(),
        message: String(msgEl?.value || "").trim(),
      };

      emailjs
        .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
        .then(() => {
          showStatus("success", "Message sent successfully! Please check your email inbox.");
          form.reset();
        })
        .catch(() => {
          showStatus(
            "error",
            "Something went wrong while sending your message. Please try again or email us directly."
          );
        })
        .finally(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
          }
        });
    });
  }

  // -----------------------------
  // Boot
  // -----------------------------
  document.addEventListener("DOMContentLoaded", () => {
    initNav();
    initYear();
    initHome();
    initHeroSlider();
    initPackages();
    initDestinations();
    initBooking();
    initContact();
    initReveal();
  });
})();

