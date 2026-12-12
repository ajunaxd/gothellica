/* GOTHELLICA — wishlist page */
import { PRODUCTS } from "../data.js";
import { $, productCard, initReveal } from "../ui.js";
import { getWishlistIds } from "../cart.js";

function gridHTML() {
  const ids = new Set(getWishlistIds());
  const saved = PRODUCTS.filter((p) => ids.has(p.id));
  if (!saved.length) {
    return `
      <div class="empty-state">
        <p class="es-dagger" aria-hidden="true">†</p>
        <h3>Nothing saved yet</h3>
        <p>Tap the heart on any piece to keep it here — for later, for darker days.</p>
        <a class="btn btn-bone" href="#/shop">Browse the catalogue</a>
      </div>`;
  }
  return `<div class="product-grid">${saved.map((p, i) => productCard(p, `rv-d${(i % 3) + 1}`)).join("")}</div>`;
}

export function renderWishlist() {
  return `
  <div class="page-enter">
    <section class="page-hero">
      <div class="container">
        <p class="crumbs rv"><a href="#/">Home</a><span>†</span><span class="here">Wishlist</span></p>
        <h1 class="rv rv-d1">Saved <em>pieces</em></h1>
        <p class="page-sub rv rv-d2">Everything you kept for later lives here — on this device, no account needed.</p>
      </div>
    </section>
    <section class="shop-section">
      <div class="container"><div id="wishGrid">${gridHTML()}</div></div>
    </section>
  </div>`;
}

export function bindWishlist() {
  const wrap = $("#wishGrid");
  if (!wrap) return;
  // heart toggles (handled globally) re-render the grid just after the toggle lands
  wrap.addEventListener("click", (e) => {
    if (!e.target.closest("[data-wish]")) return;
    setTimeout(() => {
      if (document.contains(wrap)) {
        wrap.innerHTML = gridHTML();
        initReveal();
      }
    }, 0);
  });
}
