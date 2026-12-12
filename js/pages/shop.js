/* GOTHELLICA — shop / catalogue */
import { PRODUCTS, CATEGORIES } from "../data.js";
import { $, $$, productCard, escapeHtml, initReveal } from "../ui.js";

const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "newest", label: "Newest" },
  { id: "price-asc", label: "Price: Low → High" },
  { id: "price-desc", label: "Price: High → Low" },
  { id: "name", label: "Name A–Z" },
];

export function renderShop(params = {}) {
  const activeCat = CATEGORIES.some((c) => c.id === params.cat) ? params.cat : "all";
  const onlyPers = params.only === "personalized";
  const sort = SORTS.some((s) => s.id === params.sort) ? params.sort : "featured";
  const q = params.q || "";

  return `
  <div class="page-enter">
    <section class="page-hero">
      <div class="container">
        <p class="crumbs rv"><a href="#/">Home</a><span>†</span><span class="here">${onlyPers ? "Personalized" : "Shop"}</span></p>
        <h1 class="rv rv-d1">${onlyPers ? "Yours <em>alone.</em>" : "The <em>catalogue</em>"}</h1>
        <p class="page-sub rv rv-d2">${onlyPers
          ? "Made to order, one at a time. Your words, our darkness."
          : "Every piece from the current drop. Small batches — when it’s gone, it’s gone."}</p>
      </div>
    </section>

    <div class="shop-toolbar" role="region" aria-label="Catalogue filters">
      <div class="container shop-toolbar-inner">
        <div class="cat-pills" role="tablist" aria-label="Filter by category">
          ${CATEGORIES.map((c) => `
            <button type="button" class="pill ${c.id === activeCat && !onlyPers ? "active" : ""}"
              data-cat="${c.id}" role="tab" aria-selected="${c.id === activeCat && !onlyPers}">${c.label}</button>`).join("")}
          <button type="button" class="pill ${onlyPers ? "active" : ""}" data-cat="personalized"
            role="tab" aria-selected="${onlyPers}">† Personalized</button>
        </div>
        <label class="toolbar-search">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
          <input type="search" id="shopSearch" placeholder="Search the dark…" value="${escapeHtml(q)}" aria-label="Search products">
        </label>
        <div class="toolbar-select">
          <label for="shopSort">Sort</label>
          <span class="select-wrap">
            <select id="shopSort" aria-label="Sort products">
              ${SORTS.map((s) => `<option value="${s.id}" ${s.id === sort ? "selected" : ""}>${s.label}</option>`).join("")}
            </select>
          </span>
        </div>
      </div>
    </div>

    <section class="shop-section">
      <div class="container">
        <div class="shop-meta">
          <p id="shopCount"></p>
        </div>
        <div id="shopResults" style="margin-top:1.6rem"></div>
      </div>
    </section>
  </div>`;
}

function applyFilters(state) {
  let list = PRODUCTS.slice();
  if (state.onlyPers) list = list.filter((p) => p.personalized);
  else if (state.cat !== "all") list = list.filter((p) => p.category === state.cat);

  const q = state.q.trim().toLowerCase();
  if (q) {
    const tokens = q.split(/\s+/).filter(Boolean);
    list = list.filter((p) => {
      const words = `${p.name} ${p.shortName} ${p.category} ${p.description}`
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter(Boolean);
      // every token must prefix-match some word (so “ring” doesn’t match “during”)
      return tokens.every((t) => words.some((w) => w.startsWith(t)));
    });
  }

  switch (state.sort) {
    case "price-asc": list.sort((a, b) => a.price - b.price); break;
    case "price-desc": list.sort((a, b) => b.price - a.price); break;
    case "newest": list.sort((a, b) => (a.addedAt < b.addedAt ? 1 : -1)); break;
    case "name": list.sort((a, b) => a.shortName.localeCompare(b.shortName)); break;
    default:
      list.sort((a, b) => Number(b.featured) - Number(a.featured));
  }

  const wrap = $("#shopResults");
  const count = $("#shopCount");
  if (!wrap) return;

  if (!list.length) {
    if (count) count.textContent = "Nothing in the dark matches that.";
    wrap.innerHTML = `
      <div class="empty-state">
        <p class="es-dagger" aria-hidden="true">†</p>
        <h3>No ghosts found</h3>
        <p>Nothing matches your search. Try another word — or browse it all.</p>
        <button type="button" class="btn btn-bone" id="shopReset">Reset filters</button>
      </div>`;
    $("#shopReset")?.addEventListener("click", () => {
      state.cat = "all"; state.onlyPers = false; state.q = ""; state.sort = "featured";
      syncControls(state);
      applyFilters(state);
      syncHash(state);
    });
    return;
  }

  if (count) {
    count.textContent = `${list.length} piece${list.length === 1 ? "" : "s"} in the current drop`;
  }
  wrap.innerHTML = `<div class="product-grid">${list.map((p, i) => productCard(p, `rv-d${(i % 3) + 1}`)).join("")}</div>`;
  initReveal();
}

function syncControls(state) {
  $$(".cat-pills .pill").forEach((pill) => {
    const isPers = pill.dataset.cat === "personalized";
    const active = isPers ? state.onlyPers : (!state.onlyPers && pill.dataset.cat === state.cat);
    pill.classList.toggle("active", active);
    pill.setAttribute("aria-selected", String(active));
  });
  const search = $("#shopSearch");
  if (search && search.value !== state.q) search.value = state.q;
  const sortSel = $("#shopSort");
  if (sortSel) sortSel.value = state.sort;
}

function syncHash(state) {
  const params = new URLSearchParams();
  if (!state.onlyPers && state.cat !== "all") params.set("cat", state.cat);
  if (state.onlyPers) params.set("only", "personalized");
  if (state.q.trim()) params.set("q", state.q.trim());
  if (state.sort !== "featured") params.set("sort", state.sort);
  const qs = params.toString();
  history.replaceState(null, "", `#/shop${qs ? `?${qs}` : ""}`);
}

export function bindShop(params = {}) {
  const state = {
    cat: CATEGORIES.some((c) => c.id === params.cat) ? params.cat : "all",
    onlyPers: params.only === "personalized",
    q: params.q || "",
    sort: SORTS.some((s) => s.id === params.sort) ? params.sort : "featured",
  };

  applyFilters(state);

  $(".cat-pills")?.addEventListener("click", (e) => {
    const pill = e.target.closest("[data-cat]");
    if (!pill) return;
    if (pill.dataset.cat === "personalized") {
      state.onlyPers = !state.onlyPers;
    } else {
      state.cat = pill.dataset.cat;
      state.onlyPers = false;
    }
    syncControls(state);
    applyFilters(state);
    syncHash(state);
  });

  let debounce;
  $("#shopSearch")?.addEventListener("input", (e) => {
    clearTimeout(debounce);
    debounce = setTimeout(() => {
      state.q = e.target.value;
      applyFilters(state);
      syncHash(state);
    }, 180);
  });

  $("#shopSort")?.addEventListener("change", (e) => {
    state.sort = e.target.value;
    applyFilters(state);
    syncHash(state);
  });
}
