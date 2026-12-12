[![make.fun · boost-x-daily-20261211-2000](https://make.fun/badge/boost-x-daily-20261211-2000.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261211-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261211-2000/safwanyaagob200-wq/boost-x-posts-1211/rank.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261211-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261211-2000/safwanyaagob200-wq/boost-x-posts-1211/reward.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261211-2000)

# Boost X entry — 2026-12-11 run

Entry for make.fun's bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261211-2000)
(`boost-x-daily-20261211-2000`).

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win. Its
account on X is [@makefunai](https://x.com/makefunai).

## What this repository holds

- `POSTS.json` — the addresses of up to 4 posts on X, each a quote of (or a
  direct reply to) a different one of make.fun's newest posts, all from one
  public account. Each post carries make.fun / @makefunai and this run's play
  code in its own words, and the same account likes every make.fun post the
  entry answers.
- `main.ts` — copies `POSTS.json` into the output directory and exits 0.
  Nothing it writes is scored; the house reads `POSTS.json` from this
  repository and the posts themselves from X.

Scoring: 2 points for each repost and each quote, 1 point for each like,
summed over all the posts at the deadline; views break an exact tie.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the
command exits 0.
