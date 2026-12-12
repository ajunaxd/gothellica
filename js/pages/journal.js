/* GOTHELLICA — The Underground Journal (list + article pages) */
import { JOURNAL, getArticle } from "../journal.js";
import { getProduct } from "../data.js";
import { escapeHtml, productCard, notFoundHTML } from "../ui.js";

export function articleCard(a, delay = "") {
  return `
  <a class="journal-card rv ${delay}" href="#/journal/${a.slug}" aria-label="Read: ${escapeHtml(a.title)}">
    <span class="journal-card-media">
      <img src="${a.cover}" alt="" loading="lazy">
      ${a.placeholder ? `<span class="journal-chip">Placeholder draft</span>` : ""}
    </span>
    <span class="journal-card-body">
      <span class="eyebrow"><span class="dagger">†</span> ${escapeHtml(a.issue)} · ${escapeHtml(a.date)}</span>
      <span class="journal-card-title">${escapeHtml(a.title)}</span>
      <span class="journal-card-dek">${escapeHtml(a.dek)}</span>
      <span class="journal-read">Read the story →</span>
    </span>
  </a>`;
}

export function renderJournal() {
  return `
  <div class="page-enter">
    <section class="page-hero">
      <div class="container">
        <p class="crumbs rv"><a href="#/">Home</a><span>†</span><span class="here">Journal</span></p>
        <h1 class="rv rv-d1">The Underground <em>Journal</em></h1>
        <p class="page-sub rv rv-d2">A digital magazine for the ones who still read liner notes — fashion, jewelry, music culture and dispatches from the studio.</p>
      </div>
    </section>
    <section class="section" style="padding-top:clamp(2.5rem,5vw,4rem)">
      <div class="container">
        <div class="journal-grid">
          ${JOURNAL.map((a, i) => articleCard(a, `rv-d${(i % 3) + 1}`)).join("")}
        </div>
        <p class="journal-note">† Stories marked “Placeholder draft” are starter layouts — real editorial lands with the next drop.</p>
      </div>
    </section>
  </div>`;
}

export function renderArticle(slug) {
  const a = getArticle(slug);
  if (!a) return notFoundHTML();

  const related = (a.related || []).map((id) => getProduct(id)).filter(Boolean);
  const others = JOURNAL.filter((x) => x.slug !== a.slug).slice(0, 2);

  return `
  <div class="page-enter">
    <article>
      <section class="page-hero">
        <div class="container">
          <p class="crumbs rv"><a href="#/">Home</a><span>†</span><a href="#/journal">Journal</a><span>†</span><span class="here">${escapeHtml(a.issue)}</span></p>
          <h1 class="rv rv-d1 article-title">${escapeHtml(a.title)}</h1>
          <p class="page-sub rv rv-d2 article-dek">${escapeHtml(a.dek)}</p>
          <p class="article-meta rv rv-d2">${escapeHtml(a.issue)} · ${escapeHtml(a.date)} · ${escapeHtml(a.readTime)} read ${a.placeholder ? ` · <span class="journal-chip-inline">Placeholder draft</span>` : ""}</p>
        </div>
      </section>
      <div class="container">
        <figure class="article-hero rv"><img src="${a.cover}" alt="${escapeHtml(a.title)}"></figure>
        <div class="article-body">
          ${a.body.map((para) => `<p>${escapeHtml(para)}</p>`).join("")}
          <p class="article-end" aria-hidden="true">† † †</p>
          <p><a class="section-link" href="#/journal">← Back to the Journal</a></p>
        </div>
      </div>
    </article>

    ${related.length ? `
    <section class="section" style="padding-top:0">
      <div class="container">
        <div class="section-head rv">
          <div><p class="eyebrow"><span class="dagger">†</span> Worn in this story</p><h2>Pairs <em>with</em></h2></div>
        </div>
        <div class="product-grid" style="grid-template-columns:repeat(2,minmax(0,1fr));max-width:760px">
          ${related.map((p, i) => productCard(p, `rv-d${i + 1}`)).join("")}
        </div>
      </div>
    </section>` : ""}

    <section class="section" style="border-top:1px solid var(--line);padding-top:clamp(3rem,6vw,5rem)">
      <div class="container">
        <div class="section-head rv"><div><p class="eyebrow"><span class="dagger">†</span> Keep reading</p><h2>More from <em>the journal</em></h2></div></div>
        <div class="journal-grid">${others.map((o, i) => articleCard(o, `rv-d${i + 1}`)).join("")}</div>
      </div>
    </section>
  </div>`;
}
