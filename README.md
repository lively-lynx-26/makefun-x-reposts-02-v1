# make.fun X reposts — 02

[![make.fun](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/lively-lynx-26/makefun-x-reposts-02-v1/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/lively-lynx-26/makefun-x-reposts-02-v1/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02)

Entry for [Get the most reposts and likes on make.fun's newest X posts](https://make.fun/bounty/makefun-x-reposts-02) ($500, top 50 paid).

## What it is

The entry is a list of my own posts on X ([@dasamuke](https://x.com/dasamuke)),
each one a quote of — or a direct reply to — a different post of
[@makefunai](https://x.com/makefunai) from the bounty pool, each carrying
`make.fun` and my play code. The score is 2 points per repost, 2 per quote,
1 per like, summed over all the posts.

## Files

- `POSTS.json` — the list of my X post addresses, `{"posts": [...]}` (up to 15).
  Replace the placeholder with the real post URLs after posting.
- `main.ts` — the program. It copies `POSTS.json` from the repository root
  into the output directory (`MAKEFUN_OUTPUT_DIR`, falling back to
  `<repo>/output`). That is all it does; the house reads the posts
  themselves from X.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
