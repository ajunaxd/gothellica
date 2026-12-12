/* GOTHELLICA — homepage */
import { PRODUCTS, getProduct } from "../data.js";
import { JOURNAL } from "../journal.js";
import { articleCard } from "./journal.js";
import { $, productCard, escapeHtml } from "../ui.js";

const heroImg =
  "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=2000&auto=format&fit=crop";
const manifestoImg =
  "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1400&auto=format&fit=crop";

const COLLECTIONS = [
  {
    cat: "clothing",
    num: "01",
    title: "Clothing",
    sub: "Tees · Hoodies · Leather",
    img: "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1200&auto=format&fit=crop",
  },
  {
    cat: "jewelry",
    num: "02",
    title: "Jewelry",
    sub: "Steel · Silver · Sigils",
    img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&auto=format&fit=crop",
  },
  {
    cat: "accessories",
    num: "03",
    title: "Accessories",
    sub: "Carry the darkness",
    img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1200&auto=format&fit=crop",
  },
];

const marqueeItems = [
  "Not made for the ordinary",
  "Est. 2026",
  "Small-batch drops",
  "Wear your darkness",
  "Personalized pieces",
  "No gods · No masters",
];

export function renderHome() {
  const featured = PRODUCTS.filter((p) => p.featured);
  const marqueeHTML = marqueeItems
    .map((t) => `<span>${escapeHtml(t)}</span><span class="m-dagger">†</span>`)
    .join("");

  return `
  <div class="page-enter">
    <!-- ================= HERO ================= -->
    <section class="hero" aria-label="GOTHELLICA introduction">
      <img class="hero-bg" src="${heroImg}" alt="" aria-hidden="true">
      <div class="hero-shade"></div>
      <div class="hero-vignette-red"></div>
      <div class="hero-scanlines"></div>
      <span class="hero-side hero-side-l" aria-hidden="true">Darkness is a statement</span>
      <span class="hero-side hero-side-r" aria-hidden="true">Est. 2026 † Small batch</span>

      <div class="hero-content">
        <p class="hero-eyebrow rv">† Alternative fashion &amp; accessories †</p>
        <h1 class="hero-logo rv rv-d1"><span class="h-dagger">†</span>GOTHELLICA</h1>
        <p class="hero-headline rv rv-d2">Not made for <em>the ordinary.</em></p>
        <p class="hero-sub rv rv-d3">Wear your darkness. Express your identity.</p>
        <div class="hero-cta rv rv-d3">
          <a class="btn btn-bone" href="#/shop">Explore collection</a>
          <a class="btn btn-outline" href="#/" data-goto="manifesto">Read the manifesto</a>
        </div>
      </div>

      <div class="hero-scroll" aria-hidden="true">
        <span>Scroll</span>
        <span class="hero-scroll-line"></span>
      </div>
    </section>

    <div class="marquee" aria-hidden="true">
      <div class="marquee-track">${marqueeHTML}${marqueeHTML}</div>
    </div>

    <!-- ================= COLLECTIONS ================= -->
    <section class="section" id="collections">
      <div class="container">
        <div class="section-head rv">
          <div>
            <p class="eyebrow"><span class="dagger">†</span> Choose your poison</p>
            <h2>The <em>collections</em></h2>
          </div>
          <a class="section-link" href="#/shop">View everything →</a>
        </div>
        <div class="collections-grid">
          ${COLLECTIONS.map((c, i) => `
            <a class="collection-tile rv rv-d${i + 1}" href="#/collection/${c.cat}" aria-label="Enter the ${c.title} collection campaign">
              <img src="${c.img}" alt="${c.title} collection" loading="lazy">
              <span class="ct-num">${c.num}</span>
              <div class="ct-body">
                <h3>${c.title}</h3>
                <p>${c.sub} <span class="ct-arrow">→</span></p>
              </div>
            </a>`).join("")}
        </div>
      </div>
    </section>

    <!-- ================= TYPOGRAPHY BAND ================= -->
    <section class="typo-band" aria-label="Wear your own chaos">
      <p class="typo-band-line rv">Wear your <em>own chaos.</em></p>
      <p class="typo-band-sub rv rv-d1">— printed, cast &amp; stitched in small batches · never mass-made</p>
    </section>

    <!-- ================= FEATURED PRODUCTS ================= -->
    <section class="section" style="padding-top:0" id="featured">
      <div class="container">
        <div class="section-head rv">
          <div>
            <p class="eyebrow"><span class="dagger">†</span> Hand-picked from the drop</p>
            <h2>Featured <em>rituals</em></h2>
          </div>
          <a class="section-link" href="#/shop">Shop all →</a>
        </div>
        <div class="product-grid">
          ${featured.map((p, i) => productCard(p, `rv-d${(i % 3) + 1}`)).join("")}
        </div>
      </div>
    </section>

    <!-- ================= MANIFESTO ================= -->
    <div class="manifesto-wrap" id="manifesto">
      <div class="container">
        <div class="manifesto rv">
          <div class="manifesto-inner">
            <p class="manifesto-eyebrow">† The GOTHELLICA Manifesto †</p>
            <h2>Born in the dark.<br><em>Worn in defiance.</em></h2>
            <p>
              GOTHELLICA is not a costume. It is a uniform for the ones who hear a
              different frequency — the underground, the romantic, the rebellious.
              We print in small batches, engrave by hand, and release nothing we
              would not wear ourselves. This is clothing for the identity you
              built at 3 a.m., loud.
            </p>
            <div class="manifesto-stats">
              <div><strong>EST. 2026</strong><span>Founded in the dark</span></div>
              <div><strong>SMALL BATCH</strong><span>Never mass-made</span></div>
              <div><strong>MADE TO ORDER</strong><span>Personalized pieces</span></div>
            </div>
            <a class="btn btn-red" href="#/shop">Enter the catalogue</a>
          </div>
        </div>
      </div>
    </div>

    <!-- ================= TYPOGRAPHY BAND (outline) ================= -->
    <section class="typo-band typo-band-outline" aria-label="Find your own darkness">
      <p class="typo-band-line rv"><span class="tb-outline">Find your own</span> <em>darkness.</em></p>
    </section>

    <!-- ================= PERSONALIZED SPLIT ================= -->
    <section class="section" style="padding-top:0">
      <div class="container">
        <div class="split">
          <div class="split-media rv">
            <img src="${manifestoImg}" alt="Live underground performance, the world GOTHELLICA is made for" loading="lazy">
          </div>
          <div class="split-body rv rv-d1">
            <p class="eyebrow"><span class="dagger">†</span> Personalized, never mass</p>
            <h2>Your name.<br><em>Your darkness.</em></h2>
            <p>
              Mass production is the enemy of identity. Our personalized pieces —
              the Requiem tee, the Widow wallet — are made one at a time, with your
              words in them. No two are ever alike. That is the entire point.
            </p>
            <ul class="split-list">
              <li><span class="sl-num">i.</span><span>Tell us the name, word, or date that matters.</span></li>
              <li><span class="sl-num">ii.</span><span>We print or engrave it by hand in the studio.</span></li>
              <li><span class="sl-num">iii.</span><span>It ships in 3–5 days. Yours, and only yours.</span></li>
            </ul>
            <a class="btn btn-bone" href="#/shop?only=personalized">Make it yours</a>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= THE UNDERGROUND JOURNAL ================= -->
    <section class="section" id="journal" style="border-top:1px solid var(--line)">
      <div class="container">
        <div class="section-head rv">
          <div>
            <p class="eyebrow"><span class="dagger">†</span> From the underground press</p>
            <h2>The Underground <em>Journal</em></h2>
          </div>
          <a class="section-link" href="#/journal">All stories →</a>
        </div>
        <div class="journal-grid">
          ${JOURNAL.slice(0, 3).map((a, i) => articleCard(a, `rv-d${i + 1}`)).join("")}
        </div>
      </div>
    </section>

    <!-- ================= INSTAGRAM ================= -->
    <section class="section" id="instagram" style="padding-top:0">
      <div class="container">
        <div class="section-head rv">
          <div>
            <p class="eyebrow"><span class="dagger">†</span> Instagram — @gothellica</p>
            <h2>Follow the <em>underground.</em></h2>
          </div>
          <a class="section-link" href="https://www.instagram.com/" target="_blank" rel="noopener">@gothellica →</a>
        </div>
        <div class="insta-grid">
          ${["requiem-tee", "black-mass-hoodie", "sigil-signet-ring", "gravewalker-backpack", "midnight-riding-jacket", "thorn-cross-necklace"]
            .map((id) => getProduct(id))
            .filter(Boolean)
            .map((p) => `
            <a class="insta-tile rv" href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="GOTHELLICA on Instagram — ${escapeHtml(p.shortName)}">
              <img src="${p.images[0]}" alt="${escapeHtml(p.name)}" loading="lazy">
            </a>`).join("")}
        </div>
        <p class="insta-note">Frames from the current drop — placeholder feed until the real archive lands. †</p>
      </div>
    </section>

    <!-- ================= NEWSLETTER ================= -->
    <section class="section newsletter" id="newsletter">
      <div class="container">
        <div class="newsletter-inner rv">
          <p class="eyebrow" style="margin-bottom:1.2rem"><span class="dagger">†</span> Drops · Restocks · Secret pieces</p>
          <h2>Join the <em>underground.</em></h2>
          <p>One letter when something worth wearing exists. No noise, no spam — we’re allergic.</p>
          <div id="newsletterSlot">${newsletterFormHTML()}</div>
          <p class="newsletter-note">Unsubscribe anytime † Your inbox stays yours</p>
        </div>
      </div>
    </section>
  </div>`;
}

export function newsletterFormHTML() {
  let saved = null;
  try { saved = localStorage.getItem("gothellica_newsletter"); } catch { /* ignore */ }
  if (saved) {
    return `
    <div class="newsletter-success" role="status">
      <strong>† Welcome to the underground †</strong>
      <p>First transmission goes to <b>${escapeHtml(saved)}</b> when the next drop lands.</p>
    </div>`;
  }
  return `
  <form class="newsletter-form" id="newsletterForm" novalidate>
    <input type="email" name="email" placeholder="your@email.com" aria-label="Email address" autocomplete="email" required>
    <button type="submit" class="btn btn-bone">Join †</button>
  </form>
  <p class="form-error" id="newsletterError" role="alert"></p>`;
}

export function bindNewsletter() {
  const form = $("#newsletterForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = form.querySelector('input[name="email"]');
    const err = $("#newsletterError");
    const value = (input?.value || "").trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
    if (!valid) {
      if (err) err.textContent = "That email looks off. Try again — the underground is patient.";
      input?.focus();
      form.classList.remove("shake");
      void form.offsetWidth;
      form.classList.add("shake");
      return;
    }
    try { localStorage.setItem("gothellica_newsletter", value); } catch { /* ignore */ }
    const slot = $("#newsletterSlot");
    if (slot) {
      slot.innerHTML = `
        <div class="newsletter-success" role="status">
          <strong>† Welcome to the underground †</strong>
          <p>First transmission goes to <b>${escapeHtml(value)}</b> when the next drop lands.</p>
        </div>`;
    }
  });
}
