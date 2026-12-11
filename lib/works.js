// Page lists from the two source PDFs + composed cover images per service tier.

function pages(dir, count) {
  return Array.from({ length: count }, (_, i) => {
    const n = String(i + 1).padStart(2, "0");
    return {
      full: `/works/${dir}/page-${n}.jpg`,
      thumb: `/works/${dir}_thumb/page-${n}.jpg`,
    };
  });
}

const basicPages = pages("basic", 48);
const premiumPages = pages("premium", 59);

// In the premium PDF, pages 49–59 are the photorealistic room renders;
// pages 1–48 are technical drawings (plans, elevations, schedules, nodes).
// The "Візуалізація" package shows ONLY the renders — no drawings.
const premiumRenders = premiumPages.slice(48);

function cover(name) {
  return {
    full: `/works/covers/${name}.jpg`,
    thumb: `/works/covers/${name}_thumb.jpg`,
  };
}

// Three service tiers shown as example cards on the home page.
export const WORKS = {
  drawings: {
    key: "drawings",
    cover: cover("drawings"),
    images: basicPages,
  },
  visual: {
    key: "visual",
    cover: cover("visual"),
    images: premiumRenders,
  },
  premium: {
    key: "premium",
    cover: cover("premium"),
    // Premium = drawings + visualization, so its gallery is both sets.
    images: [...basicPages, ...premiumPages],
  },
};

export const TIER_ORDER = ["drawings", "visual", "premium"];

// ---- Pricing --------------------------------------------------------------
// Area brackets are inclusive of the upper bound (≤50, 51–150, 151+).
const TIERS = {
  drawings: [
    { max: 50, price: 500 },
    { max: 150, price: 400 },
    { max: Infinity, price: 350 },
  ],
  visual: [
    { max: 50, price: 500 },
    { max: 150, price: 400 },
    { max: Infinity, price: 350 },
  ],
  premium: [
    { max: 50, price: 1000 },
    { max: 150, price: 800 },
    { max: Infinity, price: 700 },
  ],
};

export const COMMERCIAL_ADD = 50; // грн/м² surcharge for commercial spaces
export const SUPERVISION_MULT = 1.1; // +10% for author supervision

// Price range per tier, for display on the cards.
export const PRICE_RANGE = {
  drawings: "350–500",
  visual: "350–500",
  premium: "700–1000",
};

export function perM2(type, area) {
  const t = TIERS[type];
  if (!t) return 0;
  const bracket = t.find((b) => area <= b.max);
  return bracket ? bracket.price : 0;
}

export function calcTotal({ type, area, purpose, supervision }) {
  const a = parseFloat(String(area).replace(",", ".")) || 0;
  let p = perM2(type, a);
  if (!p || a <= 0) return 0;
  if (purpose === "commercial") p += COMMERCIAL_ADD;
  let total = p * a;
  if (supervision) total *= SUPERVISION_MULT;
  return Math.round(total);
}
