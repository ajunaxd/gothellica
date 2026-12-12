/* ============================================================
   GOTHELLICA — shared UI: product cards, cart drawer, toasts,
   scroll reveals, image fallbacks.
   ============================================================ */

import { getProduct, money, CONFIG } from "./data.js";
import {
  getItems, cartCount, cartSubtotal, setQty, removeItem,
  isWished, toggleWish, wishlistCount,
} from "./cart.js";

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export const catLabel = (id) =>
  ({ clothing: "Clothing", jewelry: "Jewelry", accessories: "Accessories" }[id] || id);

/* ---------- broken-image fallback: keeps the site unbroken even if a CDN image dies ---------- */
const FALLBACK_IMG =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200">
       <rect width="900" height="1200" fill="#171717"/>
       <text x="450" y="640" font-size="300" text-anchor="middle" fill="#701D27" font-family="Georgia,serif">†</text>
       <text x="450" y="730" font-size="34" letter-spacing="12" text-anchor="middle" fill="#777777" font-family="Arial,sans-serif">GOTHELLICA</text>
     </svg>`
  );

let imgFallbackBound = false;
export function bindImageFallback() {
  if (imgFallbackBound) return;
  imgFallbackBound = true;
  window.addEventListener(
    "error",
    (e) => {
      const t = e.target;
      if (t && t.tagName === "IMG" && !t.dataset.fbk) {
        t.dataset.fbk = "1";
        t.src = FALLBACK_IMG;
      }
    },
    true
  );
}

/* ---------- scroll reveal ---------- */
let revealObserver = null;
export function initReveal() {
  if (!("IntersectionObserver" in window)) {
    $$(".rv").forEach((el) => el.classList.add("in"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            revealObserver.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
  }
  $$(".rv:not(.in)").forEach((el) => revealObserver.observe(el));
}

/* ---------- toasts ---------- */
export function toast(title, message, { actionLabel = null, onAction = null } = {}) {
  const wrap = $("#toastWrap");
  if (!wrap) return;
  while (wrap.children.length >= 3) wrap.firstElementChild?.remove();
  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = `
    <span class="t-dagger" aria-hidden="true">†</span>
    <p><b>${escapeHtml(title)}</b>${escapeHtml(message)}</p>
    ${actionLabel ? `<button type="button" class="t-action">${escapeHtml(actionLabel)}</button>` : ""}`;
  wrap.appendChild(el);
  const dismiss = () => {
    el.classList.add("out");
    setTimeout(() => el.remove(), 380);
  };
  const timer = setTimeout(dismiss, 3800);
  if (actionLabel) {
    el.querySelector(".t-action")?.addEventListener("click", () => {
      clearTimeout(timer);
      dismiss();
      onAction?.();
    });
  }
  el.addEventListener("click", (e) => {
    if (!e.target.closest(".t-action")) { clearTimeout(timer); dismiss(); }
  });
}

/* ---------- product card ---------- */
const HEART_SVG = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 20.7C6.4 17 3 13.7 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.8-3.4 7.1-9 10.8z"/></svg>`;

export function productCard(p, delayClass = "") {
  const wished = isWished(p.id);
  const badge = p.soldOut
    ? `<span class="pc-badge is-soldout">Sold out</span>`
    : p.badge === "new" ? `<span class="pc-badge is-new">New †</span>` :
    p.badge === "limited" ? `<span class="pc-badge is-limited">Limited</span>` : "";
  const save = p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
  const quick = p.soldOut
    ? `<span class="pc-quick is-soldout" aria-disabled="true">Sold out †</span>`
    : p.sizes
    ? `<a class="pc-quick" href="#/product/${p.id}" aria-label="Select size for ${escapeHtml(p.shortName)}">Select size †</a>`
    : `<button type="button" class="pc-quick" data-add-direct="${p.id}">Add to cart †</button>`;
  return `
  <article class="product-card rv ${delayClass} ${p.soldOut ? "is-soldout" : ""}" data-card="${p.id}">
    <div class="pc-media">
      <a href="#/product/${p.id}" aria-label="View ${escapeHtml(p.name)}" style="position:absolute;inset:0;z-index:1">
        <img class="pc-img-1" src="${p.images[0]}" alt="${escapeHtml(p.name)}" loading="lazy">
        ${p.images[1] ? `<img class="pc-img-2" src="${p.images[1]}" alt="" aria-hidden="true" loading="lazy">` : ""}
      </a>
      ${badge}
      <button type="button" class="pc-wish ${wished ? "active" : ""}" data-wish="${p.id}"
        aria-label="${wished ? "Remove from wishlist" : "Add to wishlist"}" aria-pressed="${wished}">
        <span style="fill:${wished ? "currentColor" : "none"};display:inline-flex">${HEART_SVG}</span>
      </button>
      ${quick}
    </div>
    <div class="pc-info">
      <p class="pc-cat">${catLabel(p.category)}${p.personalized ? ` <span class="pers">† Personalized</span>` : ""}</p>
      <h3 class="pc-name"><a href="#/product/${p.id}">${escapeHtml(p.name)}</a></h3>
      <p class="pc-price">${money(p.price)}${p.compareAt ? `<span class="compare">${money(p.compareAt)}</span><span class="save">−${save}%</span>` : ""}</p>
      <button type="button" class="pc-quickview" data-quickview="${p.id}" aria-label="Quick view ${escapeHtml(p.shortName)}">Quick view †</button>
    </div>
  </article>`;
}

export function refreshWishButtons(id) {
  $$(`[data-wish="${CSS.escape(id)}"]`).forEach((btn) => {
    const active = isWished(id);
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
    const span = btn.querySelector("span");
    if (span) span.style.fill = active ? "currentColor" : "none";
  });
}

export function updateWishBadge() {
  const n = wishlistCount();
  const badge = $("#wishCount");
  if (badge) {
    badge.textContent = String(n);
    badge.hidden = n === 0;
  }
}

/* Delegated clicks for wishlist + direct quick-add (bound once in app.js) */
export function handleCardActions(e, onAfterAdd) {
  const wishBtn = e.target.closest("[data-wish]");
  if (wishBtn) {
    const id = wishBtn.dataset.wish;
    const now = toggleWish(id);
    refreshWishButtons(id);
    updateWishBadge();
    const p = getProduct(id);
    toast(now ? "Saved" : "Removed", now ? `${p?.shortName} kept for later.` : `${p?.shortName} removed from your wishlist.`);
    return true;
  }
  const addBtn = e.target.closest("[data-add-direct]");
  if (addBtn) {
    const p = getProduct(addBtn.dataset.addDirect);
    if (p && !p.soldOut) {
      onAfterAdd?.(p);
      // subtle confirmation on the button itself
      const original = addBtn.textContent;
      addBtn.classList.add("added-flash");
      addBtn.textContent = "Added †";
      setTimeout(() => {
        addBtn.classList.remove("added-flash");
        addBtn.textContent = original;
      }, 1300);
    }
    return true;
  }
  return false;
}

/* ---------- cart badge + drawer ---------- */
export function updateCartBadge() {
  const n = cartCount();
  const badge = $("#cartCount");
  if (badge) {
    badge.textContent = String(n);
    badge.hidden = n === 0;
  }
  const dc = $("#cartDrawerCount");
  if (dc) dc.textContent = n ? `— ${n} item${n === 1 ? "" : "s"}` : "";
}

function ensureCartFoot() {
  const drawer = $("#cartDrawer");
  let foot = $("#cartFoot");
  if (!foot) {
    foot = document.createElement("div");
    foot.className = "cart-foot";
    foot.id = "cartFoot";
    drawer.appendChild(foot);
  }
  return foot;
}

export function renderCartDrawer() {
  const body = $("#cartDrawerBody");
  const foot = ensureCartFoot();
  if (!body) return;
  const items = getItems();
  updateCartBadge();

  if (!items.length) {
    body.innerHTML = `
      <div class="cart-empty">
        <p class="es-dagger" aria-hidden="true">†</p>
        <h3>Nothing here yet</h3>
        <p>Your cart is empty. The catalogue is not.</p>
        <a class="btn btn-bone" href="#/shop" data-close-cart>Explore the collection</a>
      </div>`;
    foot.style.display = "none";
    return;
  }
  foot.style.display = "";

  const subtotal = cartSubtotal();
  const remaining = Math.max(0, CONFIG.freeShippingThreshold - subtotal);
  const pct = Math.min(100, (subtotal / CONFIG.freeShippingThreshold) * 100);
  const shipMsg = remaining > 0
    ? `You’re <b>${money(remaining)}</b> from <b>free shipping</b>`
    : `<b>Free shipping unlocked.</b> † As it should be.`;

  body.innerHTML = `
    <div class="ship-progress">
      <p>${shipMsg}</p>
      <div class="ship-bar" role="progressbar" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100" aria-label="Progress to free shipping">
        <i style="width:${pct}%"></i>
      </div>
    </div>
    ${items.map((i) => {
      const p = getProduct(i.productId);
      if (!p) return "";
      return `
      <div class="cart-item" data-key="${escapeHtml(i.key)}">
        <a href="#/product/${p.id}" data-close-cart aria-label="View ${escapeHtml(p.shortName)}">
          <img src="${p.images[0]}" alt="${escapeHtml(p.name)}" loading="lazy">
        </a>
        <div>
          <p class="ci-name">${escapeHtml(p.shortName)}</p>
          <p class="ci-meta">${i.size ? `Size ${escapeHtml(i.size)} · ` : ""}${escapeHtml(catLabel(p.category))} × ${i.qty}</p>
          ${i.custom ? `<span class="ci-custom">“${escapeHtml(i.custom)}”</span>` : ""}
          <span class="ci-qty" aria-label="Quantity controls">
            <button type="button" data-dec aria-label="Decrease quantity">−</button>
            <output aria-label="Quantity">${i.qty}</output>
            <button type="button" data-inc aria-label="Increase quantity">+</button>
          </span>
        </div>
        <div class="ci-right">
          <span class="ci-price">${money(p.price * i.qty)}</span>
          <button type="button" class="ci-remove" data-remove>Remove</button>
        </div>
      </div>`;
    }).join("")}`;

  foot.innerHTML = `
    <div class="cart-subtotal"><span>Subtotal</span><strong>${money(subtotal)}</strong></div>
    <p class="cart-note">Shipping &amp; taxes calculated at checkout. Personalized pieces are made to order.</p>
    <a class="btn btn-bone btn-block" href="#/checkout" data-close-cart>Proceed to checkout</a>
    <div class="cart-foot-links">
      <a href="#/cart" data-close-cart>View cart</a>
      <button type="button" class="continue-link" data-close-cart>Continue shopping</button>
    </div>`;
}

export function openCart() {
  const drawer = $("#cartDrawer");
  const scrim = $("#scrim");
  renderCartDrawer();
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  if (scrim) scrim.hidden = false;
  document.body.classList.add("no-scroll");
  $("#cartClose")?.focus({ preventScroll: true });
}

export function closeCart() {
  const drawer = $("#cartDrawer");
  const scrim = $("#scrim");
  if (!drawer?.classList.contains("open")) return;
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  if (scrim) scrim.hidden = true;
  document.body.classList.remove("no-scroll");
}

export const cartIsOpen = () => $("#cartDrawer")?.classList.contains("open") || false;

/* ---------- branded 404 ---------- */
export function notFoundHTML() {
  return `
  <div class="page-enter">
    <div class="container" style="padding:6rem 0 8rem;text-align:center">
      <p style="font-family:var(--font-serif);font-size:3.4rem;color:var(--red-bright);line-height:1">†</p>
      <h1 style="font-family:var(--font-display);font-weight:400;text-transform:uppercase;font-size:clamp(2.4rem,7vw,4.5rem);margin:1.2rem 0 .8rem;line-height:1">Lost in <em style="font-family:var(--font-serif);font-style:italic;text-transform:none;color:var(--bone-dim)">the dark.</em></h1>
      <p style="color:var(--grey);font-family:var(--font-serif);font-style:italic;font-size:1.25rem;margin-bottom:2.2rem">Error 404 — this page doesn’t exist. It may have sold out with the last drop.</p>
      <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap">
        <a class="btn btn-bone" href="#/">Back home</a>
        <a class="btn btn-outline" href="#/shop">Browse the catalogue</a>
      </div>
    </div>
  </div>`;
}

/* Bind drawer-internal controls once */
let drawerBound = false;
export function bindCartDrawer() {
  if (drawerBound) return;
  drawerBound = true;
  const drawer = $("#cartDrawer");
  drawer?.addEventListener("click", (e) => {
    const closeEl = e.target.closest("[data-close-cart]");
    if (closeEl) {
      closeCart();
      return;
    }
    const row = e.target.closest(".cart-item");
    if (!row) return;
    const key = row.dataset.key;
    const item = getItems().find((i) => i.key === key);
    if (!item) return;
    if (e.target.closest("[data-inc]")) setQty(key, item.qty + 1);
    else if (e.target.closest("[data-dec]")) setQty(key, item.qty - 1);
    else if (e.target.closest("[data-remove]")) {
      removeItem(key);
      toast("Removed", "Item removed from your cart.");
    } else return;
    renderCartDrawer();
  });
}
