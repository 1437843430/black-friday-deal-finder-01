// Same product, compared across stores. Each group names the product and
// the deal ids that sell it, so the list page can show the cheapest store
// and the detail page can point at the other listings.

export const COMPARE_GROUPS = [
  {
    product: "Apple AirPods Pro 3",
    ids: ["airpods-pro-3-amazon"],
    others: [
      { store: "Best Buy", price: 149 },
      { store: "Walmart", price: 149 },
      { store: "Target", price: 149 },
    ],
    takeaway: "Same $149 everywhere: buy where you already shop.",
  },
  {
    product: "Apple MacBook Air 13-inch (M5)",
    ids: ["macbook-air-m5-amazon", "macbook-air-m5-bestbuy"],
    others: [
      { store: "Amazon", price: 999 },
      { store: "Best Buy", price: 1049 },
    ],
    takeaway: "Amazon is $50 cheaper than Best Buy for the same laptop.",
  },
  {
    product: "Nintendo Switch 2 + Mario Kart World bundle",
    ids: ["switch2-mario-kart-walmart"],
    others: [{ store: "Target", price: 499 }],
    takeaway: "Same $499 at Walmart and Target: no store wins on price.",
  },
];

export function compareFor(dealId) {
  return COMPARE_GROUPS.find((g) => g.ids.includes(dealId)) ?? null;
}
