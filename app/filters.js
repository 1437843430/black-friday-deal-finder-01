// Search, filter and sort for the deal list. Pure functions, so the list
// view and the detail view's "more like this" can share them.

import { percentOff, dollarsOff } from "./verdicts.js";

export function allCategories(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function allStores(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function applyFilters(deals, opts) {
  const query = (opts.query ?? "").trim().toLowerCase();
  const category = opts.category ?? "All";
  const store = opts.store ?? "All";
  const minOff = Number(opts.minOff ?? 0);
  const verdict = opts.verdict ?? "All";
  return deals.filter((d) => {
    if (query && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(query)) return false;
    if (category !== "All" && d.category !== category) return false;
    if (store !== "All" && d.store !== store) return false;
    if (percentOff(d) < minOff) return false;
    if (verdict !== "All" && d.verdict !== verdict) return false;
    return true;
  });
}

const VERDICT_RANK = { "new-low": 0, strong: 1, good: 2, routine: 3 };

export function applySort(deals, sort) {
  const list = [...deals];
  if (sort === "discount") list.sort((a, b) => percentOff(b) - percentOff(a) || dollarsOff(b) - dollarsOff(a));
  else if (sort === "saving") list.sort((a, b) => dollarsOff(b) - dollarsOff(a));
  else if (sort === "price-low") list.sort((a, b) => a.price - b.price);
  else if (sort === "price-high") list.sort((a, b) => b.price - a.price);
  else if (sort === "verdict") list.sort((a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || percentOff(b) - percentOff(a));
  else list.sort((a, b) => percentOff(b) - percentOff(a));
  return list;
}

export function bestSaving(deals) {
  return deals.reduce((best, d) => (dollarsOff(d) > dollarsOff(best) ? d : best), deals[0]);
}

export function biggestCut(deals) {
  return deals.reduce((best, d) => (percentOff(d) > percentOff(best) ? d : best), deals[0]);
}
