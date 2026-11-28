// The honest signal on each deal: is it really a deal, and on what evidence?
// new-low: the lowest price reported for this listing.
// strong: a deep cut, 45% off or more, or a very large dollar saving.
// good: a solid saving, 20% to 44% off.
// routine: a small cut under 20%, or the same price as the usual sale.
// The verdict is the maker's call from the discount and the saving, never
// from the store's own claim alone.

export const VERDICTS = {
  "new-low": { label: "NEW LOW", note: "Lowest price yet" },
  strong: { label: "STRONG DEAL", note: "Deep cut" },
  good: { label: "GOOD DEAL", note: "Solid saving" },
  routine: { label: "ROUTINE SALE", note: "Small cut" },
};

export function verdictLabel(verdict) {
  return (VERDICTS[verdict] ?? VERDICTS.good).label;
}

export function verdictNote(verdict) {
  return (VERDICTS[verdict] ?? VERDICTS.good).note;
}

export function percentOff(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function dollarsOff(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function usd(amount) {
  return "$" + amount.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

export function checkedText(iso) {
  return (
    new Date(iso).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      timeZone: "UTC",
    }) + " UTC"
  );
}
