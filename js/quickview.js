/* ============================================================
   GOTHELLICA — quick view modal
   Opened from product cards (data-quickview). Shares the same
   size / customization / quantity logic as the product page.
   ============================================================ */

import { getProduct, money } from "./data.js";
import { $, $$, escapeHtml, catLabel, toast, openCart } from "./ui.js";
import { addItem } from "./cart.js";

let openerEl = null;
let onKeyDown = null;

export function openQuickView(id, opener = null) {
  const p = getProduct(id);
  if (!p) return;
  openerEl = opener;

  const needsSize = Array.isArray(p.sizes) && p.sizes.length > 0;
  const save = p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
  let selectedSize = null;
  let qty = 1;

  const root = $("#quickViewRoot");
  if (!root) return;

  root.innerHTML = `
  <div class="qv-backdrop" data-qv-backdrop>
    <div class="qv-modal" role="dialog" aria-modal="true" aria-labelledby="qvName">
      <button type="button" class="qv-close icon-btn" data-qv-close aria-label="Close quick view">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 5l14 14M19 5L5 19"/></svg>
      </button>
      <div class="qv-media">
        ${p.soldOut ? `<span class="pc-badge is-soldout">Sold out</span>` : p.badge === "new" ? `<span class="pc-badge is-new">New †</span>` : p.badge === "limited" ? `<span class="pc-badge is-limited">Limited</span>` : ""}
        <img src="${p.images[0]}" alt="${escapeHtml(p.name)}">
      </div>
      <div class="qv-body">
        <p class="eyebrow"><span class="dagger">†</span> ${catLabel(p.category)}${p.personalized ? " · Personalized" : ""}</p>
        <h3 id="qvName">${escapeHtml(p.name)}</h3>
        <p class="qv-price">${money(p.price)}${p.compareAt ? `<span class="compare">${money(p.compareAt)}</span><span class="save">−${save}%</span>` : ""}</p>
        <p class="qv-desc">${escapeHtml(p.description)}</p>

        ${needsSize ? `
        <div class="qv-field">
          <p class="qv-label">Size <span class="qv-chosen" id="qvSizeChosen"></span></p>
          <div class="size-row" role="radiogroup" aria-label="Choose size">
            ${p.sizes.map((s) => `<button type="button" class="size-btn" data-qv-size="${escapeHtml(s)}" role="radio" aria-checked="false">${escapeHtml(s)}</button>`).join("")}
          </div>
          <p class="field-error" id="qvSizeError">Choose a size first.</p>
        </div>` : ""}

        ${p.personalized ? `
        <div class="custom-box qv-custom">
          <label for="qvCustom">† Make it yours <em>— required for personalized pieces</em></label>
          <textarea id="qvCustom" maxlength="120" placeholder="${escapeHtml(p.customizationPlaceholder || "Tell us what to put on it…")}"></textarea>
          <p class="field-error" id="qvCustomError">Personalized pieces need your words — add a name, a word or a date.</p>
        </div>` : ""}

        <div class="qty-row qv-row">
          <span class="qty-stepper" aria-label="Quantity selector">
            <button type="button" id="qvDec" aria-label="Decrease quantity">−</button>
            <output id="qvQty" aria-label="Quantity">1</output>
            <button type="button" id="qvInc" aria-label="Increase quantity">+</button>
          </span>
          <button type="button" class="btn btn-bone btn-add" id="qvAdd" ${p.soldOut ? "disabled" : ""}>${p.soldOut ? "Sold out †" : "Add to cart †"}</button>
        </div>

        <a class="qv-full-link" href="#/product/${p.id}" data-qv-close>View full page →</a>
      </div>
    </div>
  </div>`;

  document.body.classList.add("no-scroll");
  const modal = $(".qv-modal", root);
  $(".qv-close", root)?.focus({ preventScroll: true });

  const close = () => closeQuickView();

  function onClick(e) {
    if (e.target.closest("[data-qv-close]")) { cleanup(); close(); return; }
    if (e.target === $(".qv-backdrop", root)) { cleanup(); close(); }
  }
  root.addEventListener("click", onClick);

  function cleanup() {
    root.removeEventListener("click", onClick);
    if (onKeyDown) document.removeEventListener("keydown", onKeyDown, true);
  }

  onKeyDown = (e) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      cleanup();
      closeQuickView();
    }
  };
  document.addEventListener("keydown", onKeyDown, true);

  // size selection
  $$("[data-qv-size]", root).forEach((btn) => {
    btn.addEventListener("click", () => {
      $$("[data-qv-size]", root).forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-checked", "false"); });
      btn.classList.add("active");
      btn.setAttribute("aria-checked", "true");
      selectedSize = btn.dataset.qvSize;
      const chosen = $("#qvSizeChosen", root);
      if (chosen) chosen.textContent = `— ${selectedSize}`;
      $("#qvSizeError", root)?.classList.remove("show");
    });
  });

  const qtyOut = $("#qvQty", root);
  $("#qvInc", root)?.addEventListener("click", () => { qty = Math.min(99, qty + 1); if (qtyOut) qtyOut.textContent = String(qty); });
  $("#qvDec", root)?.addEventListener("click", () => { qty = Math.max(1, qty - 1); if (qtyOut) qtyOut.textContent = String(qty); });

  $("#qvCustom", root)?.addEventListener("input", () => {
    $("#qvCustomError", root)?.classList.remove("show");
  });

  $("#qvAdd", root)?.addEventListener("click", () => {
    if (p.soldOut) return;
    if (needsSize && !selectedSize) {
      $("#qvSizeError", root)?.classList.add("show");
      return;
    }
    const customEl = $("#qvCustom", root);
    const custom = customEl ? customEl.value : "";
    if (p.personalized && custom.trim().length < 2) {
      const err = $("#qvCustomError", root);
      err?.classList.add("show");
      $(".qv-custom", root)?.classList.remove("shake");
      void $(".qv-custom", root)?.offsetWidth;
      $(".qv-custom", root)?.classList.add("shake");
      customEl?.focus();
      return;
    }
    addItem(p, { size: selectedSize, qty, custom });
    cleanup();
    closeQuickView(false);
    openCart();
    toast("Added to cart", `${p.shortName}${selectedSize ? ` · ${selectedSize}` : ""} × ${qty}`, {
      actionLabel: "Checkout",
      onAction: () => { location.hash = "#/checkout"; },
    });
  });

  // clicking "view full page" must also release the scroll lock
  $(".qv-full-link", root)?.addEventListener("click", () => {
    cleanup();
    root.innerHTML = "";
    document.body.classList.remove("no-scroll");
  });
}

export function closeQuickView(refocus = true) {
  const root = $("#quickViewRoot");
  if (root) root.innerHTML = "";
  document.body.classList.remove("no-scroll");
  if (refocus && openerEl && document.contains(openerEl)) {
    openerEl.focus({ preventScroll: true });
  }
  openerEl = null;
}

export const quickViewOpen = () => Boolean($("#quickViewRoot")?.innerHTML.trim());
