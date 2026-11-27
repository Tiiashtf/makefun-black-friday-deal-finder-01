# DealLens — Real Black Friday Deals, Checked Today

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Tiiashtf/makefun-black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Tiiashtf/makefun-black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

36 real Black Friday and Cyber Monday deals, each found and price-checked by hand on Friday 27 November 2026. Every deal shows the product, the store, a link to the store, the sale price, the usual price, the discount, when the price was checked, where the price was read — and an honest verdict on whether it is really a deal (NEW LOW / STRONG DEAL / ROUTINE SALE). Search and filter by category, store and discount; sort by biggest discount, biggest saving or price; open any deal for a detail page with the same product compared across stores.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. No build step, no network request — the site is plain static files under `app/`.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

## How the deals were checked

Each price was read on 27 November 2026, 16:15–16:50 WIB, either on the named store's own page or in a deals source that names the store (CNN Underscored, Tom's Guide, 9to5Toys, TradingView / Benzinga, Popular Science, 2ndshift, hitechreports, Koupon). The source is printed on every deal card and detail page. No product, store, price or link here comes from anywhere else.

---

<sub>Entered on [make.fun](https://make.fun/?ref=635rx196&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
