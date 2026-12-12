/* ============================================================
   GOTHELLICA — checkout
   DEMO CHECKOUT: no payment provider is configured, so no
   payment is taken. The order is recorded locally only and
   would be POSTed to an order service in production.

   Payment integration point: replace `submitOrder()` with a
   call to your payment provider (Stripe Checkout, PayPal, …)
   and its order-confirmation endpoint.
   ============================================================ */

import { getProduct, money, CONFIG } from "../data.js";
import { $, $$, escapeHtml, catLabel, toast } from "../ui.js";
import { getItems, cartSubtotal, shippingFor, clearCart } from "../cart.js";

const COUNTRIES = ["United Kingdom", "United States", "Germany", "France", "Netherlands", "Spain", "Italy", "Canada", "Australia", "Other"];

function orderTotals(method) {
  const subtotal = cartSubtotal();
  const shipping = shippingFor(method, subtotal);
  return { subtotal, shipping, total: subtotal + shipping };
}

function summaryHTML(method) {
  const items = getItems();
  const { subtotal, shipping, total } = orderTotals(method);
  return `
    <h2>Order summary</h2>
    ${items.map((i) => {
      const p = getProduct(i.productId);
      if (!p) return "";
      return `
      <div class="sum-item">
        <img src="${p.images[0]}" alt="" loading="lazy">
        <div>
          <p class="si-name">${escapeHtml(p.shortName)}</p>
          <p class="si-meta">${i.size ? `Size ${escapeHtml(i.size)} · ` : ""}Qty ${i.qty}${i.custom ? `<br><em style="font-family:var(--font-serif)">“${escapeHtml(i.custom)}”</em>` : ""}</p>
        </div>
        <span style="font-weight:700">${money(p.price * i.qty)}</span>
      </div>`;
    }).join("")}
    <div style="margin-top:1.1rem">
      <div class="sum-row"><span>Subtotal</span><span>${money(subtotal)}</span></div>
      <div class="sum-row"><span>Shipping (${method === "express" ? "Express" : "Standard"})</span>
        <span>${shipping === 0 ? `<span class="sum-free">FREE †</span>` : money(shipping)}</span></div>
      <div class="sum-row total"><span>Total</span><strong>${money(total)}</strong></div>
    </div>
    <p class="co-secure-note">
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
      Demo checkout — no payment is processed or stored.
    </p>`;
}

export function renderCheckout() {
  if (!getItems().length) {
    return `
    <div class="page-enter">
      <div class="container" style="padding:6rem 0 8rem;text-align:center">
        <p style="font-family:var(--font-serif);font-size:3rem;color:var(--red-bright)">†</p>
        <h1 style="font-family:var(--font-display);font-weight:400;text-transform:uppercase;font-size:2.4rem;margin:1rem 0">Nothing to check out</h1>
        <p style="color:var(--grey);font-family:var(--font-serif);font-style:italic;font-size:1.2rem;margin-bottom:2rem">Your cart is empty. Fix that first.</p>
        <a class="btn btn-bone" href="#/shop">Browse the catalogue</a>
      </div>
    </div>`;
  }

  return `
  <div class="page-enter">
    <section class="page-hero">
      <div class="container">
        <p class="crumbs"><a href="#/">Home</a><span>†</span><a href="#/shop">Shop</a><span>†</span><span class="here">Checkout</span></p>
        <h1>Final <em>ritual</em></h1>
        <p class="page-sub">Almost yours. Details below — then it ships into the dark.</p>
      </div>
    </section>

    <div class="container">
      <form class="checkout-layout" id="checkoutForm" novalidate>
        <div>
          <div class="co-block">
            <h2><span class="step-num">i.</span> Your details</h2>
            <div class="form-grid">
              <div class="field">
                <label for="coName">Full name <span class="req">†</span></label>
                <input id="coName" name="name" type="text" autocomplete="name" placeholder="Morgana Vane">
                <span class="err" data-err="name">Tell us your name.</span>
              </div>
              <div class="field">
                <label for="coEmail">Email <span class="req">†</span></label>
                <input id="coEmail" name="email" type="email" autocomplete="email" placeholder="you@nightmail.com">
                <span class="err" data-err="email">A valid email, so your order can find you.</span>
              </div>
              <div class="field">
                <label for="coPhone">Phone <span class="req">†</span></label>
                <input id="coPhone" name="phone" type="tel" autocomplete="tel" placeholder="+44 7000 000000">
                <span class="err" data-err="phone">We need a phone number for delivery.</span>
              </div>
              <div class="field">
                <label for="coCountry">Country <span class="req">†</span></label>
                <select id="coCountry" name="country">
                  <option value="">Select country…</option>
                  ${COUNTRIES.map((c) => `<option>${c}</option>`).join("")}
                </select>
                <span class="err" data-err="country">Choose a country.</span>
              </div>
              <div class="field full">
                <label for="coAddress">Delivery address <span class="req">†</span></label>
                <input id="coAddress" name="address" type="text" autocomplete="street-address" placeholder="13 Hollow Lane, Flat 2">
                <span class="err" data-err="address">Where is this darkness being delivered?</span>
              </div>
              <div class="field">
                <label for="coCity">City <span class="req">†</span></label>
                <input id="coCity" name="city" type="text" autocomplete="address-level2" placeholder="London">
                <span class="err" data-err="city">City required.</span>
              </div>
              <div class="field">
                <label for="coPostcode">Postal / ZIP code <span class="req">†</span></label>
                <input id="coPostcode" name="postcode" type="text" autocomplete="postal-code" placeholder="E2 8DA">
                <span class="err" data-err="postcode">Postal code required.</span>
              </div>
              <div class="field full">
                <label for="coNotes">Order notes <span style="color:var(--grey);text-transform:none;letter-spacing:0">(optional)</span></label>
                <textarea id="coNotes" name="notes" rows="2" placeholder="Anything the courier should know…"></textarea>
              </div>
            </div>
          </div>

          <div class="co-block">
            <h2><span class="step-num">ii.</span> Delivery</h2>
            <label class="ship-option active" data-method="standard">
              <input type="radio" name="shipMethod" value="standard" checked>
              <span class="so-body"><strong>Standard</strong><p>2–5 business days · tracked</p></span>
              <span class="so-price" id="standardPrice">${orderTotals("standard").shipping === 0 ? "FREE †" : money(orderTotals("standard").shipping)}</span>
            </label>
            <label class="ship-option" data-method="express">
              <input type="radio" name="shipMethod" value="express">
              <span class="so-body"><strong>Express</strong><p>1–2 business days · priority handling</p></span>
              <span class="so-price">${money(CONFIG.expressShipping)}</span>
            </label>
            <p style="font-size:.82rem;color:var(--grey)">Free standard shipping on orders over ${money(CONFIG.freeShippingThreshold)}.</p>
          </div>

          <div class="co-block">
            <h2><span class="step-num">iii.</span> Payment</h2>
            <div class="payment-box">
              <p class="pb-dagger" aria-hidden="true">†</p>
              <h3>Payment coming soon</h3>
              <p>Online payment is not yet configured for GOTHELLICA. This demo checkout records your order locally — <b>no card is taken and nothing is charged.</b></p>
              <p class="pb-note">You will not be charged in this demo</p>
            </div>
          </div>

          <button type="submit" class="btn btn-bone btn-block" id="placeOrderBtn" style="padding:1.25rem">Place order — demo †</button>
          <p class="co-secure-note" style="margin-top:1rem">Demo mode: placing this order saves it in your browser only.</p>
        </div>

        <aside class="summary-panel" id="summaryPanel" aria-label="Order summary">
          ${summaryHTML("standard")}
        </aside>
      </form>
    </div>
  </div>`;
}

/* Validation helpers */
const validators = {
  name: (v) => v.trim().length >= 2,
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
  phone: (v) => v.replace(/[^\d+]/g, "").length >= 7,
  country: (v) => v !== "",
  address: (v) => v.trim().length >= 5,
  city: (v) => v.trim().length >= 2,
  postcode: (v) => v.trim().length >= 3,
};

function setFieldError(key, invalid) {
  const input = $(`#co${key[0].toUpperCase() + key.slice(1)}`);
  const err = $(`[data-err="${key}"]`);
  input?.classList.toggle("invalid", invalid);
  err?.classList.toggle("show", invalid);
}

export function bindCheckout() {
  const form = $("#checkoutForm");
  if (!form) return;

  // Shipping method toggle → refresh totals
  form.addEventListener("change", (e) => {
    if (e.target.name !== "shipMethod") return;
    const method = e.target.value;
    $$(".ship-option").forEach((o) => o.classList.toggle("active", o.dataset.method === method));
    const panel = $("#summaryPanel");
    if (panel) panel.innerHTML = summaryHTML(method === "express" ? "express" : "standard");
  });

  // Live-clear errors as the customer types
  form.addEventListener("input", (e) => {
    const key = e.target.name;
    if (key && validators[key]) setFieldError(key, false);
  });

  form.addEventListener("change", (e) => {
    const key = e.target.name;
    if (key && validators[key]) setFieldError(key, false);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    let firstBad = null;
    Object.keys(validators).forEach((key) => {
      const bad = !validators[key](data[key] || "");
      setFieldError(key, bad);
      if (bad && !firstBad) firstBad = key;
    });
    if (firstBad) {
      toast("Almost there", "A few fields need attention before we seal this.");
      $(`#co${firstBad[0].toUpperCase() + firstBad.slice(1)}`)?.focus();
      return;
    }
    // brief sealing state, then record the (demo) order
    const btn = $("#placeOrderBtn");
    if (btn) {
      btn.disabled = true;
      btn.textContent = "Sealing your order †";
    }
    setTimeout(() => submitOrder(data), 650);
  });
}

/* ------------------------------------------------------------
   Order submission (demo).
   PRODUCTION: POST this payload to your order service /
   payment provider here, e.g.
     const res = await fetch("/api/orders", { method: "POST", body: JSON.stringify(payload) });
   ------------------------------------------------------------ */
function submitOrder(data) {
  const method = data.shipMethod === "express" ? "express" : "standard";
  const { subtotal, shipping, total } = orderTotals(method);
  const items = getItems().map((i) => {
    const p = getProduct(i.productId);
    return {
      productId: i.productId,
      name: p?.name || "",
      size: i.size,
      custom: i.custom,
      qty: i.qty,
      unitPrice: p?.price || 0,
    };
  });

  const order = {
    id: `GH-${Date.now().toString(36).toUpperCase()}`,
    placedAt: new Date().toISOString(),
    customer: {
      name: data.name?.trim(), email: data.email?.trim(), phone: data.phone?.trim(),
      address: data.address?.trim(), city: data.city?.trim(),
      postcode: data.postcode?.trim(), country: data.country?.trim(),
      notes: data.notes?.trim() || "",
    },
    items,
    shippingMethod: method,
    subtotal, shipping, total,
    paymentStatus: "not_configured_demo",
  };

  try {
    const past = JSON.parse(localStorage.getItem("gothellica_orders_v1") || "[]");
    past.push(order);
    localStorage.setItem("gothellica_orders_v1", JSON.stringify(past));
  } catch { /* ignore */ }

  clearCart();
  renderConfirmation(order);
}

function renderConfirmation(order) {
  const app = $("#app");
  if (!app) return;
  app.innerHTML = `
  <div class="page-enter">
    <div class="container">
      <div class="confirm-wrap">
        <p class="confirm-dagger" aria-hidden="true">†</p>
        <h1>Sealed in <em>the dark.</em></h1>
        <p class="confirm-order">Order ${escapeHtml(order.id)} · ${escapeHtml(order.customer.name)}</p>
        <div class="confirm-box">
          <p><b>This is a demo confirmation.</b> No payment was taken — GOTHELLICA’s payment provider isn’t wired up yet. In the live store this is where your chosen payment method (card, PayPal, etc.) would be charged.</p>
          <p>Demo order <b>${escapeHtml(order.id)}</b> for <b>${escapeHtml(order.customer.email)}</b> — ${order.items.length} item${order.items.length === 1 ? "" : "s"}, total <b>${money(order.total)}</b> (${order.shippingMethod} delivery to ${escapeHtml(order.customer.city)}, ${escapeHtml(order.customer.country)}). ${order.items.some((i) => i.custom) ? "Personalized pieces will be made to order (3–5 days)." : ""}</p>
          <p>A confirmation would normally be emailed to you. Keep shopping — the drop won’t wait.</p>
        </div>
        <a class="btn btn-bone" href="#/shop">Continue shopping</a>
      </div>
    </div>
  </div>`;
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  // refresh badge/cart UI
  document.dispatchEvent(new CustomEvent("gothellica:cart-changed"));
  toast("Order recorded", `${order.id} — demo only, no payment taken.`);
}
