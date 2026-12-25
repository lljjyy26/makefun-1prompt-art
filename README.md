# 1 Prompt Art — short post entry

[![make.fun challenge](https://make.fun/badge/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104.svg)](https://make.fun/badge/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104.svg?utm_source=github&utm_medium=badge&utm_campaign=makefun-1prompt-art)
[![make.fun rank](https://make.fun/badge/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104/lljjyy26/makefun-1prompt-art/rank.svg)](https://make.fun/badge/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104/lljjyy26/makefun-1prompt-art/rank.svg?utm_source=github&utm_medium=badge&utm_campaign=makefun-1prompt-art)
[![make.fun reward](https://make.fun/badge/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104/lljjyy26/makefun-1prompt-art/reward.svg)](https://make.fun/badge/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104/lljjyy26/makefun-1prompt-art/reward.svg?utm_source=github&utm_medium=badge&utm_campaign=makefun-1prompt-art)

Entry for the make.fun competition on [make.fun](https://make.fun/bounty/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104?utm_source=github&utm_medium=readme&utm_campaign=makefun-1prompt-art).

A make.fun entry for a short post about 1 Prompt Art: one shared painting
that everyone paints together. Anyone can add a single prompt each day, an
image AI paints that prompt into the whole picture, and every stage stays
saved as its own moment. Visit https://1prompt.art and add your own prompt.

The entry is the X post named in `POST.json`. `main.ts` (Node 22, standard
library only) validates that address and copies `POST.json` from the
repository root to `/output/POST.json`, byte for byte, with no network and
no clock.

Run it locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then identical to this directory's `POST.json`.
