// main.js — state, search, filters, sorting and hash routing for DealLens.
// One job: behaviour. Rendering lives in views.js, data in data.js.

import { DEALS, CATEGORIES, STORES, discountPct, savedAmount, money } from './data.js';
import { dealListHtml, dealDetailHtml, findDeal } from './views.js';

const grid = document.getElementById('deals');
const detail = document.getElementById('detail');
const listWrap = document.getElementById('list-wrap');
const countLine = document.getElementById('count-line');
const searchInput = document.getElementById('search');
const categoryRow = document.getElementById('categories');
const storeSelect = document.getElementById('store');
const discountSelect = document.getElementById('min-discount');
const sortSelect = document.getElementById('sort');
const lowsOnly = document.getElementById('lows-only');

const state = {
  query: '',
  category: 'all',
  store: 'all',
  minDiscount: 0,
  sort: 'discount',
  lowsOnly: false,
};

function applyFilters() {
  const q = state.query.trim().toLowerCase();
  let out = DEALS.filter((d) => {
    if (state.category !== 'all' && d.category !== state.category) return false;
    if (state.store !== 'all' && d.store !== state.store) return false;
    if (discountPct(d) < state.minDiscount) return false;
    if (state.lowsOnly && d.verdict !== 'new-low') return false;
    if (q && !(d.name.toLowerCase().includes(q) || d.blurb.toLowerCase().includes(q) || d.store.toLowerCase().includes(q))) return false;
    return true;
  });
  if (state.sort === 'discount') out = out.slice().sort((a, b) => discountPct(b) - discountPct(a) || savedAmount(b) - savedAmount(a));
  if (state.sort === 'savings') out = out.slice().sort((a, b) => savedAmount(b) - savedAmount(a));
  if (state.sort === 'price-low') out = out.slice().sort((a, b) => a.sale - b.sale);
  if (state.sort === 'price-high') out = out.slice().sort((a, b) => b.sale - a.sale);
  if (state.sort === 'name') out = out.slice().sort((a, b) => a.name.localeCompare(b.name));
  return out;
}

function renderStats() {
  const total = DEALS.length;
  const lows = DEALS.filter((d) => d.verdict === 'new-low').length;
  const avg = Math.round(DEALS.reduce((s, d) => s + discountPct(d), 0) / total);
  const saved = DEALS.reduce((s, d) => s + savedAmount(d), 0);
  document.getElementById('stat-deals').textContent = String(total);
  document.getElementById('stat-lows').textContent = String(lows);
  document.getElementById('stat-avg').textContent = avg + '%';
  document.getElementById('stat-saved').textContent = money(saved);
}

function renderList() {
  const out = applyFilters();
  grid.innerHTML = dealListHtml(out);
  const total = DEALS.length;
  countLine.textContent =
    out.length === total
      ? `Showing all ${total} deals — sorted by ${sortSelect.options[sortSelect.selectedIndex].text.toLowerCase()}.`
      : `Showing ${out.length} of ${total} deals.`;
}

function readHashQuery() {
  // Shareable filtered links: `#/?q=airpods` fills the search box.
  const hash = window.location.hash || '';
  const qIndex = hash.indexOf('?');
  if (qIndex === -1) return;
  const params = new URLSearchParams(hash.slice(qIndex + 1));
  const q = params.get('q');
  if (q !== null) {
    state.query = q;
    searchInput.value = q;
  }
}

function renderRoute() {
  const hash = window.location.hash || '#/';
  const match = hash.match(/^#\/deal\/([a-z0-9-]+)$/);
  if (match) {
    const deal = findDeal(match[1]);
    if (deal) {
      detail.innerHTML = dealDetailHtml(deal);
      detail.hidden = false;
      listWrap.hidden = true;
      document.title = deal.name + ' — DealLens';
      window.scrollTo(0, 0);
      return;
    }
  }
  detail.hidden = true;
  detail.innerHTML = '';
  listWrap.hidden = false;
  document.title = 'DealLens — Real Black Friday Deals, Checked Today';
  renderList();
}

function renderCategories() {
  categoryRow.innerHTML = CATEGORIES.map(
    (c) => `<button type="button" class="pill${state.category === c.id ? ' active' : ''}" data-cat="${c.id}">${c.label}</button>`,
  ).join('');
  categoryRow.querySelectorAll('.pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.cat;
      renderCategories();
      renderList();
    });
  });
}

function renderStores() {
  storeSelect.innerHTML =
    '<option value="all">All stores</option>' +
    STORES.map((s) => `<option value="${s}">${s}</option>`).join('');
}

searchInput.addEventListener('input', () => {
  state.query = searchInput.value;
  renderList();
});
storeSelect.addEventListener('change', () => {
  state.store = storeSelect.value;
  renderList();
});
discountSelect.addEventListener('change', () => {
  state.minDiscount = Number(discountSelect.value);
  renderList();
});
sortSelect.addEventListener('change', () => {
  state.sort = sortSelect.value;
  renderList();
});
lowsOnly.addEventListener('change', () => {
  state.lowsOnly = lowsOnly.checked;
  renderList();
});
window.addEventListener('hashchange', renderRoute);

renderStats();
renderCategories();
renderStores();
readHashQuery();
renderRoute();
