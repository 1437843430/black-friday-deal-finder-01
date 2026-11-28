// HTML for the deal list, the deal detail page and the store comparison.
// Every value from the data is escaped before it goes into the page.

import { verdictLabel, percentOff, dollarsOff, usd, checkedText } from "./verdicts.js";
import { COMPARE_GROUPS } from "./compare.js";

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function dealCard(d) {
  return `<article class="card">
  <div class="card-top"><span class="verdict verdict-${escape(d.verdict)}">${escape(verdictLabel(d.verdict))}</span><span class="off">${percentOff(d)}% off</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="store">${escape(d.store)} &middot; ${escape(d.category)}</p>
  <p class="price">${usd(d.price)} <s>${usd(d.was)}</s> <span class="save">save ${usd(dollarsOff(d))}</span></p>
  <p class="why">${escape(d.why)}</p>
  <p class="meta">Checked ${checkedText(d.checked)}</p>
  <p class="links"><a class="shop" href="${escape(d.url)}" rel="noopener" target="_blank">Shop at ${escape(d.store)} &rarr;</a> <a class="details" href="#/deal/${encodeURIComponent(d.id)}">Details</a></p>
</article>`;
}

export function dealRows(deals) {
  if (deals.length === 0) {
    return `<p class="empty">No deal matches those filters. Clear the search or lower the discount filter.</p>`;
  }
  return `<div class="grid">${deals.map(dealCard).join("")}</div>`;
}

export function compareStrip() {
  const rows = COMPARE_GROUPS.map(
    (g) =>
      `<li><strong>${escape(g.product)}:</strong> ${escape(g.takeaway)}</li>`,
  ).join("");
  return `<section class="compare-strip"><h2>Same product, compared</h2><ul>${rows}</ul></section>`;
}

export function listPage(deals, count) {
  return `<h1>Real Black Friday deals, checked today</h1>
<p class="lede">${count} deals from 4 stores, each with its sale price, usual price, discount, store link and check time. Every price was read on 28 November 2026 in the source named on the deal.</p>
${compareStrip()}
${dealRows(deals)}
<section class="method"><h2>How to read a deal</h2>
<p><strong>NEW LOW</strong> is the lowest price yet for that listing. <strong>STRONG DEAL</strong> is a deep cut of 45% or more. <strong>GOOD DEAL</strong> is a solid saving. <strong>ROUTINE SALE</strong> is a small cut, or the same price as the usual sale &mdash; shown honestly so a weak deal never looks like a bargain.</p>
<p>Prices change fast on Black Friday weekend. The check time on each deal is when its price was read; always confirm the price in your cart before you pay.</p></section>`;
}

export function detailPage(d, siblings) {
  const group = COMPARE_GROUPS.find((g) => g.ids.includes(d.id));
  // The comparison lists this deal's own store and price first, marked,
  // then the other stores, so the reader can see at a glance whether the
  // deal they are on is the cheapest one.
  const otherRows = group
    ? `<li><strong>${escape(d.store)}: ${usd(d.price)}</strong> (this deal)</li>` +
      group.others
        .filter((o) => o.store !== d.store)
        .map((o) => `<li>${escape(o.store)}: ${usd(o.price)}</li>`)
        .join("")
    : "";
  const siblingCards =
    siblings.length > 0
      ? `<section class="siblings"><h2>More ${escape(d.category)} deals</h2>${dealRows(siblings)}</section>`
      : "";
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <p><span class="verdict verdict-${escape(d.verdict)}">${escape(verdictLabel(d.verdict))}</span> <span class="off">${percentOff(d)}% off</span></p>
  <h1>${escape(d.title)}</h1>
  <p class="store">${escape(d.store)} &middot; ${escape(d.category)}</p>
  <p class="price big">${usd(d.price)} <s>${usd(d.was)}</s></p>
  <p class="save-line">You save ${usd(dollarsOff(d))} (${percentOff(d)}% off the usual price).</p>
  <p class="why">${escape(d.why)}</p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Checked</dt><dd>${checkedText(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  ${group ? `<section class="compare"><h2>Same product elsewhere</h2><ul>${otherRows}</ul><p>${escape(group.takeaway)}</p></section>` : ""}
  <p><a class="shop big-shop" href="${escape(d.url)}" rel="noopener" target="_blank">Shop at ${escape(d.store)} &rarr;</a></p>
  <p class="fine">The link goes to the store's search for this product. Prices can change or sell out; check the price in your cart before you pay.</p>
</article>
${siblingCards}`;
}

export function missingPage() {
  return `<h1>Deal not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
