/**
 * ============================================================================
 *  MISTY HILLS RESORT — Dynamic Config Renderer & UI Logic
 *  Pure vanilla JS. Zero dependencies, zero localStorage, zero cookies.
 * ============================================================================
 */
(function () {
  "use strict";

  const CFG = window.SITE_CONFIG;
  if (!CFG) {
    console.error("SITE_CONFIG missing. Ensure site-config.js loads before js/app.js.");
    return;
  }

  /* ------------------------------------------------------------------------
   * State (in-memory only — never persisted to localStorage or cookies)
   * ------------------------------------------------------------------------ */
  let currentLang = CFG.defaultLanguage && CFG.languages[CFG.defaultLanguage] ? CFG.defaultLanguage : "en";
  let selectedRoomId = "";
  let lightboxIndex = 0;
  let lastFocusedElement = null;
  let revealObserver = null;

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
   * Inline SVG Icons (zero external icon library downloads)
   * ------------------------------------------------------------------------ */
  const ICONS = {
    whatsapp:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.49 15.02L2.2 21.8l4.94-1.3A9.9 9.9 0 1 0 12.04 2Zm0 18.08a8.18 8.18 0 0 1-4.17-1.14l-.3-.18-2.93.77.78-2.86-.2-.3a8.2 8.2 0 1 1 6.82 3.71Zm4.5-6.13c-.25-.12-1.46-.72-1.69-.8s-.39-.12-.55.12-.63.8-.78.96-.29.18-.53.06a6.72 6.72 0 0 1-1.98-1.22 7.45 7.45 0 0 1-1.37-1.71c-.14-.24-.01-.37.11-.49.11-.11.24-.29.37-.43.12-.14.16-.24.25-.4.08-.17.04-.31-.02-.43s-.55-1.33-.76-1.82c-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.05s.88 2.37 1 2.54c.13.16 1.73 2.64 4.2 3.7.59.26 1.04.41 1.4.52.59.19 1.12.16 1.54.1.47-.07 1.46-.6 1.66-1.17.21-.58.21-1.07.15-1.17-.06-.11-.22-.17-.47-.29Z"/></svg>',
    phone:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.77.62 2.6a2 2 0 0 1-.45 2.11L8 9.7a16 16 0 0 0 6.3 6.3l1.27-1.27a2 2 0 0 1 2.11-.45c.83.29 1.7.5 2.6.62A2 2 0 0 1 22 16.92Z"/></svg>',
    mail:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    check:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    star:
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.6 14.9 8.5l6.5.94-4.7 4.58 1.11 6.47L12 17.44l-5.81 3.05 1.11-6.47-4.7-4.58 6.5-.94L12 2.6Z"/></svg>',
    compass:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    arrowRight:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    leaf:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    // Amenities
    pool:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 16c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0 3-1 4.5 0"/><path d="M2 20c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0 3-1 4.5 0"/><path d="M8 12V6a2 2 0 1 1 4 0"/><path d="M16 12V6a2 2 0 1 1 4 0"/><line x1="8" y1="9" x2="16" y2="9"/></svg>',
    restaurant:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>',
    campfire:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c2.5 3.2 4 5.8 4 8.5a4 4 0 1 1-8 0c0-1.6.7-3 1.7-4.2"/><path d="M4 20l16-4"/><path d="M4 16l16 4"/></svg>',
    trekking:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 20 7-12 4 6 3-4 4 10Z"/><path d="M7.5 12.2 10 14l2.5-1.8"/></svg>',
    parking:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/></svg>',
    wifi:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1"/></svg>',
    plantation:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    hotwater:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.69 6.34 8.34a8 8 0 1 0 11.32 0Z"/><path d="M10 15.5c0-1 1-1.5 1-2.5"/><path d="M14 15.5c0-1 1-1.5 1-2.5"/></svg>',
    // Social
    instagram:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    facebook:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.87.24-1.46 1.5-1.46h1.6V5a21.5 21.5 0 0 0-2.34-.12c-2.31 0-3.9 1.4-3.9 4v2.12H7.7v3h2.66v8h3.14Z"/></svg>',
    youtube:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.28 5 12 5 12 5s-6.28 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.72 19 12 19 12 19s6.28 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26.2 26.2 0 0 0 22 12a26.2 26.2 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z"/></svg>',
  };

  /* ------------------------------------------------------------------------
   * Helpers
   * ------------------------------------------------------------------------ */
  const $ = (id) => document.getElementById(id);
  const t = () => CFG.languages[currentLang];

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function formatPrice(amount) {
    return `${CFG.currencySymbol}${Number(amount).toLocaleString("en-IN")}`;
  }

  function buildWhatsAppUrl(message) {
    const cleanNum = String(CFG.contact.whatsappNumber).replace(/[^\d]/g, "");
    return `https://wa.me/${cleanNum}?text=${encodeURIComponent(message)}`;
  }

  function toISODateLocal(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function setMetaContent(selector, content) {
    const el = document.querySelector(selector);
    if (el) el.setAttribute("content", content);
  }

  /* ------------------------------------------------------------------------
   * SEO & Schema.org LodgingBusiness JSON-LD
   * ------------------------------------------------------------------------ */
  function updateSeoAndSchema() {
    const lang = t();
    document.documentElement.lang = currentLang;
    document.title = lang.meta.title;
    setMetaContent('meta[name="description"]', lang.meta.description);
    setMetaContent('meta[property="og:title"]', lang.brand.fullName);
    setMetaContent('meta[property="og:description"]', lang.meta.description);
    setMetaContent('meta[property="og:image"]', CFG.seo.ogImage);
    setMetaContent('meta[property="og:locale"]', currentLang === "ml" ? "ml_IN" : "en_IN");

    const schemaEl = $("schema-jsonld");
    if (!schemaEl) return;

    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "LodgingBusiness",
      name: lang.brand.fullName,
      description: lang.meta.description,
      url: CFG.seo.canonicalUrl,
      image: new URL(CFG.seo.ogImage, CFG.seo.canonicalUrl).toString(),
      telephone: CFG.contact.phoneHref,
      email: CFG.contact.email,
      priceRange: CFG.priceRange,
      checkinTime: "14:00",
      checkoutTime: "11:00",
      address: {
        "@type": "PostalAddress",
        streetAddress: CFG.geo.streetAddress,
        addressLocality: CFG.geo.addressLocality,
        addressRegion: CFG.geo.addressRegion,
        postalCode: CFG.geo.postalCode,
        addressCountry: CFG.geo.addressCountry,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: CFG.geo.latitude,
        longitude: CFG.geo.longitude,
      },
      amenityFeature: CFG.amenities.map((a) => ({
        "@type": "LocationFeatureSpecification",
        name: lang.amenities.items[a.key]?.title || a.key,
        value: true,
      })),
      containsPlace: CFG.rooms.map((room) => ({
        "@type": "HotelRoom",
        name: lang.rooms.items[room.id]?.name || room.id,
        description: lang.rooms.items[room.id]?.description || "",
        occupancy: {
          "@type": "QuantitativeValue",
          maxValue: room.maxGuests,
        },
        offers: {
          "@type": "Offer",
          price: room.priceFrom,
          priceCurrency: "INR",
        },
      })),
      sameAs: CFG.social.map((s) => s.url),
    };

    schemaEl.textContent = JSON.stringify(jsonLd, null, 2);
  }

  /* ------------------------------------------------------------------------
   * Render All Sections from SITE_CONFIG
   * ------------------------------------------------------------------------ */
  function renderHeader() {
    const lang = t();
    $("skip-link").textContent = lang.nav.skipToContent;
    $("brand-link").setAttribute("aria-label", lang.brand.fullName);
    $("header-brand-name").textContent = lang.brand.name;
    $("header-brand-location").textContent = lang.brand.location;
    $("drawer-brand-name").textContent = lang.brand.name;

    const navItems = [
      ["#about", lang.nav.about],
      ["#rooms", lang.nav.rooms],
      ["#amenities", lang.nav.amenities],
      ["#gallery", lang.nav.gallery],
      ["#nearby", lang.nav.nearby],
      ["#reviews", lang.nav.reviews],
      ["#location", lang.nav.location],
    ];

    $("nav-desktop").innerHTML = navItems
      .map(([href, label]) => `<a class="nav-link" href="${href}">${escapeHtml(label)}</a>`)
      .join("");

    $("drawer-links").innerHTML = navItems
      .concat([["#enquiry", lang.nav.enquire]])
      .map(([href, label]) => `<a class="mobile-drawer__link" href="${href}">${escapeHtml(label)}</a>`)
      .join("");

    $("drawer-links")
      .querySelectorAll("a")
      .forEach((a) => a.addEventListener("click", closeDrawer));

    $("header-enquire-btn").textContent = lang.nav.enquire;
    $("lang-toggle-label").textContent = lang.switchToLabel;
    $("lang-toggle").setAttribute("aria-label", lang.switchAriaLabel);
    $("menu-toggle").setAttribute("aria-label", lang.nav.menuOpen);
    $("drawer-close").setAttribute("aria-label", lang.nav.menuClose);

    $("drawer-wa-btn").innerHTML = `${ICONS.whatsapp}<span>${escapeHtml(lang.hero.primaryCta)}</span>`;
    $("drawer-wa-btn").setAttribute("href", buildWhatsAppUrl(lang.hero.whatsappPrefill));
    $("drawer-wa-btn").setAttribute("target", "_blank");
    $("drawer-wa-btn").setAttribute("rel", "noopener noreferrer");

    $("drawer-call-btn").innerHTML = `${ICONS.phone}<span>${escapeHtml(CFG.contact.phoneDisplay)}</span>`;
    $("drawer-call-btn").setAttribute("href", `tel:${CFG.contact.phoneHref}`);
  }

  function renderHero() {
    const lang = t();
    const heroImg = $("hero-img");
    heroImg.src = CFG.media.hero;
    heroImg.alt = lang.hero.heroImageAlt;
    $("hero-eyebrow").textContent = lang.hero.eyebrow;
    $("hero-title").textContent = lang.hero.headline;
    $("hero-tagline").textContent = lang.hero.tagline;
    $("hero-wa-btn").innerHTML = `${ICONS.whatsapp}<span>${escapeHtml(lang.hero.primaryCta)}</span>`;
    $("hero-wa-btn").href = buildWhatsAppUrl(lang.hero.whatsappPrefill);
    $("hero-rooms-btn").innerHTML = `<span>${escapeHtml(lang.hero.secondaryCta)}</span>${ICONS.arrowRight}`;
    $("hero-scroll-hint").textContent = lang.hero.scrollHint;
  }

  function renderAbout() {
    const lang = t();
    const aboutImg = $("about-img");
    aboutImg.src = CFG.media.about;
    aboutImg.alt = lang.about.imageAlt;
    $("about-caption").innerHTML = `${ICONS.leaf}<span>${escapeHtml(lang.about.imageCaption)}</span>`;
    $("about-eyebrow").textContent = lang.about.eyebrow;
    $("about-title").textContent = lang.about.title;
    $("about-paragraphs").innerHTML = lang.about.paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");
    $("about-stats").innerHTML = lang.about.stats
      .map(
        (s) =>
          `<div><span class="stat__value">${escapeHtml(s.value)}</span><span class="stat__label">${escapeHtml(s.label)}</span></div>`
      )
      .join("");
  }

  function renderRooms() {
    const lang = t();
    $("rooms-eyebrow").textContent = lang.rooms.eyebrow;
    $("rooms-title").textContent = lang.rooms.title;
    $("rooms-subtitle").textContent = lang.rooms.subtitle;

    $("rooms-grid").innerHTML = CFG.rooms
      .map((room, idx) => {
        const copy = lang.rooms.items[room.id];
        const delayClass = idx > 0 ? ` reveal-delay-${Math.min(idx, 2)}` : "";
        return `
          <article class="room-card reveal${delayClass}">
            <div class="room-card__media">
              <img
                class="room-card__img"
                src="${escapeHtml(room.image)}"
                alt="${escapeHtml(copy.alt)}"
                width="960"
                height="720"
                loading="lazy"
                decoding="async"
              />
              ${room.featured ? `<span class="room-card__badge">${escapeHtml(lang.rooms.featuredBadge)}</span>` : ""}
            </div>
            <div class="room-card__body">
              <div class="room-card__top">
                <h3 class="room-card__title">${escapeHtml(copy.name)}</h3>
                <span class="room-card__specs">${room.maxGuests} ${escapeHtml(lang.rooms.guestsLabel)} · ${room.sizeSqFt} ${escapeHtml(lang.rooms.areaLabel)}</span>
              </div>
              <p class="room-card__desc">${escapeHtml(copy.description)}</p>
              <ul class="room-card__features">
                ${copy.features
                  .map((feat) => `<li class="room-card__feature">${ICONS.check}<span>${escapeHtml(feat)}</span></li>`)
                  .join("")}
              </ul>
              <div class="room-card__footer">
                <div class="room-card__price">
                  <span class="room-card__price-from">${escapeHtml(lang.rooms.fromLabel)}</span>
                  <span class="room-card__price-value">${formatPrice(room.priceFrom)}</span>
                  <span class="room-card__price-unit">${escapeHtml(lang.rooms.perNightLabel)}</span>
                </div>
                <button
                  type="button"
                  class="btn btn--outline btn--block js-room-enquire"
                  data-room-id="${escapeHtml(room.id)}"
                >
                  <span>${escapeHtml(lang.rooms.enquireCta)}</span>
                  ${ICONS.arrowRight}
                </button>
              </div>
            </div>
          </article>`;
      })
      .join("");

    document.querySelectorAll(".js-room-enquire").forEach((btn) => {
      btn.addEventListener("click", () => {
        preselectRoomAndScroll(btn.getAttribute("data-room-id"));
      });
    });
  }

  function renderAmenities() {
    const lang = t();
    $("amenities-eyebrow").textContent = lang.amenities.eyebrow;
    $("amenities-title").textContent = lang.amenities.title;
    $("amenities-subtitle").textContent = lang.amenities.subtitle;

    $("amenities-grid").innerHTML = CFG.amenities
      .map((item, idx) => {
        const copy = lang.amenities.items[item.key];
        const icon = ICONS[item.key] || ICONS.leaf;
        const delayClass = idx % 4 > 0 ? ` reveal-delay-${Math.min(idx % 4, 3)}` : "";
        return `
          <div class="amenity-card reveal${delayClass}">
            <div class="amenity-card__icon">${icon}</div>
            <h3 class="amenity-card__title">${escapeHtml(copy.title)}</h3>
            <p class="amenity-card__desc">${escapeHtml(copy.description)}</p>
          </div>`;
      })
      .join("");
  }

  function renderGallery() {
    const lang = t();
    $("gallery-eyebrow").textContent = lang.gallery.eyebrow;
    $("gallery-title").textContent = lang.gallery.title;
    $("gallery-subtitle").textContent = lang.gallery.subtitle;

    $("gallery-grid").innerHTML = CFG.gallery
      .map((photo, index) => {
        const copy = lang.gallery.items[photo.id];
        return `
          <button
            type="button"
            class="gallery-item${photo.featured ? " gallery-item--featured" : ""} reveal"
            data-gallery-index="${index}"
            aria-label="${escapeHtml(copy.caption)}"
          >
            <img
              class="gallery-item__img"
              src="${escapeHtml(photo.src)}"
              alt="${escapeHtml(copy.alt)}"
              width="1000"
              height="750"
              loading="lazy"
              decoding="async"
            />
            <span class="gallery-item__overlay" aria-hidden="true">
              <span class="gallery-item__caption">${escapeHtml(copy.caption)}</span>
            </span>
          </button>`;
      })
      .join("");

    document.querySelectorAll(".gallery-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(Number(btn.getAttribute("data-gallery-index")));
      });
    });

    $("lightbox-close").setAttribute("aria-label", lang.gallery.lightboxClose);
    $("lightbox-prev").setAttribute("aria-label", lang.gallery.lightboxPrev);
    $("lightbox-next").setAttribute("aria-label", lang.gallery.lightboxNext);
  }

  function renderNearby() {
    const lang = t();
    $("nearby-eyebrow").textContent = lang.nearby.eyebrow;
    $("nearby-title").textContent = lang.nearby.title;
    $("nearby-subtitle").textContent = lang.nearby.subtitle;

    $("nearby-list").innerHTML = CFG.nearby
      .map((spot, idx) => {
        const copy = lang.nearby.items[spot.id];
        const num = String(idx + 1).padStart(2, "0");
        return `
          <article class="nearby-item reveal">
            <span class="nearby-item__num" aria-hidden="true">${num}</span>
            <div class="nearby-item__body">
              <h3 class="nearby-item__title">${escapeHtml(copy.name)}</h3>
              <p class="nearby-item__desc">${escapeHtml(copy.description)}</p>
            </div>
            <div class="nearby-item__meta">
              <span class="nearby-item__dist">~${spot.distanceKm} ${escapeHtml(lang.nearby.kmUnit)}</span>
              <span class="nearby-item__drive">${escapeHtml(copy.driveTime)}</span>
            </div>
          </article>`;
      })
      .join("");
  }

  function renderReviews() {
    const lang = t();
    $("reviews-eyebrow").textContent = lang.reviews.eyebrow;
    $("reviews-title").textContent = lang.reviews.title;
    $("reviews-subtitle").textContent = lang.reviews.subtitle;

    $("reviews-grid").innerHTML = lang.reviews.items
      .map((review, idx) => {
        const stars = ICONS.star.repeat(review.rating || 5);
        const aria = lang.reviews.ratingAria.replace("{rating}", review.rating || 5);
        const delayClass = idx > 0 ? ` reveal-delay-${Math.min(idx, 2)}` : "";
        return `
          <article class="review-card reveal${delayClass}">
            <div class="review-card__stars" role="img" aria-label="${escapeHtml(aria)}">${stars}</div>
            <blockquote class="review-card__quote" style="margin:0 0 1.5rem;">“${escapeHtml(review.quote)}”</blockquote>
            <div class="review-card__meta">
              <div class="review-card__author">${escapeHtml(review.author)}</div>
              <div class="review-card__sub">${escapeHtml(review.origin)} · ${escapeHtml(review.stayType)}</div>
            </div>
          </article>`;
      })
      .join("");
  }

  function renderLocation() {
    const lang = t();
    $("location-eyebrow").textContent = lang.location.eyebrow;
    $("location-title").textContent = lang.location.title;
    $("location-subtitle").textContent = lang.location.subtitle;

    $("location-info").innerHTML = `
      <div>
        <div class="info-item__label">${escapeHtml(lang.location.addressLabel)}</div>
        <div class="info-item__value">${lang.location.addressLines.map(escapeHtml).join("<br />")}</div>
      </div>
      <div>
        <div class="info-item__label">${escapeHtml(lang.location.phoneLabel)}</div>
        <div class="info-item__value">
          <a class="info-item__link" href="tel:${escapeHtml(CFG.contact.phoneHref)}">${escapeHtml(CFG.contact.phoneDisplay)}</a>
        </div>
      </div>
      <div>
        <div class="info-item__label">${escapeHtml(lang.location.emailLabel)}</div>
        <div class="info-item__value">
          <a class="info-item__link" href="mailto:${escapeHtml(CFG.contact.email)}">${escapeHtml(CFG.contact.email)}</a>
        </div>
      </div>
      <div>
        <div class="info-item__label">${escapeHtml(lang.location.checkInLabel)}</div>
        <div class="info-item__value">${escapeHtml(lang.location.checkInValue)}</div>
      </div>
    `;

    const dirBtn = $("directions-btn");
    dirBtn.innerHTML = `${ICONS.compass}<span>${escapeHtml(lang.location.directionsCta)}</span>`;
    dirBtn.href = CFG.contact.directionsUrl;

    const mapIframe = $("map-iframe");
    if (mapIframe.getAttribute("src") !== CFG.contact.mapEmbedUrl) {
      mapIframe.src = CFG.contact.mapEmbedUrl;
    }
    mapIframe.title = lang.location.mapTitle;
  }

  function renderEnquiry() {
    const lang = t();
    const f = lang.enquiry.fields;

    $("enquiry-eyebrow").textContent = lang.enquiry.eyebrow;
    $("enquiry-title").textContent = lang.enquiry.title;
    $("enquiry-subtitle").textContent = lang.enquiry.subtitle;

    $("label-name").textContent = f.name.label;
    $("input-name").placeholder = f.name.placeholder;
    $("label-phone").textContent = f.phone.label;
    $("input-phone").placeholder = f.phone.placeholder;
    $("label-checkin").textContent = f.checkIn.label;
    $("label-checkout").textContent = f.checkOut.label;
    $("label-guests").textContent = f.guests.label;
    $("label-room").textContent = f.room.label;
    $("label-message").textContent = f.message.label;
    $("input-message").placeholder = f.message.placeholder;

    // Preserve currently selected guest index across language switches
    const guestSelect = $("input-guests");
    const prevGuestIdx = guestSelect.selectedIndex >= 0 ? guestSelect.selectedIndex : 1;
    guestSelect.innerHTML = lang.enquiry.guestOptions
      .map((label, i) => `<option value="${escapeHtml(label)}"${i === prevGuestIdx ? " selected" : ""}>${escapeHtml(label)}</option>`)
      .join("");

    // Populate room options, keeping selectedRoomId in sync across language switches
    const roomSelect = $("input-room");
    const roomOpts = [
      `<option value="">${escapeHtml(lang.enquiry.roomAnyOption)}</option>`,
      ...CFG.rooms.map((room) => {
        const roomCopy = lang.rooms.items[room.id];
        const sel = room.id === selectedRoomId ? " selected" : "";
        return `<option value="${escapeHtml(room.id)}"${sel}>${escapeHtml(roomCopy.name)} — ${formatPrice(room.priceFrom)}</option>`;
      }),
    ];
    roomSelect.innerHTML = roomOpts.join("");

    $("submit-whatsapp-btn").innerHTML = `${ICONS.whatsapp}<span>${escapeHtml(lang.enquiry.submitWhatsapp)}</span>`;
    $("mailto-fallback-link").innerHTML = `${ICONS.mail}<span>${escapeHtml(lang.enquiry.fallbackEmail)}</span>`;
    $("form-privacy").textContent = lang.enquiry.notePrivacy;

    // Set sensible date constraints (today & tomorrow minimum)
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const checkinEl = $("input-checkin");
    const checkoutEl = $("input-checkout");
    checkinEl.min = toISODateLocal(today);
    if (!checkinEl.value) checkinEl.value = toISODateLocal(today);
    checkoutEl.min = toISODateLocal(tomorrow);
    if (!checkoutEl.value) checkoutEl.value = toISODateLocal(tomorrow);

    updatePreselectBanner();
    updateMailtoHref();
  }

  function renderFooterAndFloating() {
    const lang = t();
    $("footer-brand-name").textContent = lang.brand.name;
    $("footer-brand-location").textContent = lang.brand.location;
    $("footer-tagline").textContent = lang.footer.tagline;
    $("footer-quick-heading").textContent = lang.footer.quickLinksTitle;
    $("footer-contact-heading").textContent = lang.footer.contactTitle;
    $("footer-social-heading").textContent = lang.footer.socialTitle;

    $("footer-quick-links").innerHTML = [
      ["#about", lang.nav.about],
      ["#rooms", lang.nav.rooms],
      ["#amenities", lang.nav.amenities],
      ["#gallery", lang.nav.gallery],
      ["#nearby", lang.nav.nearby],
      ["#enquiry", lang.nav.enquire],
    ]
      .map(([href, label]) => `<li><a href="${href}">${escapeHtml(label)}</a></li>`)
      .join("");

    $("footer-contact-links").innerHTML = `
      <li><a href="tel:${escapeHtml(CFG.contact.phoneHref)}">${escapeHtml(CFG.contact.phoneDisplay)}</a></li>
      <li><a href="mailto:${escapeHtml(CFG.contact.email)}">${escapeHtml(CFG.contact.email)}</a></li>
      <li><a href="${escapeHtml(CFG.contact.directionsUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lang.location.directionsCta)}</a></li>
    `;

    $("footer-social-row").innerHTML = CFG.social
      .map(
        (s) =>
          `<a class="social-btn" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(s.label)}">${ICONS[s.key] || ""}</a>`
      )
      .join("");

    const year = new Date().getFullYear();
    $("footer-copyright").textContent = lang.footer.copyright.replace("{year}", String(year));
    $("footer-address-short").textContent = `${CFG.geo.streetAddress}, ${CFG.geo.addressLocality}, ${CFG.geo.addressRegion}`;

    // Floating WhatsApp + Mobile sticky bar
    const waUrl = buildWhatsAppUrl(lang.hero.whatsappPrefill);
    const fab = $("fab-whatsapp");
    fab.href = waUrl;
    fab.setAttribute("aria-label", lang.floating.whatsappAria);
    fab.innerHTML = `${ICONS.whatsapp}<span class="fab-whatsapp__label">${escapeHtml(lang.floating.whatsappLabel)}</span>`;

    const stickyCall = $("sticky-call-btn");
    stickyCall.href = `tel:${CFG.contact.phoneHref}`;
    stickyCall.setAttribute("aria-label", lang.floating.callAria);
    stickyCall.innerHTML = `${ICONS.phone}<span>${escapeHtml(lang.floating.callNow)}</span>`;

    const stickyWa = $("sticky-wa-btn");
    stickyWa.href = waUrl;
    stickyWa.setAttribute("aria-label", lang.floating.whatsappAria);
    stickyWa.innerHTML = `${ICONS.whatsapp}<span>${escapeHtml(lang.floating.whatsappLabel)}</span>`;
  }

  function renderAll() {
    updateSeoAndSchema();
    renderHeader();
    renderHero();
    renderAbout();
    renderRooms();
    renderAmenities();
    renderGallery();
    renderNearby();
    renderReviews();
    renderLocation();
    renderEnquiry();
    renderFooterAndFloating();
    initRevealObserver();

    if ($("lightbox").classList.contains("is-open")) {
      updateLightboxContent();
    }
  }

  /* ------------------------------------------------------------------------
   * Scroll Header & Smooth Section Reveal
   * ------------------------------------------------------------------------ */
  function handleScrollHeader() {
    const header = $("site-header");
    if (window.scrollY > 48) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }

  function initRevealObserver() {
    const nodes = document.querySelectorAll(".reveal");
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }

    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    nodes.forEach((n) => revealObserver.observe(n));
  }

  /* ------------------------------------------------------------------------
   * Mobile Drawer
   * ------------------------------------------------------------------------ */
  function openDrawer() {
    const drawer = $("mobile-drawer");
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    $("menu-toggle").setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    $("drawer-close").focus();
  }

  function closeDrawer() {
    const drawer = $("mobile-drawer");
    if (!drawer.classList.contains("is-open")) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    $("menu-toggle").setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    $("menu-toggle").focus();
  }

  /* ------------------------------------------------------------------------
   * Lightbox Viewer (Accessible & Keyboard Friendly)
   * ------------------------------------------------------------------------ */
  function updateLightboxContent() {
    const lang = t();
    const item = CFG.gallery[lightboxIndex];
    const copy = lang.gallery.items[item.id];
    $("lightbox-img").src = item.src;
    $("lightbox-img").alt = copy.alt;
    $("lightbox-caption").textContent = copy.caption;
    $("lightbox-counter").textContent = `${lightboxIndex + 1} / ${CFG.gallery.length}`;
  }

  function openLightbox(index) {
    lastFocusedElement = document.activeElement;
    lightboxIndex = (index + CFG.gallery.length) % CFG.gallery.length;
    updateLightboxContent();
    const lb = $("lightbox");
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("lightbox-close").focus();
  }

  function closeLightbox() {
    const lb = $("lightbox");
    if (!lb.classList.contains("is-open")) return;
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  function stepLightbox(delta) {
    lightboxIndex = (lightboxIndex + delta + CFG.gallery.length) % CFG.gallery.length;
    updateLightboxContent();
  }

  /* ------------------------------------------------------------------------
   * Room Pre-selection & Enquiry Form (WhatsApp + mailto fallback)
   * ------------------------------------------------------------------------ */
  function getSelectedRoomDisplayName(roomId) {
    const lang = t();
    if (!roomId || !lang.rooms.items[roomId]) return lang.enquiry.roomAnyOption;
    return lang.rooms.items[roomId].name;
  }

  function updatePreselectBanner() {
    const banner = $("enquiry-preselect");
    if (!selectedRoomId) {
      banner.hidden = true;
      return;
    }
    const lang = t();
    banner.innerHTML = `${ICONS.check}<span>${escapeHtml(lang.enquiry.preselectedNotice)} <strong>${escapeHtml(getSelectedRoomDisplayName(selectedRoomId))}</strong></span>`;
    banner.hidden = false;
  }

  function preselectRoomAndScroll(roomId) {
    selectedRoomId = roomId || "";
    const roomSelect = $("input-room");
    if (roomSelect) roomSelect.value = selectedRoomId;
    updatePreselectBanner();
    updateMailtoHref();
    $("enquiry").scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    setTimeout(() => $("input-name").focus({ preventScroll: true }), 420);
  }

  function collectFormData() {
    return {
      name: $("input-name").value.trim(),
      phone: $("input-phone").value.trim(),
      checkIn: $("input-checkin").value,
      checkOut: $("input-checkout").value,
      guests: $("input-guests").value,
      roomId: $("input-room").value,
      message: $("input-message").value.trim(),
    };
  }

  function buildEnquiryMessageText(data) {
    const lang = t();
    const L = lang.enquiry.labels;
    const roomName = getSelectedRoomDisplayName(data.roomId);
    const lines = [
      lang.enquiry.waHeader,
      "",
      `${L.name}: ${data.name || "-"}`,
      `${L.phone}: ${data.phone || "-"}`,
      `${L.checkIn}: ${data.checkIn || "-"}`,
      `${L.checkOut}: ${data.checkOut || "-"}`,
      `${L.guests}: ${data.guests || "-"}`,
      `${L.room}: ${roomName}`,
    ];
    if (data.message) {
      lines.push(`${L.message}: ${data.message}`);
    }
    return lines.join("\n");
  }

  function updateMailtoHref() {
    const lang = t();
    const data = collectFormData();
    const body = buildEnquiryMessageText(data);
    $("mailto-fallback-link").href =
      `mailto:${encodeURIComponent(CFG.contact.email)}` +
      `?subject=${encodeURIComponent(lang.enquiry.emailSubject)}` +
      `&body=${encodeURIComponent(body)}`;
  }

  function clearErrors() {
    ["name", "phone", "checkin", "checkout"].forEach((id) => {
      $(`error-${id}`).textContent = "";
      $(`input-${id}`).classList.remove("is-invalid");
      $(`input-${id}`).removeAttribute("aria-invalid");
    });
    const alertEl = $("form-alert");
    alertEl.hidden = true;
    alertEl.className = "form-alert";
    alertEl.textContent = "";
  }

  function setFieldError(id, msg) {
    $(`error-${id}`).textContent = msg;
    const input = $(`input-${id}`);
    input.classList.add("is-invalid");
    input.setAttribute("aria-invalid", "true");
  }

  function validateForm(data) {
    clearErrors();
    const err = t().enquiry.errors;
    let firstInvalid = null;

    if (!data.name || data.name.length < 2) {
      setFieldError("name", err.name);
      firstInvalid = firstInvalid || $("input-name");
    }

    const digitsOnly = data.phone.replace(/[^\d]/g, "");
    if (digitsOnly.length < 10) {
      setFieldError("phone", err.phone);
      firstInvalid = firstInvalid || $("input-phone");
    }

    const todayStr = toISODateLocal(new Date());
    if (!data.checkIn || data.checkIn < todayStr) {
      setFieldError("checkin", err.checkIn);
      firstInvalid = firstInvalid || $("input-checkin");
    }

    if (!data.checkOut || (data.checkIn && data.checkOut <= data.checkIn)) {
      setFieldError("checkout", err.checkOut);
      firstInvalid = firstInvalid || $("input-checkout");
    }

    if (firstInvalid) {
      const alertEl = $("form-alert");
      alertEl.textContent = err.summary;
      alertEl.classList.add("form-alert--error");
      alertEl.hidden = false;
      firstInvalid.focus();
      return false;
    }

    return true;
  }

  /* ------------------------------------------------------------------------
   * Event Wiring
   * ------------------------------------------------------------------------ */
  function bindEvents() {
    window.addEventListener("scroll", handleScrollHeader, { passive: true });

    $("lang-toggle").addEventListener("click", () => {
      currentLang = currentLang === "en" ? "ml" : "en";
      clearErrors();
      renderAll();
    });

    $("menu-toggle").addEventListener("click", openDrawer);
    $("drawer-close").addEventListener("click", closeDrawer);

    // Lightbox interactions
    $("lightbox-close").addEventListener("click", closeLightbox);
    $("lightbox-prev").addEventListener("click", () => stepLightbox(-1));
    $("lightbox-next").addEventListener("click", () => stepLightbox(1));
    $("lightbox").addEventListener("click", (e) => {
      if (e.target === $("lightbox")) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if ($("lightbox").classList.contains("is-open")) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") stepLightbox(-1);
        if (e.key === "ArrowRight") stepLightbox(1);
      } else if ($("mobile-drawer").classList.contains("is-open") && e.key === "Escape") {
        closeDrawer();
      }
    });

    // Enquiry form dynamic mailto sync + validation + WhatsApp launch
    const form = $("enquiry-form");
    form.addEventListener("input", (e) => {
      const targetId = e.target && e.target.id;
      if (targetId && targetId.startsWith("input-")) {
        const key = targetId.replace("input-", "");
        const errEl = $(`error-${key}`);
        if (errEl && errEl.textContent) {
          errEl.textContent = "";
          e.target.classList.remove("is-invalid");
          e.target.removeAttribute("aria-invalid");
          const hasAnyError = ["name", "phone", "checkin", "checkout"].some(
            (k) => $(`error-${k}`).textContent !== ""
          );
          if (!hasAnyError) {
            const alertEl = $("form-alert");
            if (alertEl.classList.contains("form-alert--error")) {
              alertEl.hidden = true;
              alertEl.textContent = "";
            }
          }
        }
      }
      selectedRoomId = $("input-room").value;
      updatePreselectBanner();
      updateMailtoHref();
    });

    form.addEventListener("change", (e) => {
      if (e.target.id === "input-checkin" && e.target.value) {
        const nextDay = new Date(e.target.value + "T00:00:00");
        nextDay.setDate(nextDay.getDate() + 1);
        const nextDayStr = toISODateLocal(nextDay);
        $("input-checkout").min = nextDayStr;
        if (!$("input-checkout").value || $("input-checkout").value <= e.target.value) {
          $("input-checkout").value = nextDayStr;
        }
        $("error-checkin").textContent = "";
        $("input-checkin").classList.remove("is-invalid");
        $("input-checkin").removeAttribute("aria-invalid");
      }
      if (e.target.id === "input-checkout" && e.target.value) {
        $("error-checkout").textContent = "";
        $("input-checkout").classList.remove("is-invalid");
        $("input-checkout").removeAttribute("aria-invalid");
      }
      if (e.target.id === "input-room") {
        selectedRoomId = e.target.value;
        updatePreselectBanner();
      }
      updateMailtoHref();
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = collectFormData();
      if (!validateForm(data)) return;

      const waMessage = buildEnquiryMessageText(data);
      const waUrl = buildWhatsAppUrl(waMessage);
      updateMailtoHref();

      const alertEl = $("form-alert");
      alertEl.textContent = t().enquiry.successMessage;
      alertEl.classList.add("form-alert--success");
      alertEl.hidden = false;

      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  /* ------------------------------------------------------------------------
   * Boot
   * ------------------------------------------------------------------------ */
  renderAll();
  handleScrollHeader();
  bindEvents();
})();
