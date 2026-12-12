/* ============================================================
   GOTHELLICA — application entry
   Hash router (#/, #/shop, #/product/:id, #/checkout),
   header/menu/search/cart wiring, global click delegation.
   ============================================================ */

import { $, $$ } from "./ui.js";
import {
  bindImageFallback, initReveal, updateCartBadge, updateWishBadge, renderCartDrawer,
  openCart, closeCart, bindCartDrawer, handleCardActions, toast, notFoundHTML,
} from "./ui.js";
import { addItem } from "./cart.js";
import { renderHome, bindNewsletter } from "./pages/home.js";
import { renderShop, bindShop } from "./pages/shop.js";
import { renderProduct, bindProduct } from "./pages/product.js";
import { renderCheckout, bindCheckout } from "./pages/checkout.js";
import { renderWishlist, bindWishlist } from "./pages/wishlist.js";
import { renderCartPage, bindCartPage } from "./pages/cartpage.js";
import { renderJournal, renderArticle } from "./pages/journal.js";
import { renderCollection } from "./pages/collection.js";
import { openQuickView, closeQuickView } from "./quickview.js";
import { initCursor } from "./cursor.js";

const app = $("#app");
let pendingAnchor = null;

function parseHash() {
  const raw = location.hash.replace(/^#/, "") || "/";
  const [pathPart, queryPart] = raw.split("?");
  const params = Object.fromEntries(new URLSearchParams(queryPart || ""));
  const segments = pathPart.split("/").filter(Boolean);
  return { segments, params, path: "/" + segments.join("/") };
}

function setActiveNav(route, params, segments = []) {
  $$("[data-nav]").forEach((a) => {
    const key = a.dataset.nav;
    let active = false;
    if (key === "home") active = route === "home";
    else if (key === "shop") active = route === "shop" && !params.cat;
    else active = (route === "shop" && params.cat === key) || (route === "collection" && segments[1] === key);
    a.classList.toggle("active", active);
  });
}

/* brief analog-static flash on route change (skipped on first load / reduced motion) */
let firstRender = true;
function flashTransition() {
  if (firstRender) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const el = $("#pageTransition");
  if (!el) return;
  el.classList.remove("go");
  void el.offsetWidth;
  el.classList.add("go");
}

function render() {
  const { segments, params } = parseHash();
  closeMobileMenu();
  closeCart();
  closeQuickView(false);
  closeSearch(false);

  let route = "home";
  let html = "";
  let binder = null;

  if (segments[0] === "shop") {
    route = "shop";
    html = renderShop(params);
    binder = () => bindShop(params);
  } else if (segments[0] === "product" && segments[1]) {
    route = "product";
    html = renderProduct(segments[1]);
    binder = () => bindProduct(segments[1]);
  } else if (segments[0] === "checkout") {
    route = "checkout";
    html = renderCheckout();
    binder = bindCheckout;
  } else if (segments[0] === "wishlist") {
    route = "wishlist";
    html = renderWishlist();
    binder = bindWishlist;
  } else if (segments[0] === "cart") {
    route = "cart";
    html = renderCartPage();
    binder = bindCartPage;
  } else if (segments[0] === "journal" && segments[1]) {
    route = "journal-article";
    html = renderArticle(segments[1]);
  } else if (segments[0] === "journal") {
    route = "journal";
    html = renderJournal();
  } else if (segments[0] === "collection" && segments[1]) {
    route = "collection";
    html = renderCollection(segments[1]);
  } else if (segments.length === 0) {
    route = "home";
    html = renderHome();
    binder = bindNewsletter;
  } else {
    route = "404";
    html = notFoundHTML();
  }

  flashTransition();
  firstRender = false;
  app.innerHTML = html;
  setActiveNav(route, params, segments);
  binder?.();
  initReveal();

  if (pendingAnchor) {
    const target = document.getElementById(pendingAnchor);
    pendingAnchor = null;
    if (target) {
      requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth", block: "start" }));
      return;
    }
  }
  window.scrollTo({ top: 0, behavior: "auto" });
}

/* ---------- header search ---------- */
function closeSearch(refocus = true) {
  const panel = $("#headerSearch");
  const btn = $("#searchBtn");
  if (!panel || panel.hidden) return;
  panel.hidden = true;
  btn?.setAttribute("aria-expanded", "false");
  if (refocus) btn?.focus({ preventScroll: true });
}

function bindHeader() {
  $("#searchBtn")?.addEventListener("click", () => {
    const panel = $("#headerSearch");
    const btn = $("#searchBtn");
    if (!panel) return;
    const opening = panel.hidden;
    panel.hidden = !opening;
    btn?.setAttribute("aria-expanded", String(opening));
    if (opening) $("#headerSearchInput")?.focus();
  });

  $("#headerSearchForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = $("#headerSearchInput")?.value.trim() || "";
    closeSearch(false);
    location.hash = q ? `#/shop?q=${encodeURIComponent(q)}` : "#/shop";
  });

  $("#cartBtn")?.addEventListener("click", openCart);
  $("#cartClose")?.addEventListener("click", closeCart);
  $("#scrim")?.addEventListener("click", closeCart);

  $("#menuBtn")?.addEventListener("click", () => {
    const menu = $("#mobileMenu");
    if (!menu) return;
    menu.hidden = false;
    document.body.classList.add("no-scroll");
    $("#menuBtn")?.setAttribute("aria-expanded", "true");
    $("#mmClose")?.focus({ preventScroll: true });
  });
  $("#mmClose")?.addEventListener("click", closeMobileMenu);
}

function closeMobileMenu() {
  const menu = $("#mobileMenu");
  if (!menu || menu.hidden) return;
  menu.hidden = true;
  document.body.classList.remove("no-scroll");
  $("#menuBtn")?.setAttribute("aria-expanded", "false");
}

/* Anchor-scroll links (Manifesto / Collections / Newsletter) */
function handleGoto(link) {
  const anchor = link.dataset.goto;
  if (!anchor) return;
  const { segments } = parseHash();
  const onHome = segments.length === 0;
  closeMobileMenu();
  if (onHome) {
    document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    pendingAnchor = anchor;
    location.hash = "#/";
  }
}

/* ---------- global delegation ---------- */
function bindGlobal() {
  document.addEventListener("click", (e) => {
    const goto = e.target.closest("[data-goto]");
    if (goto) {
      e.preventDefault();
      handleGoto(goto);
      return;
    }
    if (e.target.closest("#mobileMenu a")) closeMobileMenu();

    const qvBtn = e.target.closest("[data-quickview]");
    if (qvBtn) {
      e.preventDefault();
      openQuickView(qvBtn.dataset.quickview, qvBtn);
      return;
    }

    const handled = handleCardActions(e, (product) => {
      addItem(product, { qty: 1 });
      renderCartDrawer();
      toast("Added to cart", `${product.shortName} × 1`, {
        actionLabel: "View cart",
        onAction: openCart,
      });
    });
    if (handled) updateCartBadge();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if ($("#quickViewRoot")?.innerHTML.trim()) { closeQuickView(); return; }
      closeCart();
      closeMobileMenu();
      closeSearch(false);
    }
  });

  // keeps header badge + drawer in sync after cart mutations elsewhere
  document.addEventListener("gothellica:cart-changed", () => {
    updateCartBadge();
    renderCartDrawer();
  });
}

/* ---------- boot ---------- */
bindImageFallback();
initCursor();
bindHeader();
bindCartDrawer();
bindGlobal();
updateCartBadge();
updateWishBadge();
renderCartDrawer();
window.addEventListener("hashchange", render);
render();
