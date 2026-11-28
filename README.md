# Friday Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/1437843430/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/1437843430/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Friday Finder is a real Black Friday deal finder: 34 deals from Amazon, Best Buy, Walmart and Target, each with its product, store, sale price, usual price, discount, store link and the time its price was checked. Every price was read on 28 November 2026 in the deals source named on the deal.

What makes it different from a plain deal list:

- **An honest signal on every deal.** NEW LOW is the lowest price yet for that listing, STRONG DEAL is a deep cut, GOOD DEAL is a solid saving, and ROUTINE SALE is a small cut shown honestly, so a weak deal never looks like a bargain.
- **Same product, compared.** The MacBook Air 13-inch (M5) is $999 at Amazon against $1,049 at Best Buy; AirPods Pro 3 are $149 at every big store. The comparison sits at the top of the list and on each deal's page.
- **Search and filters that work.** Search by product, store or category, and filter by category, store, discount (30/40/50% or more) and verdict, then sort by biggest discount, biggest dollar saving, price or verdict.
- **Checked, not copied.** Each deal names when its price was read and where it was read, and the site says plainly that prices change fast and should be confirmed in the cart.

## Run it

```sh
node main.ts
```

That serves nothing by itself: it is the entry program, which copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json`. To open the site locally, serve `app/` with any static server, for example:

```sh
python3 -m http.server 8080 --directory app
```

Then open http://localhost:8080 in a browser. It works with no network request: all files are under `app/`, and only the store links leave the site.

---

<sub>Entered on [make.fun](https://make.fun/?ref=6yj4kajf&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
