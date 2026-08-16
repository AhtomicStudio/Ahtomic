/**
 * DonutPetit.jsx — Mobile-First Preview
 * Hosted at ahtomic.com/preview/donut-petit
 *
 * ✅ Mobile-first: single-column base, scales up with min-width queries
 * ✅ Hamburger drawer nav on mobile
 * ✅ Quick-info strip: hours, address, phone, CTAs — above the fold
 * ✅ No Firebase dependency
 */

import React from "react";
import "./donut-petit.css";

/* ─── Asset paths ─────────────────────────────────────────────────────────── */
const IMG = {
  logo:     "/assets/donut-petit/dntpt-header-logo-190.png",
  mosaic1:  "/assets/donut-petit/A96FABDB-B531-43D2-8DC1-7B12A9402639-1024x1024.jpg",
  mosaic2:  "/assets/donut-petit/85F8FE74-0843-4438-B5D7-733A10E1A259.jpg",
  interior: "/assets/donut-petit/54AF6192-B02C-4503-9A4B-78670FED62AE.jpg",
  boxLid:   "/assets/donut-petit/CafeJolie_Jan2025-135_websize-2.jpg",
  donut1:   "/assets/donut-petit/CafeJolie_Jan2025-30_websize-2.jpg",
  donut2:   "/assets/donut-petit/CafeJolie_Jan2025-34_websize.jpg",
  donut3:   "/assets/donut-petit/CafeJolie_Jan2025-38_websize.jpg",
  donut4:   "/assets/donut-petit/9E11F162-F39D-4204-AE8D-2BF16F61D471.jpg",
  donut5:   "/assets/donut-petit/donut-3.jpg",
  donut6:   "/assets/donut-petit/donut-5.jpg",
  cj105:    "/assets/donut-petit/CafeJolie_Jan2025-105_websize-2.jpg",
  cj110:    "/assets/donut-petit/CafeJolie_Jan2025-110_websize-2.jpg",
  cj128:    "/assets/donut-petit/CafeJolie_Jan2025-128_websize-2.jpg",
  cj18:     "/assets/donut-petit/CafeJolie_Jan2025-18_websize-2.jpg",
  cj2:      "/assets/donut-petit/CafeJolie_Jan2025-2_websize.jpg",
};

/* ─── Signature Mark SVG ──────────────────────────────────────────────────── */
const HEART_PATH = "M50.28,69.53 C50.74,69.42 51.14,68.97 51.53,68.56 C51.92,68.16 52.23,67.53 52.63,67.08 C53.02,66.64 53.51,66.30 53.91,65.89 C54.31,65.48 54.62,64.99 55.01,64.63 C55.41,64.27 55.91,64.05 56.29,63.71 C56.67,63.38 56.94,62.96 57.30,62.63 C57.66,62.29 58.07,62.01 58.44,61.69 C58.81,61.36 59.17,61.02 59.51,60.67 C59.86,60.31 60.17,59.92 60.52,59.57 C60.87,59.23 61.31,58.95 61.64,58.58 C61.97,58.22 62.20,57.76 62.52,57.37 C62.83,56.99 63.24,56.68 63.53,56.28 C63.83,55.88 63.99,55.38 64.27,54.97 C64.56,54.56 64.97,54.24 65.22,53.82 C65.48,53.39 65.60,52.90 65.78,52.43 C65.97,51.97 66.12,51.49 66.32,51.04 C66.52,50.58 66.82,50.16 66.98,49.69 C67.13,49.22 67.20,48.72 67.27,48.22 C67.34,47.73 67.37,47.23 67.40,46.73 C67.42,46.23 67.44,45.73 67.43,45.23 C67.41,44.73 67.38,44.23 67.32,43.74 C67.26,43.24 67.22,42.73 67.05,42.26 C66.88,41.80 66.54,41.41 66.31,40.97 C66.07,40.53 65.91,40.03 65.63,39.63 C65.34,39.23 64.94,38.91 64.60,38.55 C64.25,38.20 63.94,37.78 63.53,37.51 C63.13,37.23 62.61,37.13 62.16,36.92 C61.71,36.70 61.31,36.35 60.84,36.21 C60.37,36.08 59.85,36.07 59.35,36.11 C58.86,36.15 58.35,36.31 57.86,36.46 C57.36,36.61 56.86,36.74 56.38,37.00 C55.91,37.26 55.47,37.70 55.00,38.03 C54.52,38.36 54.01,38.64 53.54,39.01 C53.08,39.38 52.59,39.78 52.18,40.24 C51.77,40.70 51.52,41.45 51.10,41.78 C50.68,42.10 50.10,42.27 49.64,42.19 C49.18,42.11 48.75,41.69 48.35,41.30 C47.94,40.91 47.64,40.25 47.21,39.84 C46.78,39.43 46.23,39.19 45.76,38.82 C45.28,38.45 44.84,37.98 44.37,37.63 C43.90,37.29 43.43,36.96 42.94,36.73 C42.46,36.51 41.95,36.41 41.45,36.29 C40.96,36.17 40.45,35.99 39.96,36.01 C39.47,36.02 38.97,36.19 38.52,36.38 C38.06,36.56 37.65,36.87 37.21,37.11 C36.77,37.35 36.26,37.50 35.89,37.81 C35.52,38.13 35.32,38.63 35.00,39.01 C34.68,39.39 34.24,39.69 33.96,40.09 C33.68,40.50 33.50,40.97 33.34,41.44 C33.17,41.91 33.09,42.41 32.98,42.90 C32.86,43.39 32.72,43.87 32.65,44.36 C32.58,44.85 32.57,45.36 32.58,45.86 C32.59,46.35 32.65,46.85 32.71,47.35 C32.78,47.84 32.88,48.33 32.99,48.82 C33.10,49.31 33.25,49.79 33.37,50.27 C33.49,50.75 33.54,51.27 33.73,51.72 C33.93,52.18 34.27,52.56 34.51,52.99 C34.76,53.42 34.94,53.90 35.18,54.33 C35.43,54.75 35.71,55.16 36.00,55.57 C36.28,55.97 36.60,56.36 36.90,56.76 C37.20,57.16 37.47,57.57 37.80,57.95 C38.12,58.34 38.48,58.68 38.82,59.05 C39.16,59.41 39.48,59.80 39.83,60.15 C40.18,60.51 40.56,60.84 40.92,61.18 C41.28,61.53 41.63,61.89 41.99,62.23 C42.36,62.56 42.74,62.89 43.12,63.21 C43.50,63.54 43.88,63.84 44.27,64.17 C44.66,64.50 45.08,64.81 45.47,65.18 C45.85,65.56 46.20,65.99 46.57,66.42 C46.94,66.86 47.34,67.32 47.71,67.79 C48.08,68.26 48.36,68.96 48.79,69.25 C49.22,69.54 49.83,69.65 50.28,69.53 Z";

function SignatureMark({ size = 48, className = "" }) {
  const uid = React.useId().replace(/:/g, "x");
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className}
      role="img" aria-label="Donut Petit — donut with heart hole">
      <defs>
        <mask id={`hm-${uid}`}>
          <rect width="100" height="100" fill="#fff" />
          <path d={HEART_PATH} fill="#000" />
        </mask>
      </defs>
      <circle cx="50" cy="50" r="38" fill="var(--dp-blue)" mask={`url(#hm-${uid})`} />
      <circle cx="50" cy="50" r="38" fill="none" stroke="var(--dp-silver)" strokeWidth="2.5" />
      <path d={HEART_PATH} fill="none" stroke="var(--dp-silver)" strokeWidth="2" />
    </svg>
  );
}

/* Solid-fill heart glyph — same curve as the signature mark, used at badge
   scale per DESIGN-SYSTEM.md's "Customer Favorite" spec (filled, no ring). */
function FavoriteHeart({ size = 13, className = "" }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden="true">
      <path d={HEART_PATH} fill="var(--dp-gold)" />
    </svg>
  );
}

/* ─── Hours helper ────────────────────────────────────────────────────────── */
const HOURS = [
  { day: "Monday",    time: null },
  { day: "Tuesday",   time: "8:00 AM – 1:00 PM" },
  { day: "Wednesday", time: "8:00 AM – 1:00 PM" },
  { day: "Thursday",  time: "8:00 AM – 1:00 PM" },
  { day: "Friday",    time: "8:00 AM – 1:00 PM" },
  { day: "Saturday",  time: "8:00 AM – 2:00 PM" },
  { day: "Sunday",    time: "8:00 AM – 2:00 PM" },
];

function getTodayStatus() {
  const dayNames = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const today = dayNames[new Date().getDay()];
  const entry = HOURS.find(h => h.day === today);
  if (!entry || !entry.time) return { open: false, label: "Closed today", today };
  // Rough open-window check using current hour
  const hour = new Date().getHours();
  const isWeekend = today === "Saturday" || today === "Sunday";
  const closingHour = isWeekend ? 14 : 13;
  const isOpen = hour >= 8 && hour < closingHour;
  return {
    open: isOpen,
    label: isOpen ? `Open · Until ${isWeekend ? "2 PM" : "1 PM"}` : entry.time,
    today,
  };
}

/* ─── Menu data ───────────────────────────────────────────────────────────── */
const MENU_DATA = [
  {
    id: "classic", label: "Classic Donuts", heading: "Classic Donuts",
    desc: "The foundations — nothing added that shouldn't be there. Perfect yeast dough, right glaze, fresh every morning.",
    items: [
      { name: "Glazed Ring",      desc: "Airy yeast dough, thin crackle-clear glaze. The benchmark every other donut gets measured against.", price: "$3.50", img: IMG.donut1, fav: true },
      { name: "Cinnamon Sugar",   desc: "Rolled in coarse cinnamon sugar while still warm. Best within an hour of baking.", price: "$3.50", img: IMG.donut1 },
      { name: "Chocolate Glazed", desc: "Rich dark chocolate glaze on a classic yeast ring. Dense, fudgy, worth it.", price: "$4.00", img: IMG.cj110, fav: true },
      { name: "Old-Fashioned",    desc: "Cake donut, crackle glaze, beautiful irregular edge. Dense, buttery, deeply satisfying.", price: "$4.00", img: IMG.donut5 },
    ],
  },
  {
    id: "specialty", label: "Specialty", heading: "Specialty Donuts",
    desc: "The flavors that make us, us. Each started as a seasonal experiment that customers refused to let us retire.",
    items: [
      { name: "Strawberry Sprinkle",  desc: "Fresh strawberry glaze, rainbow sprinkles. Bright, not too sweet, unapologetically fun.", price: "$4.50", img: IMG.donut6, fav: true },
      { name: "Pistachio",            desc: "Honey-pistachio cream filling, dusted pistachio glaze. A quiet crowd favorite.", price: "$5.00", img: IMG.cj128, tags: ["gf"] },
      { name: "Blueberry Lavender",   desc: "Blueberry compote filling, lavender glaze. Floral but grounded — one of our most requested.", price: "$5.00", img: IMG.donut2, tags: ["vegan"] },
      { name: "Lemon Powdered",       desc: "Lemon curd filling, powdered sugar cloud. Light, tart, gone by 9am on Saturdays.", price: "$4.50", img: IMG.donut3 },
      { name: "Chocolate Eclair Bar", desc: "Choux-inspired long john, vanilla cream, chocolate ganache top. A patisserie touchstone.", price: "$5.50", img: IMG.cj105 },
    ],
  },
  {
    id: "seasonal", label: "Seasonal", heading: "Seasonal Specials",
    desc: "Limited run. When they're gone, they're gone until the season comes back around.",
    items: [
      { name: "Rose Cardamom", desc: "Rose water glaze with crushed cardamom. A spring special that always sells out before noon.", price: "$5.50", img: IMG.cj2, tags: ["vegan"] },
      { name: "Maple Bacon Bar", desc: "Real maple glaze, house-cured bacon crumble. Weekend only.", price: "$5.75", img: IMG.cj18 },
    ],
  },
  {
    id: "sandwiches", label: "Sandwiches", heading: "Donut Sandwiches",
    desc: "Savory takes on a glazed yeast donut bun. The Donut Monsieur and Madame are fan favorites. Come early.",
    items: [
      { name: "Donut Monsieur", desc: "Glazed yeast bun, Gruyère, black forest ham, whole-grain mustard. Pressed warm.", price: "$11.00", img: IMG.donut2 },
      { name: "Donut Madame",   desc: "Donut Monsieur plus a fried egg on top. Richer, messier, completely worth it.", price: "$13.00", img: IMG.donut3, fav: true },
    ],
  },
  {
    id: "coffee", label: "Coffee", heading: "Coffee & Drinks",
    desc: "Cafe Jolie espresso drinks, crafted to pair with your donut.",
    items: [
      { name: "Espresso",    desc: "Single or double. Cafe Jolie's own blend, pulled correctly.", price: "$3.50", img: IMG.cj105 },
      { name: "Cappuccino",  desc: "Properly textured microfoam, not a latte in disguise.", price: "$5.50", img: IMG.cj110 },
      { name: "Latte",       desc: "16oz. Ask for house-made lavender or vanilla syrup.", price: "$6.00", img: IMG.cj128 },
      { name: "Cold Brew",   desc: "12-hour cold brew, full-bodied, low-acid. Available while supplies last.", price: "$5.00", img: IMG.cj2, tags: ["vegan"] },
    ],
  },
];

/* ─── Icons (inline SVG helpers) ─────────────────────────────────────────── */
const IconClock = ({ size = 18 }) => (
  <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.75"
    viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path strokeLinecap="round" d="M12 7v5l3 3" />
  </svg>
);
const IconPin = ({ size = 18 }) => (
  <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.75"
    viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);
const IconPhone = ({ size = 18 }) => (
  <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.75"
    viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M3 5.5A1.5 1.5 0 014.5 4h2.4a1 1 0 01.96.73l.74 2.97a1 1 0 01-.29 1L7 10a11 11 0 005 5l1.3-1.3a1 1 0 011-.29l2.97.74a1 1 0 01.73.96V17.5A1.5 1.5 0 0116.5 19 13.5 13.5 0 013 5.5z" />
  </svg>
);
const IconCal = ({ size = 18 }) => (
  <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.75"
    viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path strokeLinecap="round" d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);
const IconChevron = ({ size = 16 }) => (
  <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2"
    viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);
const IconCheck = ({ size = 18 }) => (
  <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2"
    viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path strokeLinecap="round" d="m9 12 2 2 4-4" />
  </svg>
);

/* ═══════════════════════════════════════════════════════════════════════════
   NAV — hamburger on mobile, full links on desktop
   ═══════════════════════════════════════════════════════════════════════════ */
function DPNav({ page, setPage }) {
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  // Lock body scroll when drawer is open
  React.useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen]);

  const navigate = (p) => { setPage(p); setDrawerOpen(false); };

  return (
    <>
      <nav className="dp-nav" aria-label="Donut Petit navigation">
        <div className="dp-nav-inner">
          {/* Logo */}
          <button className="dp-logo" onClick={() => navigate("home")}
            aria-label="Donut Petit — go to homepage">
            <img src={IMG.logo} alt="Donut Petit" width="32" height="32" loading="eager" />
            <span className="dp-logo-wordmark">Donut Petit</span>
          </button>

          {/* Desktop links */}
          <ul className="dp-nav-links" role="list">
            {[
              { label: "Home", key: "home" },
              { label: "Menu", key: "menu" },
              { label: "Locations", href: "https://maps.google.com/?q=711+Santa+Clara+Ave,+Alameda,+CA" },
              { label: "Contact",   href: "tel:+15107478817" },
            ].map((item) =>
              item.href ? (
                <li key={item.label}>
                  <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer">{item.label}</a>
                </li>
              ) : (
                <li key={item.label}>
                  <button className={page === item.key ? "dp-nav-active" : ""}
                    onClick={() => navigate(item.key)}>{item.label}</button>
                </li>
              )
            )}
          </ul>

          {/* Desktop CTA */}
          <a href="https://www.ezcater.com/catering/pvt/donut-petit-3"
            target="_blank" rel="noopener noreferrer"
            className="dp-btn-primary dp-btn-sm dp-nav-cta">
            Order Catering
          </a>

          {/* Mobile hamburger */}
          <button className="dp-hamburger"
            aria-label={drawerOpen ? "Close menu" : "Open menu"}
            aria-expanded={drawerOpen} aria-controls="dp-mobile-drawer"
            onClick={() => setDrawerOpen(d => !d)}>
            <span /><span /><span />
          </button>

        </div>
      </nav>

      {/* Mobile drawer */}
      <div id="dp-mobile-drawer" className="dp-mobile-drawer"
        data-open={drawerOpen} role="dialog" aria-modal="true"
        aria-label="Navigation menu">
        <div className="dp-drawer-backdrop" onClick={() => setDrawerOpen(false)} />
        <div className="dp-drawer-panel">
          <div className="dp-drawer-header">
            <div className="dp-logo" style={{ cursor: "default" }}>
              <img src={IMG.logo} alt="Donut Petit" width="28" height="28" />
              <span className="dp-logo-wordmark">Donut Petit</span>
            </div>
            <button className="dp-drawer-close" onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu" type="button">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <ul className="dp-drawer-nav" role="list">
            {[
              { label: "🏠 Home", key: "home" },
              { label: "🍩 Menu", key: "menu" },
            ].map((item) => (
              <li key={item.label}>
                <button className={page === item.key ? "dp-drawer-active" : ""}
                  onClick={() => navigate(item.key)}>{item.label}</button>
              </li>
            ))}
            <li>
              <a href="https://maps.google.com/?q=711+Santa+Clara+Ave,+Alameda,+CA"
                target="_blank" rel="noopener noreferrer">
                📍 Directions
              </a>
            </li>
            <li>
              <a href="tel:+15107478817">📞 Call Us</a>
            </li>
          </ul>

          <a href="https://www.ezcater.com/catering/pvt/donut-petit-3"
            target="_blank" rel="noopener noreferrer"
            className="dp-btn-gold" style={{ textAlign: "center" }}>
            Order Catering →
          </a>

          <div className="dp-drawer-info">
            <strong>Hours</strong>
            Tue–Fri: 8 AM – 1 PM<br />
            Sat–Sun: 8 AM – 2 PM<br />
            Monday: Closed<br /><br />
            <a href="tel:+15107478817">(510) 747-8817</a><br />
            711 Santa Clara Ave, Alameda
          </div>
        </div>
      </div>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   QUICK-INFO STRIP — first thing customers see below the hero
   Hours status · Address · Phone · CTAs
   ═══════════════════════════════════════════════════════════════════════════ */
function QuickInfo() {
  const status = getTodayStatus();
  return (
    <div className="dp-quick-info" aria-label="Key information">
      <div className="dp-quick-info-inner">
        {/* Hours */}
        <div className="dp-qi-item">
          <IconClock size={18} className="dp-qi-icon" />
          <div>
            <span className="dp-qi-label">Hours Today</span>
            {status.open
              ? <div className="dp-qi-open">{status.label}</div>
              : <p className="dp-qi-value">{status.label}</p>
            }
            <p className="dp-qi-sub">Tue–Fri until 1 PM · Sat–Sun until 2 PM</p>
          </div>
        </div>

        {/* Location */}
        <div className="dp-qi-item">
          <IconPin size={18} className="dp-qi-icon" />
          <div>
            <span className="dp-qi-label">Location</span>
            <p className="dp-qi-value">711 Santa Clara Ave</p>
            <p className="dp-qi-sub">Alameda, CA · <a
              href="https://maps.google.com/?q=711+Santa+Clara+Ave,+Alameda,+CA"
              target="_blank" rel="noopener noreferrer"
              style={{ color: "var(--dp-blue-deep)", textDecoration: "none", fontWeight: 600 }}>
              Get directions
            </a></p>
          </div>
        </div>

        {/* Phone */}
        <div className="dp-qi-item">
          <IconPhone size={18} className="dp-qi-icon" />
          <div>
            <span className="dp-qi-label">Phone</span>
            <a href="tel:+15107478817" className="dp-qi-value"
              style={{ color: "var(--dp-ink)", textDecoration: "none" }}>
              (510) 747-8817
            </a>
            <p className="dp-qi-sub">Questions? Give us a call.</p>
          </div>
        </div>

        {/* CTAs */}
        <div className="dp-qi-cta-col">
          <a href="https://www.ezcater.com/catering/pvt/donut-petit-3"
            target="_blank" rel="noopener noreferrer"
            className="dp-btn-gold">
            Order Catering →
          </a>
          <a href="https://maps.google.com/?q=711+Santa+Clara+Ave,+Alameda,+CA"
            target="_blank" rel="noopener noreferrer"
            className="dp-btn-outline">
            Directions
          </a>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   HOME PAGE
   ═══════════════════════════════════════════════════════════════════════════ */
function DPHomePage({ setPage }) {
  return (
    <>
      {/* ── HERO ───────────────────────────────────────────────────────── */}
      <section className="dp-hero" aria-labelledby="dp-hero-heading">
        <div className="dp-hero-content">
          <SignatureMark size={48} className="dp-hero-mark" />
          <p className="dp-hero-location">Alameda, California</p>
          <h1 id="dp-hero-heading" className="dp-hero-headline dp-display">
            Artisan Donuts,<br />Made with Love
          </h1>
          <p className="dp-hero-tagline dp-script">Merci Beaucoup</p>
          <p className="dp-hero-body">
            Hand-crafted gourmet donuts baked fresh every morning.
            Gluten-free and vegan options. Open Tuesday–Sunday.
          </p>
          <div className="dp-hero-cta">
            <button className="dp-btn-primary" onClick={() => setPage("menu")}>
              View the Menu
            </button>
            <a href="https://www.ezcater.com/catering/pvt/donut-petit-3"
              target="_blank" rel="noopener noreferrer"
              className="dp-btn-outline">
              Order Catering
            </a>
          </div>
        </div>
        <div className="dp-hero-photo">
          <img src={IMG.mosaic1} alt="Donut Petit hand-tiled entry mosaic wall"
            loading="eager" fetchpriority="high" />
        </div>
      </section>

      {/* ── QUICK-INFO — hours, location, phone, CTAs ───────────────── */}
      <QuickInfo />

      {/* ── FEATURE BAR ─────────────────────────────────────────────── */}
      <div className="dp-feature-bar" role="list" aria-label="What we offer">
        <div className="dp-feature-bar-inner">
          {[
            { icon: "🍩", text: "Classic & Specialty Donuts" },
            { icon: "🥪", text: "Donut Sandwiches" },
            { icon: "☕", text: "Cafe Jolie Coffee" },
            { icon: "🌿", text: "Vegan & GF Options" },
          ].map(f => (
            <div className="dp-feature-item" key={f.text} role="listitem">
              <span className="dp-feature-icon" aria-hidden="true">{f.icon}</span>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── PRODUCTS SPLIT ──────────────────────────────────────────── */}
      <section aria-labelledby="products-heading"
        style={{ background: "var(--dp-porcelain)" }}>
        <div className="dp-section">
          <div className="dp-split">
            <div className="dp-split-text">
              <span className="dp-eyebrow">Baked Fresh Daily</span>
              <h2 id="products-heading" className="dp-split-headline dp-display">
                Gourmet Donuts,<br />Every Morning
              </h2>
              <p className="dp-split-body">
                From classic glazed to seasonal specials, each donut is hand-crafted in small batches
                using quality ingredients. The sourdough Donut Monsieur and Donut Madame sandwiches
                are fan favorites — come early, they sell out.
              </p>
              <ul className="dp-checklist">
                {[
                  { title: "Classic & Specialty Donuts", sub: "Glazed, chocolate, pistachio, strawberry, lavender and more" },
                  { title: "Donut Sandwiches",           sub: "Donut Monsieur & Donut Madame — the reason regulars set alarms" },
                  { title: "Specialty Coffee",            sub: "Cafe Jolie espresso drinks, crafted to pair with your donut" },
                ].map(item => (
                  <li key={item.title}>
                    <IconCheck size={18} style={{ color: "var(--dp-blue-deep)", flexShrink: 0, marginTop: 2 }} />
                    <span>
                      <strong>{item.title}</strong>
                      {item.sub}
                    </span>
                  </li>
                ))}
              </ul>
              <button className="dp-btn-primary" onClick={() => setPage("menu")}>
                Browse the Full Menu →
              </button>
            </div>

            <div className="dp-split-visual">
              <div className="dp-photo-cluster">
                <img src={IMG.donut1} alt="Cinnamon sugar donuts" loading="lazy" />
                <div className="dp-cluster-row">
                  <img src={IMG.donut2} alt="Filled donuts with powdered sugar" loading="lazy" />
                </div>
                <div className="dp-cluster-row">
                  <img src={IMG.donut3} alt="Donut sandwiches" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── GARLAND ─────────────────────────────────────────────────── */}
      <div className="dp-garland" aria-hidden="true">
        <SignatureMark size={20} className="dp-garland-mark" />
        <SignatureMark size={20} className="dp-garland-mark" />
        <SignatureMark size={20} className="dp-garland-mark" />
      </div>

      {/* ── BRAND QUOTE ─────────────────────────────────────────────── */}
      <section className="dp-quote-section" aria-label="Brand quote">
        <p className="dp-quote-script">Made with love</p>
        <p className="dp-quote-sub dp-display">Merci Beaucoup</p>
        <p className="dp-quote-body">
          Every box of Donut Petit donuts goes out the door with this printed inside the lid —
          because every single one was made that way.
        </p>
      </section>

      {/* ── OUR STORY mosaic strip ───────────────────────────────────── */}
      <section className="dp-mosaic-section" aria-labelledby="story-heading">
        <img src={IMG.mosaic1} alt="Hand-tiled mosaic entry wall at Donut Petit" loading="lazy" />
        <div className="dp-mosaic-content">
          <p className="dp-script"
            style={{ fontSize: "clamp(1.375rem, 4vw, 2.25rem)", color: "var(--dp-blue)", marginBottom: 12 }}>
            Our Story
          </p>
          <h2 id="story-heading" className="dp-display"
            style={{ fontSize: "clamp(1.625rem, 4vw, 2.75rem)", color: "#fff", marginBottom: 14, lineHeight: 1.15 }}>
            Boutique Patisserie in the Heart of Alameda
          </h2>
          <p style={{ color: "rgba(255,255,255,0.8)", lineHeight: 1.7, fontSize: "0.9375rem" }}>
            An offshoot of Cafe Jolie, Donut Petit was born from a love of French patisserie
            tradition and the belief that a donut can be a work of art. Our hand-tiled entry wall
            says it all — crafted with the same care as every donut we bake.
          </p>
        </div>
      </section>

      {/* ── FARMER'S MARKETS ────────────────────────────────────────── */}
      <section className="dp-markets-section" aria-labelledby="markets-heading">
        <div className="dp-markets-inner">
          <div className="dp-section-heading" style={{ margin: "0 auto var(--dp-sp8)" }}>
            <span className="dp-eyebrow">Find Us</span>
            <h2 id="markets-heading" className="dp-display"
              style={{ color: "#fff", fontSize: "clamp(1.75rem, 4vw, 2.75rem)", margin: "10px 0 10px" }}>
              Farmer's Markets & Pop-Ups
            </h2>
            <p style={{ color: "rgba(244,246,246,0.65)", fontSize: "0.9375rem" }}>
              We travel. Find Donut Petit at these local markets across the East Bay —
              usually Fridays through Sundays.
            </p>
          </div>
          <div className="dp-markets-grid">
            {[
              { name: "Old Oakland", day: "Fridays",    emoji: "🌆" },
              { name: "Grand Lake",  day: "Saturdays",  emoji: "🌳" },
              { name: "San Ramon",   day: "Saturdays",  emoji: "🏡" },
              { name: "Prescott",    day: "Sundays",    emoji: "☀️" },
              { name: "Southshore",  day: "Pop-Up",     emoji: "🎪" },
            ].map(m => (
              <div className="dp-market-card" key={m.name}>
                <div style={{ fontSize: "1.375rem" }} aria-hidden="true">{m.emoji}</div>
                <p className="dp-market-card-name dp-display">{m.name}</p>
                <p className="dp-market-card-day">{m.day}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOURS & LOCATION (full) ──────────────────────────────────── */}
      <section aria-labelledby="hours-heading"
        style={{ background: "var(--dp-porcelain)" }}>
        <div className="dp-section">
          <div className="dp-section-heading">
            <span className="dp-eyebrow">Visit Us</span>
            <h2 id="hours-heading" className="dp-display">Hours & Location</h2>
            <p>We sell out early most days — come before noon for the best selection.</p>
          </div>
          <div className="dp-hours-grid">
            {/* Hours card */}
            <div className="dp-hours-card">
              <div className="dp-hours-card-title">
                <IconCal size={18} style={{ color: "var(--dp-gold)" }} />
                Store Hours
              </div>
              {(() => {
                const { today } = getTodayStatus();
                return HOURS.map(({ day, time }) => (
                  <div
                    className={`dp-hours-row${day === today ? " dp-hours-row-today" : ""}`}
                    key={day}
                  >
                    <span>{day}{day === today ? " (today)" : ""}</span>
                    {time
                      ? <span className="dp-hours-time">{time}</span>
                      : <span className="dp-hours-closed">Closed</span>
                    }
                  </div>
                ));
              })()}

              <p className="dp-hours-note">
                <span aria-hidden="true">⚠️</span>
                Hours end early when we sell out. We recommend coming before 11 AM!
              </p>
            </div>

            {/* Location card */}
            <div className="dp-location-card">
              <div className="dp-hours-card-title">
                <IconPin size={18} style={{ color: "var(--dp-gold)" }} />
                Find Us
              </div>
              <p className="dp-location-name dp-display">Donut Petit</p>
              <p className="dp-location-addr">711 Santa Clara Ave<br />Alameda, CA 94501</p>
              <a className="dp-location-phone" href="tel:+15107478817">
                <IconPhone size={18} />
                (510) 747-8817
              </a>
              <div className="dp-location-actions">
                <a href="https://maps.google.com/?q=711+Santa+Clara+Ave,+Alameda,+CA+94501"
                  target="_blank" rel="noopener noreferrer"
                  className="dp-btn-outline">
                  Get Directions
                </a>
                <a href="https://www.ezcater.com/catering/pvt/donut-petit-3"
                  target="_blank" rel="noopener noreferrer"
                  className="dp-btn-gold">
                  Order Catering
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CATERING BANNER ─────────────────────────────────────────── */}
      <section aria-label="Catering" style={{ background: "var(--dp-porcelain)" }}>
        <div className="dp-section" style={{ paddingTop: 0 }}>
          <div className="dp-catering-banner">
            <div>
              <span className="dp-eyebrow" style={{ marginBottom: 8, display: "block" }}>
                Catering & Events
              </span>
              <h2>Donuts for Your Next Event</h2>
              <p>
                Donut walls, catering boxes, corporate breakfast — beautifully presented.
                Order through ezCater or call us directly.
              </p>
            </div>
            <a href="https://www.ezcater.com/catering/pvt/donut-petit-3"
              target="_blank" rel="noopener noreferrer"
              className="dp-btn-gold">
              Order on ezCater →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   MENU PAGE
   ═══════════════════════════════════════════════════════════════════════════ */
function DPMenuPage() {
  const [activeCategory, setActiveCategory] = React.useState("classic");

  const scrollToCategory = (id) => {
    setActiveCategory(id);
    const el = document.getElementById(`dp-cat-${id}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <div className="dp-menu-hero">
        <div className="dp-menu-hero-inner">
          <span className="dp-eyebrow" style={{ marginBottom: 10, display: "block" }}>The Menu</span>
          <h1 className="dp-display">Everything we make,<br />every morning.</h1>
          <p style={{ marginTop: 12 }}>
            All items baked fresh, available while supplies last. Come early —
            most days we sell out before 1 PM.
          </p>
        </div>
      </div>

      <div className="dp-category-tabs" role="navigation" aria-label="Menu categories">
        <div className="dp-category-tabs-inner">
          {MENU_DATA.map(cat => (
            <button key={cat.id}
              className={`dp-tab-btn${activeCategory === cat.id ? " dp-tab-active" : ""}`}
              onClick={() => scrollToCategory(cat.id)}
              aria-current={activeCategory === cat.id ? "true" : undefined}>
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="dp-menu-layout">
        <aside className="dp-menu-sidebar" aria-label="Menu navigation">
          <p className="dp-sidebar-label">Menu</p>
          <ul className="dp-sidebar-nav" role="list">
            {MENU_DATA.map(cat => (
              <li key={cat.id} className={activeCategory === cat.id ? "dp-sidebar-active" : ""}>
                <button onClick={() => scrollToCategory(cat.id)}>{cat.heading}</button>
              </li>
            ))}
          </ul>
          <div className="dp-sidebar-cta">
            <span className="dp-eyebrow" style={{ marginBottom: 6, display: "block" }}>Need More?</span>
            <p>Catering boxes, donut walls, corporate breakfast.</p>
            <a href="https://www.ezcater.com/catering/pvt/donut-petit-3"
              target="_blank" rel="noopener noreferrer"
              className="dp-btn-gold" style={{ width: "100%", marginTop: 4 }}>
              Order Catering
            </a>
          </div>
        </aside>

        <main aria-label="Menu items">
          {MENU_DATA.map(cat => (
            <section key={cat.id} id={`dp-cat-${cat.id}`} className="dp-menu-section"
              aria-labelledby={`dp-h-${cat.id}`}>
              <div className="dp-menu-section-header">
                <h2 id={`dp-h-${cat.id}`} className="dp-display">{cat.heading}</h2>
                <p>{cat.desc}</p>
              </div>
              <div className="dp-card-grid">
                {cat.items.map(item => (
                  <article className="dp-card" key={item.name}>
                    {item.fav && (
                      <div className="dp-card-badge-fav" aria-label="Customer favourite">
                        <FavoriteHeart size={13} />
                        Favourite
                      </div>
                    )}
                    <div className="dp-card-img">
                      <img src={item.img} alt={item.name} loading="lazy" />
                    </div>
                    <div className="dp-card-body">
                      <h3 className="dp-card-name dp-display">{item.name}</h3>
                      <p className="dp-card-desc">{item.desc}</p>
                      <div className="dp-card-footer">
                        <span className="dp-card-price">{item.price}</span>
                        {item.tags?.length > 0 && (
                          <div className="dp-card-tags">
                            {item.tags.map(tag => (
                              <span key={tag}
                                className={`dp-tag dp-tag-${tag.replace(/\s+/g, "")}`}>
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </main>
      </div>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════════════════════════════════ */
function DPFooter({ setPage }) {
  return (
    <footer className="dp-footer">
      <div className="dp-footer-inner">
        <div>
          <div className="dp-footer-brand-logo">
            <img src={IMG.logo} alt="Donut Petit" width="32" height="32" />
            <span className="dp-footer-brand-name">Donut Petit</span>
          </div>
          <p className="dp-footer-tagline">
            Artisan donuts, baked fresh every morning in Alameda, CA.
            An offshoot of Cafe Jolie.
          </p>
        </div>
        <div className="dp-footer-col">
          <h4>Explore</h4>
          <ul>
            <li><button onClick={() => setPage("home")}>Home</button></li>
            <li><button onClick={() => setPage("menu")}>Menu</button></li>
            <li>
              <a href="https://maps.google.com/?q=711+Santa+Clara+Ave,+Alameda,+CA"
                target="_blank" rel="noopener noreferrer">
                Locations
              </a>
            </li>
          </ul>
        </div>
        <div className="dp-footer-col">
          <h4>Visit</h4>
          <ul>
            <li><span>711 Santa Clara Ave</span></li>
            <li><span>Alameda, CA 94501</span></li>
            <li><a href="tel:+15107478817">(510) 747-8817</a></li>
            <li>
              <a href="https://www.ezcater.com/catering/pvt/donut-petit-3"
                target="_blank" rel="noopener noreferrer">
                Order Catering →
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="dp-footer-bottom">
        <p className="dp-footer-copy">© 2025 Donut Petit. All rights reserved.</p>
        <p className="dp-footer-copy">
          Design preview by{" "}
          <a href="https://ahtomic.com"
            style={{ color: "rgba(138,216,245,0.55)", textDecoration: "none" }}>
            Ahtomic Studio
          </a>
        </p>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   MAIN EXPORT
   ═══════════════════════════════════════════════════════════════════════════ */
export function DonutPetitPreview() {
  const [page, setPage] = React.useState("home");

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [page]);

  React.useEffect(() => {
    document.title = page === "menu"
      ? "Menu — Donut Petit · Artisan Donuts in Alameda"
      : "Donut Petit — Artisan Donuts in Alameda, CA";
    return () => { document.title = "Ahtomic Studio — Websites and apps, built properly"; };
  }, [page]);

  return (
    <div className="dp-preview">
      <div className="dp-preview-banner" role="banner">
        <strong>Design Preview</strong>{" "}
        <span>— Donut Petit website concept by Ahtomic Studio</span>
      </div>
      <DPNav page={page} setPage={setPage} />
      {page === "home" ? <DPHomePage setPage={setPage} /> : <DPMenuPage />}
      <DPFooter setPage={setPage} />
    </div>
  );
}

export default DonutPetitPreview;
