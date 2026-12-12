# Boost X Daily 20261211-2000 Entry

![make.fun bounty](https://make.fun/badge/boost-x-daily-20261211-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261211-2000/claymoreth/boost-x-daily-20261211-2000-entry/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261211-2000/claymoreth/boost-x-daily-20261211-2000-entry/reward.svg)

Four quote posts on X boosting [make.fun](https://make.fun)'s newest posts,
entered in the [boost-x-daily-20261211-2000 bounty](https://make.fun/bounty/boost-x-daily-20261211-2000).
Each post quotes a different @makefunai story — Swipefast, WalletFeed,
Shelf-Made Tycoon and Heyron — in its own words, carrying make.fun, the
@makefunai tag and its play code.

`POSTS.json` lists the four post addresses. `main.ts` (Node 22, standard
library only) validates the list and copies it to the output directory:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Licensed under the MIT License; see `LICENSE`.
