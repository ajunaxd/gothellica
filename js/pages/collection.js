/* GOTHELLICA — collection campaign pages (#/collection/:cat) */
import { PRODUCTS, getCollectionPage } from "../data.js";
import { escapeHtml, productCard, notFoundHTML } from "../ui.js";

export function renderCollection(id) {
  const c = getCollectionPage(id);
  if (!c) return notFoundHTML();

  const products = PRODUCTS.filter((p) => p.category === c.id)
    .sort((a, b) => Number(b.featured) - Number(a.featured));

  return `
  <div class="page-enter">
    <section class="campaign-hero">
      <img src="${c.heroImage}" alt="" aria-hidden="true">
      <div class="campaign-hero-shade"></div>
      <div class="container campaign-hero-body">
        <p class="eyebrow rv"><span class="dagger">†</span> Collection ${c.num} — ${escapeHtml(c.tagline)}</p>
        <h1 class="rv rv-d1">${escapeHtml(c.campaignTitle)}</h1>
        <p class="campaign-desc rv rv-d2">${escapeHtml(c.description)}</p>
        <div class="rv rv-d3" style="margin-top:1.8rem">
          <a class="btn btn-bone" href="#/shop?cat=${c.id}">Shop ${escapeHtml(c.title)} †</a>
        </div>
      </div>
    </section>

    <div class="container">
      <blockquote class="campaign-quote rv">“${escapeHtml(c.quote)}”</blockquote>
    </div>

    <section class="shop-section" style="padding-top:1rem">
      <div class="container">
        <div class="section-head rv">
          <div>
            <p class="eyebrow"><span class="dagger">†</span> From the ${escapeHtml(c.title).toLowerCase()} ritual</p>
            <h2>The <em>pieces</em></h2>
          </div>
          <a class="section-link" href="#/shop?cat=${c.id}">Shop all ${escapeHtml(c.title).toLowerCase()} →</a>
        </div>
        <div class="product-grid">
          ${products.map((p, i) => productCard(p, `rv-d${(i % 3) + 1}`)).join("")}
        </div>
      </div>
    </section>
  </div>`;
}
