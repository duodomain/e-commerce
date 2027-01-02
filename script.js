/* ==========================================================================
   KURO — storefront script
   Catalog, wishlist, shopping bag, quick view and checkout.
   Drawers and modals go through one layer manager (see "Layers" below).
   ========================================================================== */

// --- Currency Formatter (INR) ---
const formatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

// --- 20 Curated Leather Goods Products across 4 Categories ---
const products = [
  // TRAVEL (5)
  {
    id: 1,
    name: "The Weekender",
    category: "travel",
    price: 12500,
    featured: true,
    tag: "ICON",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",
    description:
      "37L single-hide overnight bag. Solid Moradabad brass hardware.",
    variants: [
      { id: "w-tan", label: "Saddle Tan", stock: 3, color: "#B68A5A" },
      { id: "w-black", label: "Obsidian", stock: 0, color: "#141414" },
    ],
    specs: {
      weight: "1.4 kg",
      dimensions: "50 x 30 x 25 cm",
      material: "2mm Veg-Tan Cowhide",
    },
  },
  {
    id: 11,
    name: "Cabin Duffle 45L",
    category: "travel",
    price: 14800,
    featured: true,
    tag: "LIMITED",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85",
    description:
      "Overhead-cabin compliant 45L holdall with reinforced brass studs.",
    variants: [
      { id: "cd-espresso", label: "Espresso", stock: 4, color: "#3B281E" },
      { id: "cd-black", label: "Obsidian", stock: 2, color: "#141414" },
    ],
    specs: {
      weight: "1.7 kg",
      dimensions: "54 x 32 x 26 cm",
      material: "Full-Grain Cowhide",
    },
  },
  {
    id: 12,
    name: "Garment Carrier",
    category: "travel",
    price: 11200,
    featured: true,
    tag: "NEW",
    image:
      "https://images.unsplash.com/photo-1473188588951-666fce8e7c68?auto=format&fit=crop&w=900&q=85",
    description:
      "Tri-fold tailored suit carrier with internal brass hanger hook.",
    variants: [
      { id: "gc-black", label: "Obsidian", stock: 5, color: "#141414" },
      { id: "gc-cognac", label: "Cognac", stock: 3, color: "#8F532E" },
    ],
    specs: {
      weight: "1.3 kg",
      dimensions: "56 x 40 x 10 cm",
      material: "Supple Pull-Up Hide",
    },
  },
  {
    id: 13,
    name: "Leather Dopp Kit",
    category: "travel",
    price: 3400,
    featured: false,
    tag: "",
    image:
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=900&q=85",
    description:
      "Water-resistant waxed cotton lining. Wide YKK Excella brass zip.",
    variants: [
      { id: "dk-tan", label: "Saddle Tan", stock: 9, color: "#B68A5A" },
      { id: "dk-black", label: "Obsidian", stock: 11, color: "#141414" },
    ],
    specs: {
      weight: "260 g",
      dimensions: "24 x 13 x 11 cm",
      material: "Full-Grain Cowhide",
    },
  },
  {
    id: 14,
    name: "Luggage Tag Set",
    category: "travel",
    price: 1100,
    featured: false,
    tag: "",
    image:
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=900&q=85",
    description:
      "Pair of privacy-flap leather luggage tags with solid brass buckles.",
    variants: [
      { id: "lt-natural", label: "Natural", stock: 22, color: "#E2CEAE" },
      { id: "lt-black", label: "Obsidian", stock: 18, color: "#141414" },
    ],
    specs: {
      weight: "65 g",
      dimensions: "11 x 6.5 cm",
      material: "Veg-Tan Leather",
    },
  },

  // BAGS & TOTES (5)
  {
    id: 2,
    name: "Commuter Tote",
    category: "bags",
    price: 4800,
    featured: true,
    tag: "ICON",
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85",
    description:
      "Unlined architectural tote. Fits a 14-inch laptop and daily essentials.",
    variants: [
      { id: "ct-natural", label: "Natural", stock: 8, color: "#E6D5B8" },
      { id: "ct-dark", label: "Dark Brown", stock: 5, color: "#4A3728" },
    ],
    specs: {
      weight: "0.6 kg",
      dimensions: "40 x 35 x 12 cm",
      material: "Veg-Tan Leather",
    },
  },
  {
    id: 15,
    name: "Architect Briefcase",
    category: "bags",
    price: 9400,
    featured: true,
    tag: "NEW",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",
    description: "Structured gusset briefcase with detachable shoulder strap.",
    variants: [
      { id: "ab-black", label: "Obsidian", stock: 6, color: "#141414" },
      { id: "ab-espresso", label: "Espresso", stock: 4, color: "#3B281E" },
    ],
    specs: {
      weight: "1.1 kg",
      dimensions: "41 x 30 x 10 cm",
      material: "Bridle Cowhide",
    },
  },
  {
    id: 7,
    name: "Sling Bag",
    category: "bags",
    price: 2800,
    featured: false,
    tag: "",
    image:
      "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=900&q=85",
    description: "3L sculpted crossbody carry with quick-release brass clasp.",
    variants: [
      { id: "sb-olive", label: "Olive", stock: 4, color: "#556B2F" },
      { id: "sb-black", label: "Obsidian", stock: 7, color: "#141414" },
    ],
    specs: {
      weight: "0.3 kg",
      dimensions: "25 x 15 x 8 cm",
      material: "Waxed Canvas & Hide",
    },
  },
  {
    id: 16,
    name: "Mini Bucket Bag",
    category: "bags",
    price: 5200,
    featured: false,
    tag: "NEW",
    image:
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=900&q=85",
    description:
      "Drawstring single-panel bucket silhouette with hand-painted edges.",
    variants: [
      { id: "mb-tan", label: "Saddle Tan", stock: 6, color: "#B68A5A" },
      { id: "mb-oxblood", label: "Oxblood", stock: 3, color: "#4A151B" },
    ],
    specs: {
      weight: "0.45 kg",
      dimensions: "22 x 24 x 14 cm",
      material: "Supple Calfskin",
    },
  },
  {
    id: 17,
    name: "Messenger Satchel",
    category: "bags",
    price: 7600,
    featured: false,
    tag: "",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85",
    description:
      "Classic flap-over courier satchel with twin solid brass buckles.",
    variants: [
      { id: "ms-cognac", label: "Cognac", stock: 5, color: "#8F532E" },
      { id: "ms-black", label: "Obsidian", stock: 4, color: "#141414" },
    ],
    specs: {
      weight: "0.95 kg",
      dimensions: "38 x 28 x 11 cm",
      material: "Full-Grain Cowhide",
    },
  },

  // SMALL GOODS (5)
  {
    id: 6,
    name: "Card Wallet",
    category: "small-goods",
    price: 650,
    featured: false,
    tag: "ICON",
    image:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85",
    description: "3 slots. Holds 6 cards and folded notes. 4mm slim profile.",
    variants: [
      { id: "cw-tan", label: "Saddle Tan", stock: 30, color: "#C19A6B" },
      { id: "cw-black", label: "Obsidian", stock: 25, color: "#141414" },
    ],
    specs: {
      weight: "25 g",
      dimensions: "10 x 7 cm",
      material: "Veg-Tan Leather",
    },
  },
  {
    id: 18,
    name: "Bifold Billfold",
    category: "small-goods",
    price: 1850,
    featured: false,
    tag: "",
    image:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85",
    description:
      "6 card slots and full-length INR currency divider. Hand-burnished.",
    variants: [
      { id: "bb-espresso", label: "Espresso", stock: 16, color: "#3B281E" },
      { id: "bb-black", label: "Obsidian", stock: 19, color: "#141414" },
    ],
    specs: {
      weight: "55 g",
      dimensions: "11.5 x 9 cm",
      material: "Full-Grain Cowhide",
    },
  },
  {
    id: 9,
    name: "Passport Cover",
    category: "small-goods",
    price: 900,
    featured: true,
    tag: "",
    image:
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=900&q=85",
    description: "Fits standard passport with two boarding-pass slip pockets.",
    variants: [
      { id: "pc-tan", label: "Saddle Tan", stock: 18, color: "#C19A6B" },
      { id: "pc-navy", label: "Midnight Navy", stock: 0, color: "#14213D" },
    ],
    specs: {
      weight: "55 g",
      dimensions: "14 x 10 cm",
      material: "Veg-Tan Leather",
    },
  },
  {
    id: 4,
    name: "Key Organizer",
    category: "small-goods",
    price: 850,
    featured: false,
    tag: "",
    image:
      "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=900&q=85",
    description:
      "Holds up to 4 keys silently on a machined brass Chicago screw.",
    variants: [
      { id: "ko-black", label: "Obsidian", stock: 20, color: "#141414" },
      { id: "ko-tan", label: "Saddle Tan", stock: 0, color: "#C19A6B" },
    ],
    specs: {
      weight: "45 g",
      dimensions: "11 x 6 cm",
      material: "Full-Grain Cowhide",
    },
  },
  {
    id: 19,
    name: "Coin & Zip Pouch",
    category: "small-goods",
    price: 1400,
    featured: false,
    tag: "NEW",
    image:
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=900&q=85",
    description:
      "Compact zippered everyday pouch for coins, AirPods, and cards.",
    variants: [
      { id: "cz-oxblood", label: "Oxblood", stock: 14, color: "#4A151B" },
      { id: "cz-black", label: "Obsidian", stock: 12, color: "#141414" },
    ],
    specs: {
      weight: "60 g",
      dimensions: "12 x 8.5 cm",
      material: "Supple Calfskin",
    },
  },

  // DESK & TECH (5)
  {
    id: 5,
    name: "Laptop Folio",
    category: "desk-tech",
    price: 3200,
    featured: true,
    tag: "ICON",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",
    description: "Fits 13 to 15 inch laptops. Soft merino wool felt interior.",
    variants: [
      { id: "lf-grey", label: "Slate Grey", stock: 6, color: "#6E7073" },
      { id: "lf-black", label: "Obsidian", stock: 9, color: "#141414" },
    ],
    specs: {
      weight: "0.4 kg",
      dimensions: "38 x 27 cm",
      material: "Pull-Up Leather",
    },
  },
  {
    id: 3,
    name: "Document Sleeve",
    category: "desk-tech",
    price: 1200,
    featured: false,
    tag: "",
    image:
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=85",
    description:
      "A4 architectural portfolio. Single fold holds up to 30 sheets.",
    variants: [
      { id: "ds-tan", label: "Saddle Tan", stock: 15, color: "#C19A6B" },
    ],
    specs: {
      weight: "120 g",
      dimensions: "32 x 23 cm",
      material: "Chrome-Tan Leather",
    },
  },
  {
    id: 8,
    name: "Tech Pouch",
    category: "desk-tech",
    price: 1500,
    featured: true,
    tag: "",
    image:
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=900&q=85",
    description: "Structured organizer for cables, GaN chargers, and SSDs.",
    variants: [
      { id: "tp-black", label: "Obsidian", stock: 12, color: "#141414" },
    ],
    specs: {
      weight: "90 g",
      dimensions: "22 x 14 x 6 cm",
      material: "Full-Grain Cowhide",
    },
  },
  {
    id: 10,
    name: "Desk Mat",
    category: "desk-tech",
    price: 2200,
    featured: false,
    tag: "LIMITED",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=85",
    description:
      "80 x 40 cm, 3mm thick full-grain leather writing & workspace mat.",
    variants: [
      { id: "dm-natural", label: "Natural", stock: 7, color: "#E6D5B8" },
      { id: "dm-black", label: "Obsidian", stock: 10, color: "#141414" },
    ],
    specs: {
      weight: "0.8 kg",
      dimensions: "80 x 40 cm",
      material: "3mm Veg-Tan Hide",
    },
  },
  {
    id: 20,
    name: "Valet Catchall Tray",
    category: "desk-tech",
    price: 1650,
    featured: false,
    tag: "NEW",
    image:
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=85",
    description:
      "Pinched-corner brass-riveted leather tray for watches and keys.",
    variants: [
      { id: "vt-tan", label: "Saddle Tan", stock: 14, color: "#B68A5A" },
      { id: "vt-espresso", label: "Espresso", stock: 9, color: "#3B281E" },
    ],
    specs: {
      weight: "140 g",
      dimensions: "18 x 18 x 3 cm",
      material: "Veg-Tan Cowhide",
    },
  },
];

// --- State ---
let state = {
  activeCategory: "all",
  sortBy: "featured",
  searchQuery: "",
  cart: [],
  wishlist: [],
};

let useMemoryStorage = false;
let toastTimer = null;

// --- Navbar Scroll Behavior ---
const headerEl = document.getElementById("site-header");
const searchBarEl = document.getElementById("header-search-bar");
let scrollTicking = false;

function updateHeaderOnScroll() {
  const searchOpen = !searchBarEl.classList.contains("hidden");
  const solid = window.scrollY > 40 || searchOpen;
  headerEl.classList.toggle("nav-solid", solid);
  headerEl.classList.toggle("nav-transparent", !solid);
}
// Throttled to one update per frame
window.addEventListener(
  "scroll",
  () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      updateHeaderOnScroll();
      scrollTicking = false;
    });
  },
  { passive: true },
);

// Smoothly bring the catalog into view. With onlyIfAway it does nothing when the catalog
// is already at the top, which stops repeated scroll jumps while typing in the search box.
function scrollToCatalog(onlyIfAway = false) {
  const catalog = document.getElementById("catalog");
  if (onlyIfAway) {
    const top = catalog.getBoundingClientRect().top;
    if (top > -40 && top < 160) return;
  }
  catalog.scrollIntoView({ behavior: "smooth", block: "start" });
}

function toggleSearchDrawer(force) {
  const open =
    typeof force === "boolean"
      ? force
      : searchBarEl.classList.contains("hidden");
  searchBarEl.classList.toggle("hidden", !open);
  updateHeaderOnScroll();
  if (open) document.getElementById("global-search").focus();
}

function quickSearchTerm(term) {
  document.getElementById("global-search").value = term;
  document.getElementById("catalog-search").value = term;
  state.searchQuery = term;
  state.activeCategory = "all";
  updateCategoryTabsUI("all");
  renderProducts();
  toggleSearchDrawer(false);
  scrollToCatalog();
}

// --- Toast ---
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("opacity-0");
  toast.classList.add("opacity-100");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("opacity-100");
    toast.classList.add("opacity-0");
  }, 2800);
}

// --- Storage ---
function loadStorage() {
  try {
    const savedCart = localStorage.getItem("kuro_cart_v2");
    if (savedCart) state.cart = JSON.parse(savedCart);
    const savedWish = localStorage.getItem("kuro_wishlist_v2");
    if (savedWish) state.wishlist = JSON.parse(savedWish);
  } catch (e) {
    useMemoryStorage = true;
  }
}

function saveStorage() {
  if (useMemoryStorage) return;
  try {
    localStorage.setItem("kuro_cart_v2", JSON.stringify(state.cart));
    localStorage.setItem("kuro_wishlist_v2", JSON.stringify(state.wishlist));
  } catch (e) {
    useMemoryStorage = true;
  }
}

// --- Helpers ---
// Re-run a render function without losing the scroll position of a list
function keepScroll(id, fn) {
  const el = document.getElementById(id);
  const top = el.scrollTop;
  fn();
  el.scrollTop = top;
}

// Little "pop" on a badge or button
function bump(el) {
  if (!el) return;
  el.classList.remove("badge-bump");
  void el.offsetWidth;
  el.classList.add("badge-bump");
}

// Fade card images in; also a safety net so an image can never stay invisible
function markLoadedImages(root = document) {
  root.querySelectorAll("img.fade-img:not(.is-loaded)").forEach((img) => {
    if (img.complete && img.naturalWidth > 0) img.classList.add("is-loaded");
  });
}
document.addEventListener(
  "load",
  (e) => {
    if (e.target.tagName === "IMG") e.target.classList.add("is-loaded");
  },
  true,
);
document.addEventListener(
  "error",
  (e) => {
    const img = e.target;
    // the inline onerror swaps in a placeholder; if even that fails, show the alt box
    if (img.tagName === "IMG" && img.src.includes("placehold.co"))
      img.classList.add("is-loaded");
  },
  true,
);

// Give freshly rendered cards a staggered entrance
function staggerIn(container) {
  Array.from(container.children).forEach((el, i) => {
    el.style.setProperty("--i", Math.min(i, 10));
    el.classList.add("card-in");
  });
}

function formatPrice(amount) {
  return formatter.format(amount);
}

function getFallbackUrl(name) {
  return `https://placehold.co/800x1060/EFEFEF/444444?text=${encodeURIComponent(name)}`;
}

function getFilteredProducts() {
  let filtered = [...products];
  if (state.activeCategory !== "all") {
    filtered = filtered.filter((p) => p.category === state.activeCategory);
  }
  if (state.searchQuery.trim()) {
    const q = state.searchQuery.toLowerCase().trim();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.specs.material.toLowerCase().includes(q),
    );
  }
  switch (state.sortBy) {
    case "price-asc":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "name-asc":
      filtered.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "featured":
      filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
      break;
  }
  return filtered;
}

function getCartTotal() {
  return state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartCount() {
  return state.cart.reduce((sum, item) => sum + item.qty, 0);
}

// --- Reusable Luxury Product Card Renderer ---
function createProductCardHTML(p) {
  const isSaved = state.wishlist.includes(p.id);
  return `
    <article class="group flex flex-col">
      <div class="aspect-[3/4] w-full mb-4 overflow-hidden relative bg-white border border-lux-border/60">
        <img
          src="${p.image}"
          alt="${p.name} - ${p.description}"
          class="lux-zoom fade-img w-full h-full object-cover cursor-pointer"
          loading="lazy"
          decoding="async"
          onclick="openQuickView(${p.id})"
          onerror="this.onerror=null;this.src='${getFallbackUrl(p.name)}';"
        >
        ${p.tag ? `<span class="absolute top-3 left-3 bg-white/95 text-lux-ink text-[9px] uppercase tracking-[0.22em] px-2.5 py-1 font-medium">${p.tag}</span>` : ""}
        <button onclick="toggleWishlist(${p.id})" data-heart="${p.id}" aria-pressed="${isSaved}"
          class="heart-btn absolute top-2.5 right-2.5 w-9 h-9 bg-white/90 hover:bg-white flex items-center justify-center transition-colors"
          aria-label="${isSaved ? "Remove from wishlist" : "Save to wishlist"}">
          <svg class="w-4 h-4 fill-none text-lux-ink" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.4" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
          </svg>
        </button>
        <button onclick="openQuickView(${p.id})"
          class="absolute bottom-0 inset-x-0 h-11 bg-white/95 text-lux-ink text-[10px] uppercase tracking-[0.24em] font-medium opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-200 border-t border-lux-border min-h-[44px]"
          aria-label="Quick view ${p.name}">
          Quick View
        </button>
      </div>

      <div class="flex flex-col flex-1 text-left">
        <div class="flex items-start justify-between gap-2">
          <h3 class="font-editorial text-lg sm:text-xl text-lux-ink leading-snug cursor-pointer hover:underline underline-offset-4" onclick="openQuickView(${p.id})">${p.name}</h3>
          <p class="text-xs sm:text-sm font-medium text-lux-ink shrink-0 pt-0.5">${formatPrice(p.price)}</p>
        </div>
        <p class="text-xs text-lux-muted mt-1 mb-3 line-clamp-1">${p.description}</p>
        <div class="flex items-center gap-2 mt-auto pt-2.5 border-t border-lux-border/80">
          ${p.variants
            .map(
              (v) => `
            <span class="swatch ${v.stock === 0 ? "opacity-25" : ""}" style="background-color: ${v.color}" title="${v.label}${v.stock === 0 ? " (Sold out)" : ""}"></span>
          `,
            )
            .join("")}
          <span class="text-[10px] uppercase tracking-[0.14em] text-lux-muted ml-1">${p.specs.material.split(" ")[0]}</span>
        </div>
      </div>
    </article>
  `;
}

// --- Render Campaign Rows & Main Catalog ---
function renderCampaignChapters() {
  const travelIds = [1, 11, 12, 9];
  const commuteIds = [2, 15, 5, 8];

  const travelGrid = document.getElementById("chapter-travel-grid");
  const commuteGrid = document.getElementById("chapter-commute-grid");

  travelGrid.innerHTML = travelIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean)
    .map(createProductCardHTML)
    .join("");

  commuteGrid.innerHTML = commuteIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean)
    .map(createProductCardHTML)
    .join("");
}

let gridHeightTimer;
function renderProducts() {
  const grid = document.getElementById("product-grid");
  const emptyState = document.getElementById("empty-state");
  const countLabel = document.getElementById("catalog-count");
  const filtered = getFilteredProducts();

  countLabel.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "Creation" : "Creations"}`;

  // Hold the grid's height for a moment while it re-renders so the page doesn't jump
  grid.style.minHeight = grid.offsetHeight + "px";
  clearTimeout(gridHeightTimer);
  gridHeightTimer = setTimeout(() => {
    grid.style.minHeight = "";
  }, 450);

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  grid.innerHTML = filtered.map(createProductCardHTML).join("");
  staggerIn(grid);
  markLoadedImages(grid);
}

function refreshAllProductViews() {
  renderCampaignChapters();
  renderProducts();
  renderWishlistUI();
}

// --- Wishlist Logic ---
function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  const product = products.find((p) => p.id === productId);
  const adding = idx === -1;
  if (adding) {
    state.wishlist.push(productId);
    showToast(`Saved ${product.name} to wishlist`);
  } else {
    state.wishlist.splice(idx, 1);
    showToast(`Removed ${product.name} from wishlist`);
  }
  saveStorage();
  syncHearts(productId, adding); // update hearts in place: no grid re-render
  keepScroll("wishlist-items", renderWishlistUI);
  if (adding) bump(document.getElementById("wishlist-count"));
}

// Sync every heart button for one product (or all of them) with the wishlist
function syncHearts(productId, animate = false) {
  document.querySelectorAll("[data-heart]").forEach((btn) => {
    const id = Number(btn.dataset.heart);
    if (productId !== undefined && id !== productId) return;
    const saved = state.wishlist.includes(id);
    btn.setAttribute("aria-pressed", String(saved));
    btn.setAttribute(
      "aria-label",
      saved ? "Remove from wishlist" : "Save to wishlist",
    );
    if (animate && saved) {
      btn.classList.remove("pop");
      void btn.offsetWidth;
      btn.classList.add("pop");
    }
  });
}

function renderWishlistUI() {
  const badge = document.getElementById("wishlist-count");
  const container = document.getElementById("wishlist-items");

  if (state.wishlist.length > 0) {
    badge.textContent = state.wishlist.length;
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }

  if (state.wishlist.length === 0) {
    container.innerHTML = `
      <div class="flex flex-col items-center justify-center h-full text-center py-16">
        <p class="font-editorial text-2xl text-lux-ink mb-2">Your wishlist is empty</p>
        <p class="text-xs text-lux-muted mb-6">Tap the heart on any creation to save it here.</p>
        <button onclick="closeWishlist()" class="text-[11px] uppercase tracking-[0.22em] border-b border-lux-ink pb-1 min-h-[44px]">
          Explore Collection
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = state.wishlist
    .map((id) => {
      const p = products.find((item) => item.id === id);
      if (!p) return "";
      const firstAvail = p.variants.find((v) => v.stock > 0);
      return `
      <div class="flex gap-4 pb-6 border-b border-lux-border last:border-0">
        <div class="w-20 h-24 shrink-0 overflow-hidden bg-lux-soft">
          <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover" onerror="this.onerror=null;this.src='${getFallbackUrl(p.name)}';">
        </div>
        <div class="flex-1 min-w-0">
          <h4 class="font-editorial text-lg text-lux-ink truncate">${p.name}</h4>
          <p class="text-xs font-medium mt-1">${formatPrice(p.price)}</p>
          <div class="flex items-center gap-3 mt-3">
            ${
              firstAvail
                ? `
              <button onclick="moveWishlistToBag(${p.id}, '${firstAvail.id}')" class="text-[10px] uppercase tracking-[0.2em] bg-lux-dark text-white px-3.5 py-2 hover:bg-neutral-800">
                Move to Bag
              </button>
            `
                : `<span class="text-[10px] uppercase tracking-[0.18em] text-lux-muted">Sold Out</span>`
            }
            <button onclick="toggleWishlist(${p.id})" class="text-[10px] uppercase tracking-[0.18em] text-lux-muted hover:text-lux-ink">
              Remove
            </button>
          </div>
        </div>
      </div>
    `;
    })
    .join("");
}

function moveWishlistToBag(productId, variantId) {
  closeWishlist();
  addToCart(productId, variantId, 1, "");
}

// --- Cart UI ---
let lastCartCount = 0;
function renderCartUI() {
  keepScroll("cart-items", paintCart); // quantity changes no longer jump the list to the top
  const count = getCartCount();
  if (count > lastCartCount) bump(document.getElementById("cart-count"));
  lastCartCount = count;
}

function paintCart() {
  const countEl = document.getElementById("cart-count");
  const itemsEl = document.getElementById("cart-items");
  const footerEl = document.getElementById("cart-footer");
  const subtotalEl = document.getElementById("cart-subtotal");
  const shippingMsg = document.getElementById("shipping-msg");
  const shippingBar = document.getElementById("shipping-bar");

  const count = getCartCount();
  const total = getCartTotal();

  if (count > 0) {
    countEl.textContent = count;
    countEl.classList.remove("hidden");
  } else {
    countEl.classList.add("hidden");
  }

  const freeShipThreshold = 999;
  const progress = Math.min((total / freeShipThreshold) * 100, 100);
  shippingBar.style.width = `${progress}%`;

  if (total >= freeShipThreshold) {
    shippingMsg.textContent = "Complimentary shipping across India unlocked.";
  } else {
    shippingMsg.textContent = `Add ${formatPrice(freeShipThreshold - total)} more for complimentary shipping.`;
  }

  if (state.cart.length === 0) {
    footerEl.classList.add("hidden");
    itemsEl.innerHTML = `
      <div class="flex flex-col items-center justify-center h-full text-center py-16">
        <p class="font-editorial text-2xl text-lux-ink mb-2">Your bag is empty</p>
        <p class="text-xs text-lux-muted mb-6">Explore our single-hide leather pieces.</p>
        <button onclick="closeCart()" class="text-[11px] uppercase tracking-[0.22em] border-b border-lux-ink pb-1 min-h-[44px]">
          Continue Exploring
        </button>
      </div>
    `;
    return;
  }

  footerEl.classList.remove("hidden");
  subtotalEl.textContent = formatPrice(total);

  itemsEl.innerHTML = state.cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return `
      <div class="flex gap-4 pb-6 border-b border-lux-border last:border-0">
        <div class="w-20 h-24 shrink-0 overflow-hidden bg-lux-soft">
          <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover" onerror="this.onerror=null;this.src='${getFallbackUrl(product.name)}';">
        </div>
        <div class="flex-1 min-w-0">
          <h4 class="font-editorial text-lg text-lux-ink truncate">${product.name}</h4>
          <p class="text-[11px] uppercase tracking-[0.14em] text-lux-muted mt-0.5">${item.variantLabel}</p>
          ${item.monogram ? `<p class="text-[10px] uppercase tracking-[0.2em] text-lux-brass mt-1 font-medium">Monogram: ${item.monogram}</p>` : ""}
          <p class="text-xs font-medium mt-1.5">${formatPrice(item.price)}</p>

          <div class="flex items-center justify-between mt-3">
            <div class="flex items-center border border-lux-border">
              <button onclick="updateQty('${item.cartId}', -1)" class="w-8 h-8 flex items-center justify-center text-lux-muted hover:text-lux-ink" aria-label="Decrease quantity">
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-width="1.5" d="M5 12h14"/></svg>
              </button>
              <span class="w-8 text-center text-xs font-medium">${item.qty}</span>
              <button onclick="updateQty('${item.cartId}', 1)" class="w-8 h-8 flex items-center justify-center text-lux-muted hover:text-lux-ink" aria-label="Increase quantity">
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-width="1.5" d="M12 5v14M5 12h14"/></svg>
              </button>
            </div>
            <button onclick="removeFromCart('${item.cartId}')" class="text-[10px] uppercase tracking-[0.18em] text-lux-muted hover:text-lux-ink min-h-[36px] px-2">
              Remove
            </button>
          </div>
        </div>
      </div>
    `;
    })
    .join("");
}

// --- Filters & Search ---
function updateCategoryTabsUI(cat) {
  document.querySelectorAll(".cat-tab").forEach((btn) => {
    const isActive = btn.dataset.cat === cat;
    btn.setAttribute("aria-selected", isActive);
    btn.tabIndex = isActive ? 0 : -1;
    if (isActive) {
      btn.classList.add("text-lux-ink", "border-lux-ink");
      btn.classList.remove("text-lux-muted", "border-transparent");
    } else {
      btn.classList.remove("text-lux-ink", "border-lux-ink");
      btn.classList.add("text-lux-muted", "border-transparent");
    }
  });
}

function filterCategory(cat) {
  state.activeCategory = cat;
  updateCategoryTabsUI(cat);
  renderProducts();
}

function filterByNav(cat) {
  filterCategory(cat);
  scrollToCatalog();
}

function handleSort(val) {
  state.sortBy = val;
  renderProducts();
}

let searchTimeout;
function handleSearch(val, scrollOnEnter = false) {
  clearTimeout(searchTimeout);
  document.getElementById("global-search").value = val;
  document.getElementById("catalog-search").value = val;

  searchTimeout = setTimeout(() => {
    state.searchQuery = val;
    renderProducts();
    if (scrollOnEnter && val.trim().length > 2) {
      scrollToCatalog(true);
    }
  }, 200);
}

function resetFilters() {
  state.activeCategory = "all";
  state.searchQuery = "";
  state.sortBy = "featured";
  document.getElementById("global-search").value = "";
  document.getElementById("catalog-search").value = "";
  document.getElementById("sort-select").value = "featured";
  filterCategory("all");
}

// --- Cart Logic ---
function addToCart(productId, variantId, qty = 1, monogram = "") {
  const product = products.find((p) => p.id === productId);
  if (!product) return;
  const variant = product.variants.find((v) => v.id === variantId);
  if (!variant || variant.stock === 0) return;

  const cleanMono = monogram.trim().toUpperCase().slice(0, 3);
  const cartId = `${productId}-${variantId}-${cleanMono}`;
  const existing = state.cart.find((i) => i.cartId === cartId);

  if (existing) {
    const newQty = existing.qty + qty;
    if (newQty > variant.stock) {
      showToast(`Only ${variant.stock} available in ${variant.label}`);
      return;
    }
    existing.qty = newQty;
  } else {
    state.cart.push({
      cartId,
      productId,
      variantId,
      variantLabel: variant.label,
      monogram: cleanMono,
      price: product.price,
      qty,
    });
  }

  saveStorage();
  renderCartUI();
  showToast(`Added ${product.name} to bag`);
  openCart();
}

function updateQty(cartId, delta) {
  const item = state.cart.find((i) => i.cartId === cartId);
  if (!item) return;
  const product = products.find((p) => p.id === item.productId);
  const variant = product.variants.find((v) => v.id === item.variantId);
  const newQty = item.qty + delta;

  if (newQty <= 0) {
    removeFromCart(cartId);
    return;
  }
  if (newQty > variant.stock) {
    showToast(`Only ${variant.stock} available`);
    return;
  }

  item.qty = newQty;
  saveStorage();
  renderCartUI();
}

function removeFromCart(cartId) {
  state.cart = state.cart.filter((i) => i.cartId !== cartId);
  saveStorage();
  renderCartUI();
}

function clearCart() {
  state.cart = [];
  saveStorage();
  renderCartUI();
}

function buyNow(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;
  const availableVariant = product.variants.find((v) => v.stock > 0);
  if (!availableVariant) {
    showToast("This piece is currently sold out");
    return;
  }
  state.cart = [
    {
      cartId: `${productId}-${availableVariant.id}-`,
      productId,
      variantId: availableVariant.id,
      variantLabel: availableVariant.label,
      monogram: "",
      price: product.price,
      qty: 1,
    },
  ];
  saveStorage();
  renderCartUI();
  openCheckout();
}

// --- Quick View with Live Monogram Preview ---
function openQuickView(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const content = document.getElementById("quickview-content");
  const firstAvailable = product.variants.find((v) => v.stock > 0);
  window._qvSelectedVariant = firstAvailable ? firstAvailable.id : null;

  content.innerHTML = `
    <div class="aspect-[3/4] w-full mb-6 overflow-hidden bg-lux-soft">
      <img src="${product.image}" alt="${product.name}" class="fade-img w-full h-full object-cover" onerror="this.onerror=null;this.src='${getFallbackUrl(product.name)}';">
    </div>
    <p class="text-[10px] uppercase tracking-[0.25em] text-lux-muted mb-1">${product.category.replace("-", " ")}</p>
    <h3 class="font-editorial text-3xl text-lux-ink mb-2">${product.name}</h3>
    <p class="text-xs text-lux-muted leading-relaxed mb-4">${product.description}</p>
    <p class="font-editorial text-2xl text-lux-ink mb-6">${formatPrice(product.price)}</p>

    <!-- Variant Selector -->
    <div class="mb-6">
      <p class="text-[10px] uppercase tracking-[0.2em] text-lux-muted mb-3">Select Hide Finish</p>
      <div class="flex flex-wrap gap-2" id="qv-variants">
        ${product.variants
          .map(
            (v) => `
          <button onclick="selectQVVariant(this, '${v.id}', ${v.stock})"
            class="qv-var-btn h-10 px-4 text-xs border min-h-[44px] flex items-center gap-2
            ${v.stock === 0 ? "border-lux-border text-lux-muted opacity-45 cursor-not-allowed line-through" : "border-lux-border text-lux-ink hover:border-lux-dark"}
            ${firstAvailable && v.id === firstAvailable.id ? "border-lux-dark bg-lux-soft" : ""}"
            ${v.stock === 0 ? "disabled" : ""}>
            <span class="swatch" style="background-color: ${v.color}"></span>
            ${v.label}
          </button>
        `,
          )
          .join("")}
      </div>
    </div>

    <!-- Complimentary Hot-Stamp Monogramming -->
    <div class="mb-6 p-4 bg-lux-soft border border-lux-border">
      <div class="flex items-center justify-between mb-2">
        <label for="qv-monogram" class="text-[10px] uppercase tracking-[0.2em] text-lux-ink font-medium">Complimentary Monogram</label>
        <span class="text-[10px] text-lux-muted">Up to 3 initials</span>
      </div>
      <div class="flex items-center gap-3">
        <input type="text" id="qv-monogram" maxlength="3" placeholder="e.g. V.M"
          oninput="updateMonogramPreview(this.value)"
          class="flex-1 h-10 px-3 text-xs uppercase tracking-[0.25em] bg-white border border-lux-border focus:border-lux-dark focus:outline-none">
        <div id="monogram-badge" class="h-10 px-4 bg-[#2C2017] text-[#D4B483] font-editorial text-sm tracking-[0.28em] flex items-center justify-center min-w-[78px] border border-[#1E150F] shadow-inner select-none">
          KURO
        </div>
      </div>
    </div>

    <!-- Specs -->
    <div class="grid grid-cols-3 gap-4 text-xs border-t border-lux-border pt-5 mb-7">
      <div><span class="text-[10px] uppercase tracking-[0.15em] text-lux-muted block mb-1">Weight</span><span class="font-medium">${product.specs.weight}</span></div>
      <div><span class="text-[10px] uppercase tracking-[0.15em] text-lux-muted block mb-1">Size</span><span class="font-medium">${product.specs.dimensions}</span></div>
      <div><span class="text-[10px] uppercase tracking-[0.15em] text-lux-muted block mb-1">Hide</span><span class="font-medium">${product.specs.material.split(" ").slice(0, 2).join(" ")}</span></div>
    </div>

    <button id="qv-add-btn" onclick="handleQVAdd(${product.id})"
      class="w-full h-12 bg-lux-dark text-white text-[11px] uppercase tracking-[0.25em] font-medium hover:bg-neutral-800 transition-colors min-h-[48px] disabled:opacity-40 disabled:cursor-not-allowed"
      ${!firstAvailable ? "disabled" : ""}>
      ${firstAvailable ? "Add to Shopping Bag" : "Sold Out"}
    </button>
  `;

  openLayer("quickview");
  markLoadedImages(content);
}

function updateMonogramPreview(val) {
  const badge = document.getElementById("monogram-badge");
  const clean = val.trim().toUpperCase().slice(0, 3);
  badge.textContent = clean || "KURO";
}

function selectQVVariant(btn, variantId, stock) {
  if (stock === 0) return;
  document.querySelectorAll(".qv-var-btn").forEach((b) => {
    b.classList.remove("border-lux-dark", "bg-lux-soft");
    b.classList.add("border-lux-border");
  });
  btn.classList.add("border-lux-dark", "bg-lux-soft");
  btn.classList.remove("border-lux-border");
  window._qvSelectedVariant = variantId;
}

function handleQVAdd(productId) {
  if (!window._qvSelectedVariant) return;
  const monoInput = document.getElementById("qv-monogram");
  const mono = monoInput ? monoInput.value : "";
  addToCart(productId, window._qvSelectedVariant, 1, mono);
  closeQuickView();
}

// --- Layers: drawers & modals ---
// One manager for menu, quick view, wishlist, bag and checkout. It keeps a stack of open layers so:
//  - page scrolling stays locked until the LAST layer closes (it used to unlock while the bag was open),
//  - Escape and Tab always act on the top-most layer,
//  - focus returns to where the visitor was, and re-opening mid-close can't leave a layer stuck hidden.
const LAYERS = {
  menu: {
    id: "menu-overlay",
    focus: "menu-close-btn",
    out: ["-translate-x-full"],
    in: [],
    fallback: 'button[aria-label="Open Maison menu"]',
  },
  quickview: {
    id: "quickview-overlay",
    focus: "qv-close-btn",
    out: ["translate-x-full"],
    in: [],
    fallback: "",
  },
  wishlist: {
    id: "wishlist-overlay",
    focus: "wishlist-close-btn",
    out: ["translate-x-full"],
    in: [],
    fallback: "#wishlist-trigger",
  },
  cart: {
    id: "cart-overlay",
    focus: "cart-close-btn",
    out: ["translate-x-full"],
    in: [],
    fallback: "#cart-trigger",
  },
  checkout: {
    id: "checkout-overlay",
    focus: "co-name",
    out: ["scale-95", "opacity-0"],
    in: ["scale-100", "opacity-100"],
    fallback: "#cart-trigger",
  },
};
const layerStack = [];
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function isVisible(el) {
  return !!el && document.contains(el) && el.getClientRects().length > 0;
}

// Longest CSS transition on an element, in ms (0 when motion is reduced)
function transitionMs(el) {
  const raw = getComputedStyle(el).transitionDuration || "0s";
  return Math.max(
    0,
    ...raw
      .split(",")
      .map((s) => (parseFloat(s) || 0) * (/ms\s*$/.test(s) ? 1 : 1000)),
  );
}

function openLayer(name, opts = {}) {
  const cfg = LAYERS[name];
  const overlay = document.getElementById(cfg.id);
  const panel = overlay.querySelector(".drawer-panel");
  const backdrop = overlay.querySelector(".drawer-overlay");

  clearTimeout(cfg.timer);
  if (!layerStack.includes(name)) {
    cfg.returnFocus = opts.returnFocus || document.activeElement;
    layerStack.push(name);
  }
  toggleSearchDrawer(false);

  overlay.classList.remove("hidden");
  overlay.setAttribute("aria-hidden", "false");
  document.documentElement.classList.add("scroll-locked");

  void panel.offsetWidth; // flush styles so the slide-in animates
  backdrop.classList.remove("opacity-0");
  cfg.out.forEach((c) => panel.classList.remove(c));
  cfg.in.forEach((c) => panel.classList.add(c));

  const target = document.getElementById(cfg.focus);
  if (target) target.focus({ preventScroll: true });
}

function closeLayer(name) {
  const at = layerStack.indexOf(name);
  if (at === -1) return;
  const wasTop = at === layerStack.length - 1;
  layerStack.splice(at, 1);

  const cfg = LAYERS[name];
  const overlay = document.getElementById(cfg.id);
  const panel = overlay.querySelector(".drawer-panel");
  const backdrop = overlay.querySelector(".drawer-overlay");

  backdrop.classList.add("opacity-0");
  cfg.in.forEach((c) => panel.classList.remove(c));
  cfg.out.forEach((c) => panel.classList.add(c));
  overlay.setAttribute("aria-hidden", "true");

  if (wasTop) {
    const back = isVisible(cfg.returnFocus)
      ? cfg.returnFocus
      : cfg.fallback
        ? document.querySelector(cfg.fallback)
        : null;
    if (back && typeof back.focus === "function")
      back.focus({ preventScroll: true });
  }

  clearTimeout(cfg.timer);
  cfg.timer = setTimeout(
    () => {
      overlay.classList.add("hidden");
      if (!layerStack.length)
        document.documentElement.classList.remove("scroll-locked");
    },
    transitionMs(panel) + 30,
  );
}

// Keep Tab / Shift+Tab inside the top-most layer
function trapFocus(e) {
  const overlay = document.getElementById(
    LAYERS[layerStack[layerStack.length - 1]].id,
  );
  const panel = overlay.querySelector(".drawer-panel");
  const items = Array.from(panel.querySelectorAll(FOCUSABLE)).filter(isVisible);
  if (!items.length) {
    e.preventDefault();
    return;
  }
  const first = items[0];
  const last = items[items.length - 1];
  const active = document.activeElement;
  const inside = panel.contains(active);
  if (e.shiftKey && (active === first || !inside)) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && (active === last || !inside)) {
    e.preventDefault();
    first.focus();
  }
}

// Public API (these names are used by the onclick attributes in the HTML)
function openMenuDrawer() {
  openLayer("menu");
}
function closeMenuDrawer() {
  closeLayer("menu");
}
function closeQuickView() {
  closeLayer("quickview");
}
function openWishlist() {
  renderWishlistUI();
  openLayer("wishlist");
}
function closeWishlist() {
  closeLayer("wishlist");
}
function openCart() {
  renderCartUI();
  openLayer("cart");
}
function closeCart() {
  closeLayer("cart");
}

// --- Checkout Modal ---
let checkoutTimer = null;

function resetCheckoutBusy() {
  clearTimeout(checkoutTimer);
  const form = document.getElementById("checkout-form");
  const btn = form.querySelector('button[type="submit"]');
  form.dataset.busy = "";
  btn.disabled = false;
  btn.textContent = "Place Demo Order";
}

function openCheckout() {
  if (state.cart.length === 0) return;
  const form = document.getElementById("checkout-form");
  const success = document.getElementById("checkout-success");
  const fromCart = layerStack.includes("cart");
  const returnTo = fromCart
    ? document.getElementById("cart-trigger")
    : document.activeElement;

  resetCheckoutBusy();
  form.classList.remove("hidden");
  success.classList.add("hidden");
  form.reset();
  document.getElementById("checkout-total").textContent =
    formatPrice(getCartTotal());

  closeLayer("cart"); // the bag slides away as checkout fades in
  openLayer("checkout", { returnFocus: returnTo });
}

function closeCheckout() {
  resetCheckoutBusy();
  closeLayer("checkout");
}

function handleCheckoutSubmit(e) {
  e.preventDefault();
  const form = e.target;
  if (form.dataset.busy === "1") return; // ignore double-clicks

  const mobile = document.getElementById("co-mobile").value;
  const pin = document.getElementById("co-pin").value;
  if (!/^[0-9]{10}$/.test(mobile)) {
    showToast("Enter a valid 10-digit mobile number");
    return;
  }
  if (!/^[0-9]{6}$/.test(pin)) {
    showToast("Enter a valid 6-digit PIN code");
    return;
  }

  const btn = form.querySelector('button[type="submit"]');
  form.dataset.busy = "1";
  btn.disabled = true;
  btn.textContent = "Placing order…";

  checkoutTimer = setTimeout(() => {
    resetCheckoutBusy();
    form.classList.add("hidden");
    clearCart(); // the bag empties as soon as the order is placed
    const success = document.getElementById("checkout-success");
    success.classList.remove("hidden");
    const back = success.querySelector("button");
    if (back) back.focus({ preventScroll: true });
  }, 700);
}

// --- Newsletter ---
function handleNewsletter(e) {
  e.preventDefault();
  showToast("Subscribed to KURO Private Dispatch");
  e.target.reset();
}

// --- Keyboard: Escape closes the top layer, Tab stays inside it ---
const layerClosers = {
  menu: closeMenuDrawer,
  quickview: closeQuickView,
  wishlist: closeWishlist,
  cart: closeCart,
  checkout: closeCheckout,
};

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const top = layerStack[layerStack.length - 1];
    if (top) {
      layerClosers[top]();
    } else if (!searchBarEl.classList.contains("hidden")) {
      toggleSearchDrawer(false);
      const trigger = document.querySelector(
        'button[aria-label="Search creations"]',
      );
      if (trigger) trigger.focus({ preventScroll: true });
    }
    return;
  }
  if (e.key === "Tab" && layerStack.length) trapFocus(e);
});

// Category tabs: arrow keys / Home / End move between tabs
function initCategoryTabs() {
  const list = document.querySelector('[role="tablist"]');
  list.addEventListener("keydown", (e) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
    const tabs = Array.from(list.querySelectorAll(".cat-tab"));
    let i = tabs.indexOf(document.activeElement);
    if (i === -1) return;
    e.preventDefault();
    if (e.key === "ArrowRight") i = (i + 1) % tabs.length;
    if (e.key === "ArrowLeft") i = (i - 1 + tabs.length) % tabs.length;
    if (e.key === "Home") i = 0;
    if (e.key === "End") i = tabs.length - 1;
    tabs[i].focus();
    tabs[i].click();
  });
}

// Checkout: digits only in mobile / PIN
function initCheckoutInputs() {
  const fields = {
    "co-mobile": (digits) => digits.slice(-10), // "+91 98765 43210" -> 9876543210
    "co-pin": (digits) => digits.slice(0, 6),
  };
  Object.entries(fields).forEach(([id, normalise]) => {
    const el = document.getElementById(id);
    el.addEventListener("input", () => {
      const clean = el.value.replace(/\D/g, "");
      if (clean !== el.value) el.value = clean;
    });
    // maxlength would chop pasted text like "+91 98765 43210" before it could be cleaned
    el.addEventListener("paste", (e) => {
      e.preventDefault();
      const text = (e.clipboardData || window.clipboardData).getData("text");
      el.value = normalise(text.replace(/\D/g, ""));
    });
  });
}

// Sections fade up as they scroll into view (skipped for reduced-motion users)
function initReveal() {
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.04, rootMargin: "0px 0px -6% 0px" },
  );
  document
    .querySelectorAll("#main-content > section:not(:first-child)")
    .forEach((section) => {
      section.classList.add("reveal");
      io.observe(section);
    });
}

// Keep the bag and wishlist in sync when the site is open in two tabs
window.addEventListener("storage", (e) => {
  if (e.key !== "kuro_cart_v2" && e.key !== "kuro_wishlist_v2") return;
  loadStorage();
  lastCartCount = getCartCount();
  renderCartUI();
  syncHearts();
  renderWishlistUI();
});

// --- Init ---
loadStorage();
lastCartCount = getCartCount();
refreshAllProductViews();
renderCartUI();
updateCategoryTabsUI(state.activeCategory);
updateHeaderOnScroll();
initCategoryTabs();
initCheckoutInputs();
initReveal();
markLoadedImages();
setTimeout(() => markLoadedImages(), 2500); // safety net for slow networks
