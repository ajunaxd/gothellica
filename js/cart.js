/* ============================================================
   GOTHELLICA — cart store
   Persisted cart (localStorage). Items are keyed by
   product + size/variation + customization so personalised
   variants never collide.
   ============================================================ */

import { getProduct, CONFIG } from "./data.js";

const STORAGE_KEY = "gothellica_cart_v1";
const WISHLIST_KEY = "gothellica_wishlist_v1";

let items = load();

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((i) => getProduct(i.productId)) : [];
  } catch {
    return [];
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    /* storage unavailable (private mode) — cart lives in memory */
  }
}

const keyOf = (productId, size, custom) =>
  [productId, size || "os", (custom || "").trim().toLowerCase()].join("|");

export function addItem(product, { size = null, qty = 1, custom = "" } = {}) {
  const trimmedCustom = (custom || "").trim();
  const key = keyOf(product.id, size, trimmedCustom);
  const existing = items.find((i) => i.key === key);
  if (existing) {
    existing.qty = Math.min(existing.qty + qty, 99);
  } else {
    items.push({
      key,
      productId: product.id,
      size,
      custom: trimmedCustom,
      qty: Math.max(1, Math.min(qty, 99)),
    });
  }
  save();
  return key;
}

export function removeItem(key) {
  items = items.filter((i) => i.key !== key);
  save();
}

export function setQty(key, qty) {
  const item = items.find((i) => i.key === key);
  if (!item) return;
  if (qty <= 0) {
    removeItem(key);
    return;
  }
  item.qty = Math.min(qty, 99);
  save();
}

export function clearCart() {
  items = [];
  save();
}

export const getItems = () => items.slice();

export const cartCount = () => items.reduce((sum, i) => sum + i.qty, 0);

export const cartSubtotal = () =>
  items.reduce((sum, i) => {
    const p = getProduct(i.productId);
    return sum + (p ? p.price * i.qty : 0);
  }, 0);

export const shippingFor = (method, subtotal) => {
  if (method === "express") return CONFIG.expressShipping;
  return subtotal >= CONFIG.freeShippingThreshold ? 0 : CONFIG.standardShipping;
};

/* ---------- wishlist ---------- */
let wishlist = loadWishlist();

function loadWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

export const isWished = (id) => wishlist.has(id);

export const wishlistCount = () => wishlist.size;

export const getWishlistIds = () => [...wishlist];

export function toggleWish(id) {
  if (wishlist.has(id)) wishlist.delete(id);
  else wishlist.add(id);
  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify([...wishlist]));
  } catch { /* ignore */ }
  return wishlist.has(id);
}
