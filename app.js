/* =========================================================
   CONFIGURACIÓN Y CONSTANTES
   ========================================================= */
const SHEET_URL = "/api/productos";
const WHATSAPP_NUMBER = "593961323817";
const CART_STORAGE_KEY = "elitepc_cart_v1";

const WA_ICON_SVG = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.86 11.86 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.84 9.84 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.9 9.88Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"/></svg>`;

const CAT_ICONS = {
  gpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="8" cy="12" r="2.5"/><circle cx="15" cy="12" r="2.5"/></svg>`,
  cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M15 9h4M18 9h4M18 15h4"/></svg>`,
  mobo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="6" height="6" rx="1"/><path d="M16 7v5M18 7v5M7 16h10M7 18h6"/></svg>`,
  pc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="8" r="2"/><circle cx="12" cy="15" r="2.5"/></svg>`,
  monitor: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`,
  ram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="10" rx="1.5"/><path d="M6 11v2M10 11v2M14 11v2M18 11v2"/></svg>`,
  ssd: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 8v8"/></svg>`,
  psu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="10" cy="12" r="3.5"/></svg>`,
  keyboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/></svg>`,
  headset: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>`,
  mouse: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 7v4"/></svg>`
};

const PRODUCT_SVGS = {
  gpu: `<svg class="product-art" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="14" y="54" width="172" height="86" rx="10" fill="#18181b" stroke="#09090b" stroke-width="3"/>
<path d="M14 68H6V134H14" stroke="#52525b" stroke-width="4" stroke-linecap="round"/>
<rect x="38" y="140" width="76" height="9" rx="2" fill="#eab308"/>
<circle cx="52" cy="97" r="22" fill="#09090b" stroke="#3f3f46" stroke-width="2"/>
<circle cx="52" cy="97" r="7" fill="#0077E6"/>
<circle cx="102" cy="97" r="22" fill="#09090b" stroke="#3f3f46" stroke-width="2"/>
<circle cx="102" cy="97" r="7" fill="#0077E6"/>
<circle cx="152" cy="97" r="22" fill="#09090b" stroke="#3f3f46" stroke-width="2"/>
<circle cx="152" cy="97" r="7" fill="#0077E6"/>
<line x1="26" y1="62" x2="174" y2="62" stroke="#0077E6" stroke-width="3" stroke-dasharray="16 6"/>
</svg>`,
  pc: `<svg class="product-art" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="44" y="16" width="112" height="166" rx="10" fill="#ffffff" stroke="#18181b" stroke-width="3"/>
<rect x="54" y="26" width="92" height="136" rx="6" fill="#0f172a"/>
<circle cx="100" cy="64" r="22" stroke="#0077E6" stroke-width="3.5" fill="rgba(0,119,230,0.18)"/>
<circle cx="100" cy="64" r="8" fill="#38bdf8"/>
<rect x="64" y="102" width="72" height="14" rx="3" fill="#1e293b" stroke="#0077E6" stroke-width="2"/>
<circle cx="76" cy="140" r="11" stroke="#38bdf8" stroke-width="2.2"/>
<circle cx="102" cy="140" r="11" stroke="#0077E6" stroke-width="2.2"/>
<circle cx="128" cy="140" r="11" stroke="#38bdf8" stroke-width="2.2"/>
</svg>`,
  cpu: `<svg class="product-art" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="40" y="40" width="120" height="120" rx="12" fill="#0077E6" stroke="#005bb5" stroke-width="3"/>
<path d="M56 54H82V64H118V54H144V82H134V118H144V146H118V136H82V146H56V118H66V82H56V54Z" fill="#e4e4e7" stroke="#a1a1aa" stroke-width="2.5"/>
<rect x="76" y="76" width="48" height="48" rx="6" fill="#09090b"/>
<text x="100" y="98" text-anchor="middle" fill="#38bdf8" font-family="Orbitron, sans-serif" font-size="11" font-weight="900">CPU</text>
<text x="100" y="112" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="8" font-weight="700">ELITE PC</text>
</svg>`,
  mobo: `<svg class="product-art" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="28" y="22" width="144" height="156" rx="10" fill="#18181b" stroke="#09090b" stroke-width="3"/>
<rect x="38" y="34" width="22" height="58" rx="4" fill="#09090b" stroke="#0077E6" stroke-width="2"/>
<rect x="68" y="44" width="46" height="46" rx="6" fill="#09090b" stroke="#38bdf8" stroke-width="2.5"/>
<rect x="78" y="54" width="26" height="26" rx="3" fill="#18181b" stroke="#0077E6" stroke-width="2"/>
<line x1="126" y1="36" x2="126" y2="96" stroke="#0077E6" stroke-width="4" stroke-linecap="round"/>
<line x1="136" y1="36" x2="136" y2="96" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
<line x1="146" y1="36" x2="146" y2="96" stroke="#0077E6" stroke-width="4" stroke-linecap="round"/>
<line x1="156" y1="36" x2="156" y2="96" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
<rect x="42" y="114" width="92" height="10" rx="3" fill="#09090b" stroke="#0077E6" stroke-width="2"/>
<rect x="42" y="134" width="92" height="10" rx="3" fill="#09090b" stroke="#3f3f46" stroke-width="2"/>
<rect x="42" y="154" width="64" height="8" rx="2.5" fill="#09090b" stroke="#3f3f46" stroke-width="1.5"/>
<rect x="132" y="136" width="26" height="26" rx="5" fill="#09090b" stroke="#38bdf8" stroke-width="2"/>
</svg>`,
  monitor: `<svg class="product-art" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="16" y="32" width="168" height="104" rx="8" fill="#18181b" stroke="#09090b" stroke-width="3"/>
<rect x="24" y="40" width="152" height="86" rx="4" fill="#09090b"/>
<path d="M32 114L72 72L104 96L144 54L168 82" stroke="#0077E6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M88 136L80 166H120L112 136" fill="#27272a" stroke="#09090b" stroke-width="2.5"/>
<path d="M56 166H144" stroke="#09090b" stroke-width="5" stroke-linecap="round"/>
</svg>`,
  ram: `<svg class="product-art" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="22" y="54" width="156" height="36" rx="5" fill="#18181b" stroke="#09090b" stroke-width="2.5"/>
<rect x="26" y="48" width="148" height="8" rx="3" fill="#0077E6"/>
<rect x="22" y="112" width="156" height="36" rx="5" fill="#18181b" stroke="#09090b" stroke-width="2.5"/>
<rect x="26" y="106" width="148" height="8" rx="3" fill="#38bdf8"/>
</svg>`,
  ssd: `<svg class="product-art" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="20" y="76" width="160" height="48" rx="4" fill="#18181b" stroke="#09090b" stroke-width="2.5"/>
<rect x="20" y="84" width="10" height="32" fill="#eab308"/>
<rect x="42" y="84" width="68" height="32" rx="2" fill="#27272a" stroke="#0077E6" stroke-width="1.5"/>
</svg>`,
  psu: `<svg class="product-art" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="28" y="48" width="144" height="104" rx="8" fill="#18181b" stroke="#09090b" stroke-width="3"/>
<circle cx="80" cy="100" r="36" fill="#09090b" stroke="#3f3f46" stroke-width="2.5"/>
<circle cx="80" cy="100" r="10" fill="#0077E6"/>
</svg>`,
  keyboard: `<svg class="product-art" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="14" y="64" width="172" height="72" rx="10" fill="#18181b" stroke="#09090b" stroke-width="3"/>
<line x1="26" y1="72" x2="174" y2="72" stroke="#0077E6" stroke-width="2.5"/>
<rect x="26" y="82" width="18" height="14" rx="3" fill="#0077E6"/>
<rect x="50" y="82" width="18" height="14" rx="3" fill="#09090b" stroke="#38bdf8" stroke-width="1.5"/>
<rect x="74" y="82" width="18" height="14" rx="3" fill="#09090b" stroke="#3f3f46" stroke-width="1.5"/>
<rect x="98" y="82" width="18" height="14" rx="3" fill="#09090b" stroke="#3f3f46" stroke-width="1.5"/>
<rect x="122" y="82" width="18" height="14" rx="3" fill="#09090b" stroke="#3f3f46" stroke-width="1.5"/>
<rect x="146" y="82" width="28" height="14" rx="3" fill="#38bdf8"/>
<rect x="26" y="102" width="24" height="14" rx="3" fill="#09090b" stroke="#3f3f46" stroke-width="1.5"/>
<rect x="56" y="102" width="84" height="14" rx="3" fill="#09090b" stroke="#0077E6" stroke-width="2"/>
<rect x="146" y="102" width="28" height="14" rx="3" fill="#09090b" stroke="#3f3f46" stroke-width="1.5"/>
</svg>`,
  headset: `<svg class="product-art" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M44 108V94C44 63.07 69.07 38 100 38C130.93 38 156 63.07 156 94V108" stroke="#18181b" stroke-width="10" stroke-linecap="round"/>
<path d="M56 84C62 59 79 46 100 46C121 46 138 59 144 84" stroke="#0077E6" stroke-width="3.5" stroke-linecap="round"/>
<rect x="30" y="98" width="26" height="52" rx="12" fill="#18181b" stroke="#09090b" stroke-width="3"/>
<rect x="144" y="98" width="26" height="52" rx="12" fill="#18181b" stroke="#09090b" stroke-width="3"/>
<line x1="40" y1="110" x2="40" y2="138" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
<line x1="160" y1="110" x2="160" y2="138" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
<path d="M50 146C56 162 72 168 94 168" stroke="#09090b" stroke-width="4" stroke-linecap="round"/>
<circle cx="98" cy="168" r="5" fill="#0077E6"/>
</svg>`,
  mouse: `<svg class="product-art" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="64" y="26" width="72" height="148" rx="36" fill="#ffffff" stroke="#18181b" stroke-width="3.5"/>
<line x1="100" y1="26" x2="100" y2="86" stroke="#cbd5e1" stroke-width="2.5"/>
<path d="M64 86H136" stroke="#cbd5e1" stroke-width="2.5"/>
<rect x="94" y="46" width="12" height="26" rx="6" fill="#18181b"/>
</svg>`
};

/* =========================================================
   ESTADO GLOBAL
   ========================================================= */
const DEFAULT_DOC_TITLE = "ELITE PC EC | Hardware • Gaming • Peripherals";

let allProducts = [];
let selectedCat = "Todos";
let selectedBrand = "Todas";
let sharedItemId = new URLSearchParams(window.location.search).get("item");
let activeProductId = null;
let savedCatalogScrollY = 0;
let isReturningToCatalog = false;
let cart = {};
let selectedDelivery = "Retiro en Quito";
let selectedPayment = "Transferencia";

/* =========================================================
   UTILIDADES Y PARSEO DE CSV
   ========================================================= */
function norm(s) {
  return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

function num(s) {
  s = String(s || "").replace(/[^0-9.,]/g, "");
  const c = s.lastIndexOf(","), p = s.lastIndexOf(".");
  if (c > -1 && p > -1) s = c > p ? s.replace(/\./g, "").replace(",", ".") : s.replace(/,/g, "");
  else if (c > -1) s = /,\d{1,2}$/.test(s) ? s.replace(",", ".") : s.replace(/,/g, "");
  return parseFloat(s);
}

function parseCSV(t) {
  const filas = [];
  let f = [], c = "", q = false;
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (q) {
      if (ch === '"') {
        if (t[i + 1] === '"') { c += '"'; i++; }
        else q = false;
      } else c += ch;
    } else if (ch === '"') q = true;
    else if (ch === ',') { f.push(c); c = ""; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && t[i + 1] === '\n') i++;
      f.push(c); c = ""; filas.push(f); f = [];
    } else c += ch;
  }
  if (c !== "" || f.length) { f.push(c); filas.push(f); }
  return filas;
}

function getSafePhotoUrl(url) {
  const clean = String(url || "").trim();
  if (!clean.startsWith("https://res.cloudinary.com/zmkofihi/")) return "";
  if (clean.includes("..") || /\s/.test(clean)) return "";
  if (!clean.includes("/upload/") || /\/upload\/[^/]*(c_pad|c_lpad|e_trim)/.test(clean)) return clean;
  return clean.replace("/upload/", "/upload/f_auto,q_auto/c_pad,w_720,h_720,b_white/c_lpad,w_800,h_800,b_white/");
}

function svgPorTipo(tipo, nombre) {
  const t = norm(tipo + " " + nombre);
  if (/armada|\bpc\b gamer|pc gamer/.test(norm(tipo))) return "pc";
  if (/mainboard|motherboard|placa madre|tarjeta madre|mobo/.test(t)) return "mobo";
  if (/gpu|grafica|video|rtx|radeon/.test(t)) return "gpu";
  if (/procesador|cpu|ryzen|core|intel|amd/.test(t)) return "cpu";
  if (/monitor|pantalla/.test(t)) return "monitor";
  if (/\bram\b|memoria/.test(t)) return "ram";
  if (/ssd|nvme|disco|almacen/.test(t)) return "ssd";
  if (/fuente|psu/.test(t)) return "psu";
  if (/teclado|keyboard/.test(t)) return "keyboard";
  if (/audifono|auricular|headset|casco/.test(t)) return "headset";
  if (/mouse|raton|periferico/.test(t)) return "mouse";
  return "gpu";
}

function estadoPublico(estado, stock) {
  const e = norm(estado);
  if (e.includes("agotado") || e.includes("no disponible") || stock <= 0) return "Agotado";
  return "Disponible";
}

function formatPrice(val) {
  return `$${Number(val).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

function appendPillLabelWithPrice(targetEl, labelText, priceText) {
  const label = document.createElement("span");
  label.textContent = labelText;
  const dot = document.createElement("span");
  dot.className = "btn-dot";
  dot.textContent = "•";
  const price = document.createElement("span");
  price.className = "btn-price";
  price.textContent = priceText;
  targetEl.append(label, dot, price);
}

function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

function syncBodyScrollLock() {
  const cartOpen = document.getElementById("cartModal").classList.contains("open");
  document.body.classList.toggle("modal-open", cartOpen);
}

function copyTextToClipboard(text) {
  const fallbackCopy = () => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      const ok = document.execCommand("copy");
      showToast(ok ? "Enlace directo copiado" : "No se pudo copiar el enlace");
    } catch (err) {
      showToast("No se pudo copiar el enlace");
    }
    document.body.removeChild(textarea);
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(() => showToast("Enlace directo copiado"))
      .catch(() => fallbackCopy());
    return;
  }
  fallbackCopy();
}

/* =========================================================
   GESTIÓN DEL CARRITO
   ========================================================= */
function saveCart() {
  try {
    const compact = {};
    Object.entries(cart).forEach(([id, entry]) => { compact[id] = entry.qty; });
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
  } catch (e) {}
}

function syncCartWithCatalog() {
  try {
    let saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "{}");
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) saved = {};
    cart = {};
    Object.entries(saved).forEach(([id, qty]) => {
      // Number() rechaza "1.5", "3abc", NaN y negativos (parseInt los truncaba y aceptaba)
      const safeQty = typeof qty === "number" || typeof qty === "string" ? Number(qty) : NaN;
      if (!Number.isSafeInteger(safeQty) || safeQty <= 0) return;
      const prod = allProducts.find(p => p.id === id);
      const isSold = !prod || prod.estado.toLowerCase().includes("agotado") || prod.stock <= 0;
      if (prod && !isSold) {
        cart[id] = { product: prod, qty: Math.min(safeQty, Math.max(1, prod.stock)) };
      }
    });
    updateCartUI(false);
  } catch (e) {}
}

function addToCart(product, qtyToAdd = 1) {
  const maxStock = Math.max(1, parseInt(product.stock, 10) || 1);
  const safeAdd = Math.max(1, parseInt(qtyToAdd, 10) || 1);
  const existing = cart[product.id];
  const currentQty = existing ? existing.qty : 0;
  const remaining = maxStock - currentQty;

  if (remaining <= 0) {
    showToast(`Stock máximo alcanzado (${maxStock})`);
    return;
  }

  const addedNow = Math.min(safeAdd, remaining);
  if (existing) {
    existing.qty += addedNow;
    showToast(
      addedNow > 1
        ? `Sumados ${addedNow}x: ${product.producto}`
        : `Sumado: ${product.producto}`
    );
  } else {
    cart[product.id] = { product, qty: addedNow };
    showToast(
      addedNow > 1
        ? `Agregados (${addedNow}) a tu carrito`
        : "Agregado a tu carrito"
    );
  }
  saveCart();
  updateCartUI(true);
  renderProducts();
}

function changeCartQty(key, delta) {
  const entry = cart[key];
  if (!entry) return;
  const maxStock = Math.max(1, parseInt(entry.product.stock, 10) || 1);
  const nextQty = entry.qty + delta;
  if (nextQty <= 0) {
    delete cart[key];
  } else if (nextQty <= maxStock) {
    entry.qty = nextQty;
  } else {
    showToast(`Solo hay ${maxStock} en stock`);
  }
  saveCart();
  updateCartUI(false);
  renderCartModal();
  renderProducts();
}

function removeFromCart(key) {
  delete cart[key];
  saveCart();
  updateCartUI(false);
  renderCartModal();
  renderProducts();
}

function updateCartUI(animate = false) {
  const entries = Object.values(cart);
  const totalItems = entries.reduce((acc, e) => acc + e.qty, 0);
  const totalMoney = entries.reduce((acc, e) => acc + (e.qty * e.product.precio), 0);
  const bar = document.getElementById("cartBar");
  const thumbs = document.getElementById("cartBarThumbs");

  document.getElementById("modalCartBadge").textContent = `${totalItems} ${totalItems === 1 ? "ítem" : "ítems"}`;

  if (totalItems > 0) {
    bar.classList.add("visible");
    document.getElementById("cartBarCount").textContent = `${totalItems} ${totalItems === 1 ? "componente" : "componentes"}`;
    document.getElementById("cartBarTotal").textContent = formatPrice(totalMoney);

    thumbs.replaceChildren();
    entries.slice(0, 3).forEach(({ product }) => {
      const t = document.createElement("div");
      t.className = "cart-bar-thumb";
      t.appendChild(createThumbNode(product));
      thumbs.appendChild(t);
    });

    if (animate) {
      bar.classList.remove("bump");
      void bar.offsetWidth;
      bar.classList.add("bump");
    }
  } else {
    bar.classList.remove("visible");
    document.getElementById("cartModal").classList.remove("open");
    syncBodyScrollLock();
  }
}

function bindImgRetryAndFallback(img, rawUrl, onFallback) {
  const cleanSrc = String(rawUrl || "").trim();
  if (!cleanSrc) {
    onFallback();
    return;
  }
  let retried = false;
  img.onerror = () => {
    if (!retried) {
      retried = true;
      setTimeout(() => {
        if (!img.isConnected) return;
        const sep = cleanSrc.includes("?") ? "&" : "?";
        img.src = `${cleanSrc}${sep}_r=${Date.now()}`;
      }, 800);
      return;
    }
    img.onerror = null;
    onFallback();
  };
  img.src = cleanSrc;
}

function createThumbNode(product) {
  const cleanFoto = String(product.foto || "").trim();
  if (cleanFoto) {
    const img = document.createElement("img");
    img.alt = product.producto;
    bindImgRetryAndFallback(img, cleanFoto, () => {
      img.replaceWith(createSvgFallback(product.svgKey));
    });
    return img;
  }
  return createSvgFallback(product.svgKey);
}

function createSvgFallback(svgKey) {
  const wrapper = document.createElement("div");
  wrapper.style.width = "100%";
  wrapper.style.height = "100%";
  wrapper.style.display = "flex";
  wrapper.style.alignItems = "center";
  wrapper.style.justifyContent = "center";
  wrapper.innerHTML = PRODUCT_SVGS[svgKey] || PRODUCT_SVGS.gpu;
  return wrapper;
}

function renderCartModal() {
  const list = document.getElementById("cartItemsList");
  list.replaceChildren();

  const entries = Object.values(cart);
  let totalMoney = 0;

  entries.forEach(({ product, qty }) => {
    const subtotal = qty * product.precio;
    totalMoney += subtotal;

    const row = document.createElement("div");
    row.className = "cart-item";

    const thumb = document.createElement("div");
    thumb.className = "cart-item-thumb";
    thumb.appendChild(createThumbNode(product));

    const info = document.createElement("div");
    info.className = "cart-item-info";

    const top = document.createElement("div");
    top.className = "cart-item-top";

    const name = document.createElement("div");
    name.className = "cart-item-name";
    name.textContent = product.producto;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "btn-remove-item";
    removeBtn.title = "Quitar";
    removeBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`;
    removeBtn.addEventListener("click", () => removeFromCart(product.id));

    top.append(name, removeBtn);

    const meta = document.createElement("div");
    meta.className = "cart-item-meta";
    meta.textContent = `${product.marca} · ${formatPrice(product.precio)} c/u`;

    const bottom = document.createElement("div");
    bottom.className = "cart-item-bottom";

    const price = document.createElement("span");
    price.className = "cart-item-price";
    price.textContent = formatPrice(subtotal);

    const stepper = document.createElement("div");
    stepper.className = "qty-stepper";

    const btnMinus = document.createElement("button");
    btnMinus.type = "button";
    btnMinus.className = "qty-btn";
    btnMinus.textContent = "−";
    btnMinus.addEventListener("click", () => changeCartQty(product.id, -1));

    const val = document.createElement("span");
    val.className = "qty-val";
    val.textContent = String(qty);

    const btnPlus = document.createElement("button");
    btnPlus.type = "button";
    btnPlus.className = "qty-btn";
    btnPlus.textContent = "+";
    btnPlus.addEventListener("click", () => changeCartQty(product.id, 1));

    stepper.append(btnMinus, val, btnPlus);
    bottom.append(price, stepper);
    info.append(top, meta, bottom);

    row.append(thumb, info);
    list.appendChild(row);
  });

  document.getElementById("modalTotalValue").textContent = formatPrice(totalMoney);
}

/* =========================================================
   FILTROS, PÁGINA DE PRODUCTO Y RENDERIZADO DEL CATÁLOGO
   ========================================================= */
function buildFilters(products) {
  const container = document.getElementById("filterContainer");
  container.querySelectorAll(".filter-btn:not([data-cat='Todos'])").forEach(el => el.remove());
  const cats = [...new Set(products.map(p => p.categoria.trim()).filter(Boolean))];
  if (selectedCat !== "Todos" && !cats.includes(selectedCat)) {
    selectedCat = "Todos";
  }

  const todosBtn = container.querySelector('[data-cat="Todos"]');
  todosBtn.classList.toggle("active", selectedCat === "Todos");
  todosBtn.onclick = (e) => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    e.currentTarget.classList.add("active");
    selectedCat = "Todos";
    renderProducts();
  };

  cats.forEach(cat => {
    const btn = document.createElement("button");
    btn.className = `filter-btn${selectedCat === cat ? " active" : ""}`;
    const iconKey = svgPorTipo(cat, "");
    btn.innerHTML = CAT_ICONS[iconKey] || CAT_ICONS.gpu;
    const label = document.createElement("span");
    label.textContent = cat;
    btn.appendChild(label);
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedCat = cat;
      renderProducts();
    });
    container.appendChild(btn);
  });
}

function buildBrandFilter(products) {
  const select = document.getElementById("brandSelect");
  if (!select) return;
  select.replaceChildren();

  const defaultOpt = document.createElement("option");
  defaultOpt.value = "Todas";
  defaultOpt.textContent = "Marca: Todas";
  select.appendChild(defaultOpt);

  const brands = [...new Set(products.map(p => p.marca.trim()).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, "es", { sensitivity: "base" }));

  brands.forEach(brand => {
    const opt = document.createElement("option");
    opt.value = brand;
    opt.textContent = brand;
    select.appendChild(opt);
  });

  if (selectedBrand !== "Todas" && !brands.includes(selectedBrand)) {
    selectedBrand = "Todas";
  }
  select.value = selectedBrand;
}

function renderSkeletons(count = 8) {
  const grid = document.getElementById("productGrid");
  const statusMsg = document.getElementById("statusMsg");
  statusMsg.style.display = "none";
  grid.replaceChildren();

  for (let i = 0; i < count; i++) {
    const card = document.createElement("div");
    card.className = "skeleton-card";
    card.setAttribute("aria-hidden", "true");

    const box = document.createElement("div");
    box.className = "skeleton-box";

    const body = document.createElement("div");
    body.className = "skeleton-body";

    const lineBrand = document.createElement("div");
    lineBrand.className = "skeleton-line short";

    const lineTitle = document.createElement("div");
    lineTitle.className = "skeleton-line";

    const linePrice = document.createElement("div");
    linePrice.className = "skeleton-line medium";

    const lineBtn = document.createElement("div");
    lineBtn.className = "skeleton-line btn";

    body.append(lineBrand, lineTitle, linePrice, lineBtn);
    card.append(box, body);
    grid.appendChild(card);
  }
}

function detectSocketFromSpecs(specsText) {
  const upper = String(specsText || "").toUpperCase();
  const lgaMatch = upper.match(/\bLGA[\s-]*(\d{3,4})\b/);
  if (lgaMatch) return `LGA ${lgaMatch[1]}`;
  const amdMatch = upper.match(/\b(AM5|AM4|STR5|TR4)\b/);
  if (amdMatch) return amdMatch[1];
  return "";
}

function getRelatedProducts(currentItem, limit = 3) {
  const currentType = svgPorTipo(currentItem.categoria, currentItem.producto);
  const currentSocket = detectSocketFromSpecs(currentItem.especificaciones);

  const candidates = allProducts.filter(p => {
    if (p.id === currentItem.id) return false;
    const isSold = p.estado.toLowerCase().includes("agotado") || p.stock <= 0;
    return !isSold;
  });

  const scored = candidates.map(p => {
    let score = 0;
    let compat = 0;
    const candType = svgPorTipo(p.categoria, p.producto);
    const isCpuMoboPair =
      (currentType === "cpu" && candType === "mobo") ||
      (currentType === "mobo" && candType === "cpu");

    if (isCpuMoboPair && currentSocket) {
      const candSocket = detectSocketFromSpecs(p.especificaciones);
      if (candSocket && candSocket === currentSocket) {
        score += 3;
        compat = 1;
      }
    }
    if (p.categoria === currentItem.categoria) {
      score += 2;
    }
    if (p.marca === currentItem.marca) {
      score += 1;
    }
    return { product: p, score, compat };
  });

  scored.sort((a, b) => (b.score - a.score) || (b.compat - a.compat));
  return scored.slice(0, limit).map(entry => entry.product);
}

function openProductPage(item, { pushHistory = true } = {}) {
  if (activeProductId === null) {
    savedCatalogScrollY = window.scrollY;
  }
  activeProductId = item.id;

  document.getElementById("catalogView").hidden = true;
  document.getElementById("productDetailView").hidden = false;

  if (pushHistory) {
    const url = new URL(window.location.href);
    url.searchParams.set("item", item.id);
    const depth = (window.history.state?.depth || 0) + 1;
    window.history.pushState({ productId: item.id, depth }, "", url.toString());
  }

  document.title = `${item.producto} | ELITE PC EC`;

  const isSold = item.estado.toLowerCase().includes("agotado") || item.stock <= 0;
  const visual = document.getElementById("pdVisual");
  visual.replaceChildren();
  const cleanFoto = String(item.foto || "").trim();
  if (cleanFoto) {
    const img = document.createElement("img");
    img.alt = item.producto;
    visual.appendChild(img);
    bindImgRetryAndFallback(img, cleanFoto, () => {
      visual.innerHTML = PRODUCT_SVGS[item.svgKey] || PRODUCT_SVGS.gpu;
    });
  } else {
    visual.innerHTML = PRODUCT_SVGS[item.svgKey] || PRODUCT_SVGS.gpu;
  }

  document.getElementById("pdBreadcrumb").textContent = `Catálogo / ${item.categoria} / ${item.marca}`;
  document.getElementById("pdCat").textContent = item.categoria;
  document.getElementById("pdBrand").textContent = item.marca;
  document.getElementById("pdCode").textContent = `#${item.id}`;
  document.getElementById("pdTitle").textContent = item.producto;
  document.getElementById("pdPrice").textContent = formatPrice(item.precio);

  const pdStockEl = document.getElementById("pdStock");
  if (isSold) {
    pdStockEl.textContent = "Estado: Agotado";
    pdStockEl.classList.remove("low-stock");
  } else if (item.stock === 1) {
    pdStockEl.textContent = "¡Última unidad disponible!";
    pdStockEl.classList.add("low-stock");
  } else {
    pdStockEl.textContent = `Stock disponible: ${item.stock} unid.`;
    pdStockEl.classList.remove("low-stock");
  }

  const buyControls = document.getElementById("pdBuyControls");
  buyControls.replaceChildren();
  if (isSold) {
    const soldSpan = document.createElement("span");
    soldSpan.className = "btn-disabled";
    soldSpan.textContent = "Producto agotado";
    buyControls.appendChild(soldSpan);
  } else {
    const maxStock = Math.max(1, parseInt(item.stock, 10) || 1);
    let selectedQty = 1;

    const stepper = document.createElement("div");
    stepper.className = "qty-stepper pd-qty-stepper";

    const btnMinus = document.createElement("button");
    btnMinus.type = "button";
    btnMinus.className = "qty-btn";
    btnMinus.setAttribute("aria-label", "Disminuir cantidad");
    btnMinus.textContent = "−";

    const qtyVal = document.createElement("span");
    qtyVal.className = "qty-val";
    qtyVal.textContent = "1";

    const btnPlus = document.createElement("button");
    btnPlus.type = "button";
    btnPlus.className = "qty-btn";
    btnPlus.setAttribute("aria-label", "Aumentar cantidad");
    btnPlus.textContent = "+";

    btnMinus.addEventListener("click", () => {
      if (selectedQty > 1) {
        selectedQty -= 1;
        qtyVal.textContent = String(selectedQty);
      }
    });
    btnPlus.addEventListener("click", () => {
      if (selectedQty < maxStock) {
        selectedQty += 1;
        qtyVal.textContent = String(selectedQty);
      } else {
        showToast(`Solo hay ${maxStock} en stock`);
      }
    });

    stepper.append(btnMinus, qtyVal, btnPlus);

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "pd-btn-add";
    addBtn.textContent = "+ Agregar al carrito";
    addBtn.addEventListener("click", () => {
      addToCart(item, selectedQty);
    });

    const singleMsg = encodeURIComponent(
      `Hola ELITE PC EC, me interesa este producto:\n• Producto: ${item.producto} (#${item.id})\n• Categoría: ${item.categoria}\n• Precio: ${formatPrice(item.precio)}`
    );
    const waBtn = document.createElement("a");
    waBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${singleMsg}`;
    waBtn.target = "_blank";
    waBtn.rel = "noopener noreferrer";
    waBtn.className = "pd-btn-wa";
    waBtn.innerHTML = WA_ICON_SVG;
    const waLabel = document.createElement("span");
    waLabel.textContent = "Consultar por WhatsApp";
    waBtn.appendChild(waLabel);

    buyControls.append(stepper, addBtn, waBtn);
  }

  document.getElementById("pdShareBtn").onclick = () => copyShareLink(item.id);

  const specsContainer = document.getElementById("pdSpecs");
  specsContainer.replaceChildren();
  const rawSpecs = item.especificaciones || "Componente original con garantía ELITE PC EC.";
  const specParts = rawSpecs.split("•").map(s => s.trim()).filter(Boolean);
  if (specParts.length > 1) {
    const ul = document.createElement("ul");
    ul.className = "lightbox-specs-list";
    specParts.forEach(part => {
      const li = document.createElement("li");
      li.textContent = part;
      ul.appendChild(li);
    });
    specsContainer.appendChild(ul);
  } else {
    const p = document.createElement("p");
    p.textContent = specParts[0] || "Componente original con garantía ELITE PC EC.";
    specsContainer.appendChild(p);
  }

  const relatedContainer = document.getElementById("pdRelated");
  relatedContainer.replaceChildren();
  const relatedItems = getRelatedProducts(item, 4);
  if (relatedItems.length === 0) {
    relatedContainer.style.display = "none";
  } else {
    relatedContainer.style.display = "block";
    const relTitle = document.createElement("div");
    relTitle.className = "related-title";
    relTitle.textContent = "También te puede interesar";

    const relGrid = document.createElement("div");
    relGrid.className = "related-grid";

    relatedItems.forEach(rel => {
      const relCard = document.createElement("button");
      relCard.type = "button";
      relCard.className = "related-card";

      const relThumb = document.createElement("div");
      relThumb.className = "related-thumb";
      relThumb.appendChild(createThumbNode(rel));

      const relName = document.createElement("div");
      relName.className = "related-name";
      relName.textContent = rel.producto;

      const relPrice = document.createElement("div");
      relPrice.className = "related-price";
      relPrice.textContent = formatPrice(rel.precio);

      relCard.append(relThumb, relName, relPrice);
      relCard.addEventListener("click", () => {
        openProductPage(rel);
      });
      relGrid.appendChild(relCard);
    });

    relatedContainer.append(relTitle, relGrid);
  }

  window.scrollTo({ top: 0, behavior: "instant" });
}

function closeProductPage({ pushHistory = true } = {}) {
  activeProductId = null;
  sharedItemId = null;

  document.getElementById("productDetailView").hidden = true;
  document.getElementById("catalogView").hidden = false;
  document.title = DEFAULT_DOC_TITLE;

  if (pushHistory) {
    const url = new URL(window.location.href);
    url.searchParams.delete("item");
    window.history.pushState({}, "", url.toString());
  }

  renderProducts();
  requestAnimationFrame(() => window.scrollTo(0, savedCatalogScrollY));
}

// Vuelve a la entrada de historial que ya existe, en vez de apilar otra: así
// el "Atrás" del móvil no reabre el producto recién cerrado.
function returnToCatalog() {
  if (isReturningToCatalog) return;
  const depth = window.history.state?.depth;
  if (depth > 0) {
    isReturningToCatalog = true;
    window.history.go(-depth);
    return;
  }
  closeProductPage({ pushHistory: true });
}

function copyShareLink(key) {
  const isHosted =
    window.location.protocol.startsWith("http") &&
    window.location.hostname !== "localhost" &&
    window.location.hostname !== "127.0.0.1";
  if (isHosted && /^[a-zA-Z0-9_-]{1,32}$/.test(key)) {
    copyTextToClipboard(`${window.location.origin}/p/${encodeURIComponent(key)}`);
    return;
  }
  const url = new URL(window.location.href);
  url.searchParams.set("item", key);
  copyTextToClipboard(url.toString());
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const statusMsg = document.getElementById("statusMsg");
  const query = document.getElementById("searchInput").value.toLowerCase().trim();
  const hideSold = document.getElementById("hideSoldCheckbox").checked;
  const sortOrder = document.getElementById("sortSelect").value;
  const sharedBanner = document.getElementById("sharedBanner");
  sharedBanner.style.display = sharedItemId ? "block" : "none";

  let filtered = allProducts.filter(item => {
    if (sharedItemId) {
      return item.id.toLowerCase() === sharedItemId.toLowerCase();
    }
    const isSold = item.estado.toLowerCase().includes("agotado") || item.stock <= 0;
    if (hideSold && isSold) return false;
    if (selectedCat !== "Todos" && item.categoria !== selectedCat) return false;
    if (selectedBrand !== "Todas" && item.marca !== selectedBrand) return false;
    if (query) {
      const haystack = `${item.producto} ${item.marca} ${item.categoria} ${item.especificaciones} ${item.id}`.toLowerCase();
      return haystack.includes(query);
    }
    return true;
  });

  if (sortOrder === "asc") {
    filtered = [...filtered].sort((a, b) => a.precio - b.precio);
  } else if (sortOrder === "desc") {
    filtered = [...filtered].sort((a, b) => b.precio - a.precio);
  }

  grid.replaceChildren();
  if (filtered.length === 0) {
    statusMsg.style.display = "block";
    statusMsg.textContent = "No se encontraron componentes con ese filtro.";
    return;
  }
  statusMsg.style.display = "none";

  filtered.forEach(item => {
    const isSold = item.estado.toLowerCase().includes("agotado") || item.stock <= 0;
    const priceFormatted = formatPrice(item.precio);
    const inCartQty = cart[item.id] ? cart[item.id].qty : 0;

    const card = document.createElement("article");
    card.className = `card ${isSold ? "sold-card" : ""} ${sharedItemId ? "highlighted" : ""}`;

    const imgWrap = document.createElement("div");
    imgWrap.className = "img-wrap";
    imgWrap.title = "Haz clic para ver detalles";
    imgWrap.addEventListener("click", (e) => {
      if (e.target.closest(".btn-share")) return;
      openProductPage(item);
    });

    const badgeCat = document.createElement("span");
    badgeCat.className = "badge-cat";
    badgeCat.textContent = item.categoria;
    imgWrap.appendChild(badgeCat);

    if (isSold) {
      const badgeSold = document.createElement("span");
      badgeSold.className = "badge-estado";
      badgeSold.textContent = "Agotado";
      imgWrap.appendChild(badgeSold);
    }

    const shareBtn = document.createElement("button");
    shareBtn.type = "button";
    shareBtn.className = "btn-share";
    shareBtn.title = "Copiar enlace directo";
    shareBtn.setAttribute("aria-label", "Copiar enlace directo");
    shareBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`;
    shareBtn.addEventListener("click", () => copyShareLink(item.id));
    imgWrap.appendChild(shareBtn);

    const artContainer = document.createElement("div");
    artContainer.style.width = "100%";
    artContainer.style.height = "100%";
    artContainer.style.minWidth = "0";
    artContainer.style.minHeight = "0";
    artContainer.style.overflow = "hidden";
    artContainer.style.display = "flex";
    artContainer.style.alignItems = "center";
    artContainer.style.justifyContent = "center";

    const cleanFoto = String(item.foto || "").trim();
    if (cleanFoto) {
      const img = document.createElement("img");
      img.className = "product-photo";
      img.alt = item.producto;
      img.loading = "lazy";
      artContainer.appendChild(img);
      bindImgRetryAndFallback(img, cleanFoto, () => {
        artContainer.innerHTML = PRODUCT_SVGS[item.svgKey] || PRODUCT_SVGS.gpu;
      });
    } else {
      artContainer.innerHTML = PRODUCT_SVGS[item.svgKey] || PRODUCT_SVGS.gpu;
    }
    imgWrap.appendChild(artContainer);

    const body = document.createElement("div");
    body.className = "card-body";

    const metaTop = document.createElement("div");
    metaTop.className = "meta-top";
    const marca = document.createElement("span");
    marca.className = "marca";
    marca.textContent = item.marca;
    const stockPill = document.createElement("span");
    if (!isSold && item.stock === 1) {
      stockPill.className = "stock-pill low-stock";
      stockPill.textContent = "¡Última unidad!";
    } else {
      stockPill.className = "stock-pill";
      stockPill.textContent = isSold ? "Sin stock" : `Stock: ${item.stock}`;
    }
    metaTop.append(marca, stockPill);

    const title = document.createElement("h2");
    title.className = "titulo";
    title.textContent = item.producto;
    title.addEventListener("click", () => openProductPage(item));

    const specs = document.createElement("div");
    specs.className = "specs";
    specs.textContent = item.especificaciones;

    const footer = document.createElement("div");
    footer.className = "card-footer";

    const priceRow = document.createElement("div");
    priceRow.className = "price-row";
    const price = document.createElement("span");
    price.className = "precio";
    price.textContent = priceFormatted;
    priceRow.appendChild(price);

    if (inCartQty > 0) {
      const tag = document.createElement("span");
      tag.className = "in-cart-tag";
      tag.textContent = `En lista: ${inCartQty}`;
      priceRow.appendChild(tag);
    }
    footer.appendChild(priceRow);

    if (isSold) {
      const btnDisabled = document.createElement("span");
      btnDisabled.className = "btn-disabled";
      btnDisabled.textContent = "Agotado";
      footer.appendChild(btnDisabled);
    } else {
      const actionRow = document.createElement("div");
      actionRow.className = "action-row";

      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = `btn-add ${inCartQty > 0 ? "added" : ""}`;
      addBtn.textContent = inCartQty > 0 ? "Sumar" : "+ Agregar";
      addBtn.addEventListener("click", () => addToCart(item));

      const singleMsg = encodeURIComponent(
        `Hola ELITE PC EC, me interesa este producto:\n• Producto: ${item.producto} (#${item.id})\n• Categoría: ${item.categoria}\n• Precio: ${priceFormatted}`
      );
      const waLink = document.createElement("a");
      waLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${singleMsg}`;
      waLink.target = "_blank";
      waLink.rel = "noopener noreferrer";
      waLink.className = "btn-wa-direct";
      waLink.title = "Consultar por WhatsApp";
      waLink.setAttribute("aria-label", "Consultar por WhatsApp");
      waLink.innerHTML = WA_ICON_SVG;

      actionRow.append(addBtn, waLink);
      footer.appendChild(actionRow);
    }

    body.append(metaTop, title, specs, footer);
    card.append(imgWrap, body);
    grid.appendChild(card);
  });
}

/* =========================================================
   CARGA DEL CATÁLOGO DESDE /api/productos
   ========================================================= */
let activeCatalogRequestId = 0;

async function cargarCatalogo() {
  const requestId = ++activeCatalogRequestId;
  const st = document.getElementById("statusMsg");
  // Recarga por BFCache: se conserva lo ya pintado para no perder el scroll
  const isRefresh = allProducts.length > 0;
  if (!isRefresh) renderSkeletons(8);
  try {
    const res = await fetch(`${SHEET_URL}?_t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) throw new Error(res.status);
    const csvText = await res.text();
    if (requestId !== activeCatalogRequestId) return;
    const filas = parseCSV(csvText).filter(r => r.some(x => x.trim()));
    const cab = filas.shift().map(norm);
    const col = n => cab.indexOf(n);
    allProducts = filas.map(r => {
      const g = n => col(n) < 0 ? "" : (r[col(n)] || "").trim();
      const stock = parseInt(g("stock"), 10) || 0;
      return {
        id: g("id"),
        producto: g("producto"),
        categoria: g("tipo") || "Otros",
        marca: g("marca") || g("tipo"),
        especificaciones: g("especificaciones"),
        precio: num(g("precio")),
        stock,
        estado: estadoPublico(g("estado"), stock),
        oculto: norm(g("estado")).includes("oculto"),
        foto: getSafePhotoUrl(g("foto")),
        svgKey: svgPorTipo(g("tipo"), g("producto"))
      };
    }).filter(p =>
      p.id &&
      norm(p.id) !== "id" &&
      p.producto &&
      norm(p.producto) !== "producto" &&
      !isNaN(p.precio) &&
      !p.oculto
    );
    if (!allProducts.length) throw new Error("hoja vacía");
    st.style.display = "none";
    buildFilters(allProducts);
    buildBrandFilter(allProducts);
    syncCartWithCatalog();

    const targetItemId = sharedItemId || activeProductId;
    // Aterrizaje directo desde /?item=ID (WhatsApp): no es una recarga por BFCache
    // history.state sobrevive a F5 y a pestañas descartadas: ahí no se duplica la entrada.
    const isDirectLanding =
      Boolean(sharedItemId) && activeProductId === null && !window.history.state?.productId;
    if (targetItemId) {
      const found = allProducts.find(
        p => p.id.toLowerCase() === targetItemId.toLowerCase()
      );
      sharedItemId = null;
      renderProducts();
      if (found && isDirectLanding) {
        // Se inserta el catálogo como entrada previa del historial para que el
        // botón "Atrás" del móvil vuelva al catálogo en vez de salir del sitio.
        const baseUrl = new URL(window.location.href);
        baseUrl.searchParams.delete("item");
        window.history.replaceState({}, "", baseUrl.toString());
        openProductPage(found, { pushHistory: true });
      } else if (found) {
        const keepScrollY = window.scrollY;
        openProductPage(found, { pushHistory: false });
        if (isRefresh) window.scrollTo({ top: keepScrollY, behavior: "instant" });
      } else {
        if (activeProductId !== null) closeProductPage({ pushHistory: false });
        const url = new URL(window.location.href);
        url.searchParams.delete("item");
        window.history.replaceState({}, "", url.toString());
        showToast("Producto no encontrado");
      }
    } else {
      renderProducts();
    }
  } catch (e) {
    if (requestId !== activeCatalogRequestId) return;
    console.warn("No se pudo leer la hoja", e);
    if (isRefresh) return;
    document.getElementById("productGrid").replaceChildren();
    st.style.display = "block";
    st.textContent = "No pudimos cargar el catálogo. Escríbenos por WhatsApp y te ayudamos.";
  }
}

/* =========================================================
   EVENTOS DE INTERFAZ Y ENVÍO DE PEDIDO POR WHATSAPP
   ========================================================= */
const closeInfoBarBtn = document.getElementById("closeInfoBar");
if (closeInfoBarBtn) {
  closeInfoBarBtn.addEventListener("click", () => {
    document.getElementById("infoBar").classList.add("hidden");
  });
}

document.getElementById("searchInput").addEventListener("input", renderProducts);
document.getElementById("brandSelect").addEventListener("change", (e) => {
  selectedBrand = e.target.value;
  renderProducts();
});
document.getElementById("sortSelect").addEventListener("change", renderProducts);
document.getElementById("hideSoldCheckbox").addEventListener("change", renderProducts);

document.getElementById("clearSharedBtn").addEventListener("click", () => {
  sharedItemId = null;
  const url = new URL(window.location.href);
  url.searchParams.delete("item");
  window.history.replaceState({}, "", url.toString());
  renderProducts();
});

document.getElementById("cartBar").addEventListener("click", () => {
  renderCartModal();
  document.getElementById("cartModal").classList.add("open");
  syncBodyScrollLock();
});
document.getElementById("closeCartModal").addEventListener("click", () => {
  document.getElementById("cartModal").classList.remove("open");
  syncBodyScrollLock();
});

document.querySelectorAll("#deliverySelector .pill-opt").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#deliverySelector .pill-opt").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedDelivery = btn.dataset.val;
  });
});

document.querySelectorAll("#paymentSelector .pill-opt").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#paymentSelector .pill-opt").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedPayment = btn.dataset.val;
  });
});

document.getElementById("emptyCartBtn").addEventListener("click", () => {
  cart = {};
  saveCart();
  updateCartUI(false);
  renderProducts();
});

document.getElementById("sendCartWaBtn").addEventListener("click", () => {
  const entries = Object.values(cart);
  if (entries.length === 0) return;
  let total = 0;
  const lines = entries.map(({ product, qty }) => {
    const sub = qty * product.precio;
    total += sub;
    return `• ${qty}x ${product.producto} (#${product.id}) — ${formatPrice(sub)}`;
  });
  const fullText =
    `Hola *ELITE PC EC*, quiero confirmar este pedido:\n\n` +
    `${lines.join("\n")}\n\n` +
    `📦 *Entrega:* ${selectedDelivery}\n` +
    `💳 *Pago:* ${selectedPayment}\n` +
    `💰 *Total estimado:* ${formatPrice(total)}`;
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullText)}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");
});

document.getElementById("pdBackBtn").addEventListener("click", returnToCatalog);

const logoLockup = document.querySelector(".logo-lockup");
if (logoLockup) {
  logoLockup.addEventListener("click", (e) => {
    if (activeProductId !== null) {
      e.preventDefault();
      returnToCatalog();
    }
  });
}

window.addEventListener("popstate", () => {
  isReturningToCatalog = false;
  // Catálogo aún cargando: cargarCatalogo() se encargará del estado
  if (allProducts.length === 0) return;

  const itemParam = new URLSearchParams(window.location.search).get("item");
  if (itemParam) {
    const found = allProducts.find(
      p => p.id.toLowerCase() === itemParam.toLowerCase()
    );
    if (found) {
      openProductPage(found, { pushHistory: false });
      return;
    }
    const cleanUrl = new URL(window.location.href);
    cleanUrl.searchParams.delete("item");
    window.history.replaceState({}, "", cleanUrl.toString());
  }
  // Ignorar popstate de anclas (#top del logo) cuando ya estamos en el catálogo:
  // evita que se fuerce un salto a una posición de scroll antigua.
  if (activeProductId !== null) {
    closeProductPage({ pushHistory: false });
  }
});

document.getElementById("cartModal").addEventListener("click", (e) => {
  if (e.target.id === "cartModal") {
    document.getElementById("cartModal").classList.remove("open");
    syncBodyScrollLock();
  }
});

/* Gesto táctil swipe-down para cerrar el carrito móvil */
(function initCartSwipeToClose() {
  const cartModal = document.getElementById("cartModal");
  const sheetCard = cartModal ? cartModal.querySelector(".cart-sheet-card") : null;
  const cartBody = document.getElementById("cartItemsList");
  if (!cartModal || !sheetCard || !cartBody) return;

  let startY = 0;
  let deltaY = 0;
  let isDragging = false;

  sheetCard.addEventListener("touchstart", (e) => {
    if (!cartModal.classList.contains("open") || e.touches.length !== 1) return;
    const inHeaderOrHandle = Boolean(e.target.closest(".cart-handle, .cart-header"));
    const inBodyAtTop = Boolean(e.target.closest(".cart-body")) && cartBody.scrollTop === 0;
    if (!inHeaderOrHandle && !inBodyAtTop) return;

    startY = e.touches[0].clientY;
    deltaY = 0;
    isDragging = true;
  }, { passive: true });

  sheetCard.addEventListener("touchmove", (e) => {
    if (!isDragging || e.touches.length !== 1) return;
    const currentY = e.touches[0].clientY;
    deltaY = currentY - startY;

    // Zona muerta de 6px: evita secuestrar taps en botones o micro-movimientos del dedo
    if (deltaY > 6) {
      if (e.cancelable) e.preventDefault();
      sheetCard.style.transition = "none";
      sheetCard.style.transform = `translateY(${deltaY}px)`;
    } else if (deltaY < -5) {
      sheetCard.style.transition = "";
      sheetCard.style.transform = "";
      isDragging = false;
      deltaY = 0;
    }
  }, { passive: false });

  const finishSwipe = (shouldEvaluateClose) => {
    if (!isDragging) return;
    isDragging = false;
    sheetCard.style.transition = "";
    sheetCard.style.transform = "";
    if (shouldEvaluateClose && deltaY > 90) {
      cartModal.classList.remove("open");
      syncBodyScrollLock();
    }
    deltaY = 0;
  };

  sheetCard.addEventListener("touchend", () => finishSwipe(true));
  sheetCard.addEventListener("touchcancel", () => finishSwipe(false));
})();

/* =========================================================
   ACCESIBILIDAD DE TECLADO
   ========================================================= */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.getElementById("cartModal").classList.remove("open");
    syncBodyScrollLock();
  }
});
document.getElementById("cartBar").addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); }
});

/* =========================================================
   INICIALIZACIÓN Y RECARGA AL RESTAURAR PESTAÑA (BFCACHE)
   ========================================================= */
window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    cargarCatalogo();
  }
});

// El scroll del catálogo se restaura manualmente (savedCatalogScrollY). Con "auto",
// el navegador restaura una posición ya recortada al ocultar #catalogView y pisa la nuestra.
if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

cargarCatalogo();
