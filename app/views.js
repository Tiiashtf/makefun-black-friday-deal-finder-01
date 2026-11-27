// views.js — turns deals into HTML. One job: rendering. No data, no state.

import { DEALS, VERDICTS, discountPct, savedAmount, money } from './data.js';

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function verdictBadge(deal) {
  const v = VERDICTS[deal.verdict];
  return `<span class="verdict verdict-${deal.verdict}" title="${escapeHtml(v.hint)}">${v.label}</span>`;
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const saved = savedAmount(deal);
  return `<article class="card" data-id="${deal.id}">
    <div class="card-top">
      <span class="store">${escapeHtml(deal.store)}</span>
      ${verdictBadge(deal)}
    </div>
    <h3 class="card-name"><a href="#/deal/${deal.id}">${escapeHtml(deal.name)}</a></h3>
    <p class="card-blurb">${escapeHtml(deal.blurb)}</p>
    <div class="price-row">
      <span class="sale">${money(deal.sale)}</span>
      <span class="usual">${money(deal.usual)}</span>
      <span class="pct">−${pct}%</span>
    </div>
    <p class="save-line">You save ${money(saved)}</p>
    <p class="evidence">${escapeHtml(deal.evidence)}</p>
    <p class="checked">Checked ${escapeHtml(deal.checked)} · Source: ${escapeHtml(deal.source)}</p>
    <div class="card-actions">
      <a class="btn-store" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} →</a>
      <a class="btn-detail" href="#/deal/${deal.id}">Details</a>
    </div>
  </article>`;
}

export function dealListHtml(deals) {
  if (deals.length === 0) {
    return `<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>`;
  }
  return deals.map(dealCard).join('\n');
}

export function dealDetailHtml(deal) {
  const pct = discountPct(deal);
  const saved = savedAmount(deal);
  const alsoRows =
    deal.also.length === 0
      ? `<p class="also-none">No other store was verified cheaper for this exact product today.</p>`
      : `<table class="also-table">
          <thead><tr><th>Store</th><th>Price</th><th>vs this deal</th></tr></thead>
          <tbody>${deal.also
            .map(
              (a) =>
                `<tr><td>${escapeHtml(a.store)}</td><td>${money(a.price)}</td><td>${
                  a.price > deal.sale ? '+' + money(a.price - deal.sale) + ' more' : a.price < deal.sale ? money(deal.sale - a.price) + ' less' : 'same price'
                }</td></tr>`,
            )
            .join('')}</tbody>
        </table>`;
  return `<article class="detail">
    <p class="back"><a href="#/">← Back to all deals</a></p>
    <div class="card-top">
      <span class="store">${escapeHtml(deal.store)}</span>
      ${verdictBadge(deal)}
    </div>
    <h2>${escapeHtml(deal.name)}</h2>
    <p class="card-blurb">${escapeHtml(deal.blurb)}</p>
    <div class="price-row big">
      <span class="sale">${money(deal.sale)}</span>
      <span class="usual">${money(deal.usual)}</span>
      <span class="pct">−${pct}%</span>
    </div>
    <p class="save-line">You save ${money(saved)} (${pct}% off the usual price)</p>
    <h3>Is it really a deal?</h3>
    <p class="evidence big">${escapeHtml(deal.evidence)}</p>
    <p>${escapeHtml(VERDICTS[deal.verdict].hint)}</p>
    <h3>Same product at other stores</h3>
    ${alsoRows}
    <p class="checked">Price checked ${escapeHtml(deal.checked)}.<br>Source: ${escapeHtml(deal.source)}.<br>Store link: <a href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">${escapeHtml(deal.store)} listing →</a></p>
    <div class="card-actions">
      <a class="btn-store" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} →</a>
    </div>
  </article>`;
}

export function findDeal(id) {
  return DEALS.find((d) => d.id === id) || null;
}
