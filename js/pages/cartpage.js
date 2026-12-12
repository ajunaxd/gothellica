/* GOTHELLICA — cart page (#/cart). The mini drawer remains the quick path;
   this page is the full view reached via "View cart". */
import { getProduct, money, CONFIG } from "../data.js";
import { $, escapeHtml, catLabel, updateCartBadge, toast } from "../ui.js";
import { getItems, cartSubtotal, setQty, removeItem } from "../cart.js";
import { shippingFor } from "../cart.js";

function contentHTML() {
  const items = getItems();
  if (!items.length) {
    return `
      <div class="empty-state">
        <p class="es-dagger" aria-hidden="true">†</p>
        <h3>Nothing here yet</h3>
        <p>Your cart is empty. The catalogue is not.</p>
        <a class="btn btn-bone" href="#/shop">Explore the collection</a>
      </div>`;
  }
  const subtotal = cartSubtotal();
  const ship = shippingFor("standard", subtotal);
  return `
  <div class="cart-page-list">
    ${items.map((i) => {
      const p = getProduct(i.productId);
      if (!p) return "";
      return `
      <div class="cart-item cart-item-page" data-key="${escapeHtml(i.key)}">
        <a href="#/product/${p.id}" aria-label="View ${escapeHtml(p.shortName)}">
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
    }).join("")}
  </div>
  <div class="cart-page-summary">
    <div class="sum-row"><span>Subtotal</span><span>${money(subtotal)}</span></div>
    <div class="sum-row"><span>Shipping (standard)</span><span>${ship === 0 ? `<span class="sum-free">FREE †</span>` : money(ship)}</span></div>
    <div class="sum-row total"><span>Total</span><strong>${money(subtotal + ship)}</strong></div>
    <p class="cart-note">Free standard shipping over ${money(CONFIG.freeShippingThreshold)}. Personalized pieces are made to order.</p>
    <a class="btn btn-bone btn-block" href="#/checkout">Proceed to checkout</a>
    <a class="continue-link" href="#/shop">Continue shopping</a>
  </div>`;
}

export function renderCartPage() {
  return `
  <div class="page-enter">
    <section class="page-hero">
      <div class="container">
        <p class="crumbs rv"><a href="#/">Home</a><span>†</span><span class="here">Cart</span></p>
        <h1 class="rv rv-d1">Your <em>cart</em></h1>
        <p class="page-sub rv rv-d2">Everything you’ve gathered — adjust quantities or seal the ritual at checkout.</p>
      </div>
    </section>
    <section class="shop-section">
      <div class="container"><div id="cartPageRoot">${contentHTML()}</div></div>
    </section>
  </div>`;
}

export function bindCartPage() {
  const root = $("#cartPageRoot");
  if (!root) return;
  root.addEventListener("click", (e) => {
    const row = e.target.closest(".cart-item-page");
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
    updateCartBadge();
    root.innerHTML = contentHTML();
  });
}
