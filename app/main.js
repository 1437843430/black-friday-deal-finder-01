// Friday Finder: boot, controls and hash routes. The deals live in
// data.js, so the site needs no network to show them; each deal links
// out to its store.
//
//   #/            the list, with search and filters
//   #/deal/<id>   one deal, with its source and check time
//
// Filters can also be set from the address bar, so a filtered view can
// be shared: ?cat=Audio&store=Amazon&min=50&verdict=strong&sort=discount
// window.__shotReady is false while a page renders and true once it is
// on screen, so a screenshot script knows when to capture.

import { deals, CHECKED } from "./data.js";
import { allCategories, allStores, applyFilters, applySort, biggestCut } from "./filters.js";
import { listPage, detailPage, missingPage, dealRows } from "./views.js";
import { checkedText } from "./verdicts.js";

const app = document.getElementById("app");
const searchBox = document.getElementById("search");
const categoryBox = document.getElementById("category");
const storeBox = document.getElementById("store");
const discountBox = document.getElementById("discount");
const verdictBox = document.getElementById("verdict");
const sortBox = document.getElementById("sort");
const countLine = document.getElementById("count");
const statsLine = document.getElementById("stats");

function fillOptions(box, values) {
  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    box.appendChild(option);
  }
}

fillOptions(categoryBox, allCategories(deals));
fillOptions(storeBox, allStores(deals));

function readParams() {
  const params = new URLSearchParams(location.search);
  return {
    query: params.get("q") ?? "",
    category: params.get("cat") ?? "All",
    store: params.get("store") ?? "All",
    minOff: params.get("min") ?? "0",
    verdict: params.get("verdict") ?? "All",
    sort: params.get("sort") ?? "discount",
  };
}

const initial = readParams();
searchBox.value = initial.query;
if ([...categoryBox.options].some((o) => o.value === initial.category)) categoryBox.value = initial.category;
if ([...storeBox.options].some((o) => o.value === initial.store)) storeBox.value = initial.store;
discountBox.value = initial.minOff;
verdictBox.value = initial.verdict;
sortBox.value = initial.sort;

function currentFilters() {
  return {
    query: searchBox.value,
    category: categoryBox.value,
    store: storeBox.value,
    minOff: discountBox.value,
    verdict: verdictBox.value,
  };
}

function renderList() {
  const shown = applySort(applyFilters(deals, currentFilters()), sortBox.value);
  countLine.textContent = `Showing ${shown.length} of ${deals.length} deals`;
  app.innerHTML = listPage(shown, deals.length);
  document.title = "Friday Finder — Real Black Friday deals";
}

function renderDetail(id) {
  const found = deals.find((d) => d.id === id);
  if (!found) {
    document.title = "Not found | Friday Finder";
    app.innerHTML = missingPage();
    return;
  }
  const siblings = deals.filter((d) => d.category === found.category && d.id !== found.id).slice(0, 3);
  document.title = `${found.title} | Friday Finder`;
  app.innerHTML = detailPage(found, siblings);
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) renderDetail(decodeURIComponent(match[1]));
  else renderList();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

for (const box of [searchBox, categoryBox, storeBox, discountBox, verdictBox, sortBox]) {
  box.addEventListener("input", () => {
    if (!location.hash.startsWith("#/deal/")) renderList();
  });
}

const cut = biggestCut(deals);
statsLine.textContent =
  `${deals.length} deals · ${allStores(deals).length} stores · ${allCategories(deals).length} categories · ` +
  `biggest cut ${Math.round((1 - cut.price / cut.was) * 100)}% off · checked ${checkedText(CHECKED)}`;

window.addEventListener("hashchange", render);
render();
