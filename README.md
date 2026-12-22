# Misty Hills Resort, Wayanad — Static Resort Website Template

A fast, mobile-first, zero-dependency static website template built for showcasing and re-skinning boutique resorts in Wayanad (and across Kerala).

- **No backend, no database, no login, no `localStorage`, no cookies.**
- **Zero build step:** Pure HTML + CSS + vanilla JavaScript. Open by double-clicking `index.html` or deploy directly to any free static host.
- **Single-file client config:** All client-specific text, contact info, prices, distances, map URLs, reviews, and **English / Malayalam** translations live inside `site-config.js`.
- **Single-file theme:** Colours, fonts, spacing, and motion timing live in `css/theme.css`.

---

## Folder Structure

```text
.
├── index.html          # Semantic HTML shell + static OG/SEO fallbacks
├── site-config.js      # ALL client content, prices, contact & EN/ML copy
├── css/
│   ├── theme.css       # Brand colours, fonts, spacing & CSS variables
│   └── styles.css      # Responsive layout, animations, lightbox, mobile bar
├── js/
│   └── app.js          # Config renderer, EN/ML toggle, lightbox, WA/mailto form
├── images/             # Compressed local photos + favicon.svg + og-cover.jpg
├── robots.txt          # Search crawler rules (update domain on deploy)
├── sitemap.xml         # XML sitemap (update domain on deploy)
└── README.md
```

---

## How to Run Locally

### Option 1: Double-click (fastest)
Simply double-click `index.html` to open it in Chrome, Safari, Edge, or Firefox. Because `site-config.js` loads as a standard `<script>` (no ES modules or `fetch`), everything renders cleanly on `file://`.

### Option 2: Local dev server (recommended when testing Google Maps & SEO)
```bash
# Python 3
python3 -m http.server 8000

# OR Node.js
npx serve .
```
Then open `http://localhost:8000` in your browser.

---

## How to Deploy for Free

Since there is no build step, deploy the folder directly with **empty build command** and **publish directory = `.` (root)**.

- **Netlify:** Drag and drop the folder at [app.netlify.com/drop](https://app.netlify.com/drop), or connect your Git repo (Build command: *blank*, Publish directory: `.`).
- **Cloudflare Pages:** Go to Workers & Pages → Create → Upload assets or connect Git (Build command: *blank*, Build output directory: `.`).
- **Vercel:** Import the folder via Git or run `npx vercel` from this directory (Framework preset: *Other*, Build command: *blank*, Output directory: `.`).

After connecting your custom domain, update `robots.txt`, `sitemap.xml`, and `seo.canonicalUrl` in `site-config.js`.

---

## How to Re-skin for a New Client in 10 Minutes

Follow this checklist for every new resort client:

1. **Swap photos in `/images/`** (keep the same filenames, or update paths in `site-config.js`). Aim for compressed JPEGs/WebPs under ~200 KB each:
   - `hero-misty-hills.jpg` — `1344 × 756` (16:9 wide shot)
   - `about-plantation-walk.jpg` — `960 × 720` (4:3)
   - `room-mist-cottage.jpg`, `room-canopy-villa.jpg`, `room-family-pool-villa.jpg` — `960 × 720` (4:3)
   - `gallery-*.jpg` — `1000 × 750` (4:3) or `1200 × 800` for the featured first image
   - `og-cover.jpg` — `1200 × 630` (used for WhatsApp/social link previews)
   - `favicon.svg` — Resort monogram or minimal icon
2. **Edit brand & contact in `site-config.js` (Sections 1–2):**
   - `contact.phoneDisplay`, `contact.phoneHref` (no spaces)
   - `contact.whatsappNumber` (country code + digits only, e.g. `919847000123`)
   - `contact.email`, `contact.directionsUrl`, `contact.mapEmbedUrl`
   - `geo` street address, locality, postal code, latitude & longitude
   - `social` URLs and `seo.canonicalUrl`
3. **Edit room prices & specs in `site-config.js` (Section 3):**
   - Update `priceFrom`, `maxGuests`, `sizeSqFt`, and `featured: true` badge.
4. **Update English & Malayalam text in `site-config.js` (Section 7):**
   - Resort name, tagline, about copy, stats, room descriptions, nearby distances, and 3 real guest reviews.
   - Review the sample Malayalam (`ml`) strings with a native speaker or client representative before launch.
5. **Tweak brand colours & fonts (optional) in `css/theme.css`:**
   - Adjust `--color-forest-*`, `--color-accent-*`, and `--font-display` / `--font-body`.
6. **Update static link-preview tags in `index.html`:**
   - WhatsApp and Facebook link scrapers do **not** run JavaScript. Update the `<title>`, `<meta name="description">`, `<meta property="og:title">`, `<meta property="og:description">`, and `<link rel="canonical">` inside `<head>` to match the new client.
7. **Update domain references:**
   - Replace `https://mistyhillsdemo.example/` in `robots.txt` and `sitemap.xml`.
8. **Quick smoke test before sending the link:**
   - Toggle **EN ↔ മലയാളം**, click a room's **"Enquire"** button to verify pre-fill, submit a test enquiry to confirm the `wa.me` link & `mailto:` fallback, test the gallery lightbox with arrow keys + `Esc`, and check on a mobile screen (`375px` width).

---

## Privacy & Maintenance Notes

- This template uses **no cookies**, **no `localStorage`**, and **no backend API**.
- The language toggle keeps selection in memory only and resets to `defaultLanguage` on refresh.
- The enquiry form validates inputs client-side and launches `wa.me` or `mailto:` directly—guest data is never stored on any server.
- Google Fonts are loaded via CDN for editorial typography, with clean system font fallbacks if opened offline.
