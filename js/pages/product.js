/* GOTHELLICA — product detail */
import { getProduct, relatedProducts, money, CONFIG } from "../data.js";
import { $, $$, productCard, escapeHtml, catLabel, toast, openCart, refreshWishButtons } from "../ui.js";
import { addItem, isWished } from "../cart.js";

export function renderProduct(id) {
  const p = getProduct(id);
  if (!p) {
    return `
    <div class="page-enter">
      <div class="container" style="padding:6rem 0;text-align:center">
        <p class="es-dagger" style="font-family:var(--font-serif);font-size:3rem;color:var(--red-bright)">†</p>
        <h1 style="font-family:var(--font-display);font-weight:400;text-transform:uppercase;font-size:2.4rem;margin:1rem 0">This piece has vanished</h1>
        <p style="color:var(--grey);font-family:var(--font-serif);font-style:italic;font-size:1.2rem;margin-bottom:2rem">It may have sold out — small batches do that.</p>
        <a class="btn btn-bone" href="#/shop">Back to the catalogue</a>
      </div>
    </div>`;
  }

  const save = p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
  const related = relatedProducts(p, 4);
  const wished = isWished(p.id);
  const needsSize = Array.isArray(p.sizes) && p.sizes.length > 0;

  return `
  <div class="page-enter">
    <section class="page-hero" style="padding-bottom:0;border-bottom:none">
      <div class="container">
        <p class="crumbs"><a href="#/">Home</a><span>†</span><a href="#/shop?cat=${p.category}">${catLabel(p.category)}</a><span>†</span><span class="here">${escapeHtml(p.shortName)}</span></p>
      </div>
    </section>

    <div class="container">
      <div class="product-layout">
        <div class="pd-gallery rv">
          <div class="pd-main">
            ${p.badge === "new" ? `<span class="pc-badge is-new">New †</span>` : p.badge === "limited" ? `<span class="pc-badge is-limited">Limited</span>` : ""}
            <img id="pdMainImg" src="${p.images[0]}" alt="${escapeHtml(p.name)}">
          </div>
          <div class="pd-thumbs" role="group" aria-label="Product images">
            ${p.images.map((src, i) => `
              <button type="button" class="pd-thumb ${i === 0 ? "active" : ""}" data-thumb="${escapeHtml(src)}" aria-label="View image ${i + 1}">
                <img src="${src}" alt="" loading="lazy">
              </button>`).join("")}
          </div>
        </div>

        <div class="pd-info rv rv-d1">
          <p class="eyebrow"><span class="dagger">†</span> ${catLabel(p.category)} ${p.personalized ? "· Personalized" : ""}</p>
          <h1>${escapeHtml(p.name)}</h1>
          <div class="pd-price-row">
            <p class="pd-price">${money(p.price)}${p.compareAt ? `<span class="compare">${money(p.compareAt)}</span><span class="save">Save ${save}%</span>` : ""}</p>
          </div>
          <p class="pd-desc">${escapeHtml(p.description)}</p>

          ${needsSize ? `
          <div class="pd-field" id="sizeField">
            <div class="pd-field-label">
              <span>${p.category === "jewelry" && p.sizes.includes("6") ? "Ring size (US)" : p.sizes.includes("cm") ? "Chain length" : "Size"}</span>
              <span class="chosen" id="sizeChosen">required †</span>
            </div>
            <div class="size-row" role="radiogroup" aria-label="Choose size">
              ${p.sizes.map((s) => `<button type="button" class="size-btn" data-size="${escapeHtml(s)}" role="radio" aria-checked="false">${escapeHtml(s)}</button>`).join("")}
            </div>
            <p class="field-error" id="sizeError">Choose a size first — even darkness has dimensions.</p>
          </div>` : ""}

          ${p.personalized ? `
          <div class="custom-box" id="customBox">
            <label for="customInput">† Make it yours <em>— ${escapeHtml(p.customizationLabel || "your customization")} · required</em></label>
            <textarea id="customInput" maxlength="120" placeholder="${escapeHtml(p.customizationPlaceholder || "Tell us what to put on it…")}" aria-describedby="customCount customError"></textarea>
            <p class="field-error" id="customError">Personalized pieces need your words — add a name, a word or a date first.</p>
            <p class="custom-count" id="customCount">0 / 120</p>
          </div>` : ""}

          <div class="qty-row">
            <span class="qty-stepper" aria-label="Quantity selector">
              <button type="button" id="qtyDec" aria-label="Decrease quantity">−</button>
              <output id="qtyOut" aria-label="Quantity">1</output>
              <button type="button" id="qtyInc" aria-label="Increase quantity">+</button>
            </span>
            <button type="button" class="btn btn-bone btn-add" id="addToCartBtn" ${p.soldOut ? "disabled" : ""}>${p.soldOut ? "Sold out †" : "Add to cart †"}</button>
          </div>

          ${!p.soldOut ? `<p class="pd-review" id="pdReview" aria-live="polite"></p>` : `<p class="pd-review is-soldout-note">This piece has sold out — small batches retire. The next drop is coming.</p>`}

          <div class="pd-meta">
            <span><b>SKU</b> · ${escapeHtml(p.sku)}</span>
            <span><b>Shipping</b> · Free over ${money(CONFIG.freeShippingThreshold)}${p.personalized ? " · Made to order, ships in 3–5 days" : ""}</span>
            <span><b>Returns</b> · 30 days on non-personalized pieces</span>
          </div>

          <button type="button" class="btn btn-outline btn-block" id="pdWishBtn" style="margin-top:1.4rem" data-wish="${p.id}" aria-pressed="${wished}">
            ${wished ? "† Saved to wishlist" : "Save to wishlist"}
          </button>

          <div class="pd-accordions">
            <details open>
              <summary>Details</summary>
              <div class="acc-body"><ul>${p.details.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}</ul></div>
            </details>
            <details>
              <summary>Shipping &amp; returns</summary>
              <div class="acc-body">
                <p>Orders ship within 1–3 business days (personalized: 3–5, made to order). Standard shipping ${money(CONFIG.standardShipping)}, free over ${money(CONFIG.freeShippingThreshold)}. Express available at checkout.</p>
                <p style="margin-top:.6rem">Non-personalized pieces can be returned within 30 days. Personalized pieces are final sale unless faulty — if we misprint your words, we remake it free.</p>
              </div>
            </details>
            <details>
              <summary>Care</summary>
              <div class="acc-body"><p>Wash cold, inside out. Hang dry in the dark — literally. Treat it like the artifact it is.</p></div>
            </details>
          </div>
        </div>
      </div>
    </div>

    <div class="sticky-addbar" id="stickyAddbar">
      <div>
        <p class="sab-name">${escapeHtml(p.shortName)}</p>
        <p class="sab-price">${money(p.price)}</p>
      </div>
      <button type="button" class="btn btn-bone btn-sm" id="stickyAddBtn" ${p.soldOut ? "disabled" : ""}>${p.soldOut ? "Sold out †" : "Add †"}</button>
    </div>

    <section class="section" style="border-top:1px solid var(--line);padding-top:clamp(3.5rem,7vw,6rem)">
      <div class="container">
        <div class="section-head rv">
          <div>
            <p class="eyebrow"><span class="dagger">†</span> Complete the ritual</p>
            <h2>Related <em>pieces</em></h2>
          </div>
          <a class="section-link" href="#/shop?cat=${p.category}">More ${catLabel(p.category).toLowerCase()} →</a>
        </div>
        <div class="product-grid">${related.map((r, i) => productCard(r, `rv-d${(i % 3) + 1}`)).join("")}</div>
      </div>
    </section>
  </div>`;
}

export function bindProduct(id) {
  const p = getProduct(id);
  if (!p) return;

  let selectedSize = null;
  let qty = 1;
  const needsSize = Array.isArray(p.sizes) && p.sizes.length > 0;

  /* gallery */
  const mainImg = $("#pdMainImg");
  $$(".pd-thumb").forEach((thumb) => {
    thumb.addEventListener("click", () => {
      if (!mainImg || thumb.dataset.thumb === mainImg.getAttribute("src")) return;
      $$(".pd-thumb").forEach((t) => t.classList.remove("active"));
      thumb.classList.add("active");
      mainImg.classList.add("fading");
      setTimeout(() => {
        mainImg.src = thumb.dataset.thumb;
        mainImg.onload = () => mainImg.classList.remove("fading");
        setTimeout(() => mainImg.classList.remove("fading"), 350);
      }, 160);
    });
  });

  /* live review line — confirms size / qty / customization before adding */
  const customInput = $("#customInput");
  function updateReview() {
    const el = $("#pdReview");
    if (!el) return;
    const parts = [];
    if (needsSize) parts.push(selectedSize ? `Size ${selectedSize}` : "Size — not chosen");
    parts.push(`Qty ${qty}`);
    if (p.personalized) {
      const txt = (customInput?.value || "").trim();
      parts.push(txt ? `“${txt}”` : "Your words — not added yet");
    }
    el.textContent = `† Your ritual: ${parts.join(" · ")}`;
    el.classList.toggle("is-ready", (!needsSize || selectedSize) && (!p.personalized || (customInput?.value || "").trim().length >= 2));
  }

  /* size */
  $$(".size-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".size-btn").forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-checked", "false"); });
      btn.classList.add("active");
      btn.setAttribute("aria-checked", "true");
      selectedSize = btn.dataset.size;
      const chosen = $("#sizeChosen");
      if (chosen) chosen.textContent = selectedSize;
      $("#sizeError")?.classList.remove("show");
      updateReview();
    });
  });

  /* qty */
  const qtyOut = $("#qtyOut");
  $("#qtyInc")?.addEventListener("click", () => { qty = Math.min(99, qty + 1); if (qtyOut) qtyOut.textContent = String(qty); updateReview(); });
  $("#qtyDec")?.addEventListener("click", () => { qty = Math.max(1, qty - 1); if (qtyOut) qtyOut.textContent = String(qty); updateReview(); });

  /* customization counter + review */
  customInput?.addEventListener("input", () => {
    const c = $("#customCount");
    if (c) c.textContent = `${customInput.value.length} / 120`;
    if (customInput.value.trim().length >= 2) $("#customError")?.classList.remove("show");
    updateReview();
  });
  updateReview();

  function doAdd() {
    if (p.soldOut) return;
    if (p.personalized && (customInput?.value || "").trim().length < 2) {
      const box = $("#customBox");
      $("#customError")?.classList.add("show");
      box?.classList.remove("shake");
      void box?.offsetWidth;
      box?.classList.add("shake");
      box?.scrollIntoView({ behavior: "smooth", block: "center" });
      customInput?.focus({ preventScroll: true });
      return;
    }
    if (needsSize && !selectedSize) {
      const field = $("#sizeField");
      $("#sizeError")?.classList.add("show");
      field?.classList.remove("shake");
      void field?.offsetWidth;
      field?.classList.add("shake");
      field?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    addItem(p, { size: selectedSize, qty, custom: customInput?.value || "" });
    openCart();
    toast("Added to cart", `${p.shortName}${selectedSize ? ` · ${selectedSize}` : ""} × ${qty}`, {
      actionLabel: "Checkout",
      onAction: () => { location.hash = "#/checkout"; },
    });
  }

  $("#addToCartBtn")?.addEventListener("click", doAdd);
  $("#stickyAddBtn")?.addEventListener("click", doAdd);

  /* mobile sticky buy bar appears once the main button scrolls away */
  const addBtn = $("#addToCartBtn");
  const bar = $("#stickyAddbar");
  if (addBtn && bar && "IntersectionObserver" in window) {
    new IntersectionObserver(
      ([entry]) => bar.classList.toggle("show", !entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 }
    ).observe(addBtn);
  }

  /* wishlist (card delegation also handles [data-wish] on this page's related grid) */
  $("#pdWishBtn")?.addEventListener("click", (e) => {
    /* handled centrally by app delegation — just sync label after */
    setTimeout(() => {
      const now = isWished(p.id);
      e.currentTarget.textContent = now ? "† Saved to wishlist" : "Save to wishlist";
      refreshWishButtons(p.id);
    }, 0);
  });
}
