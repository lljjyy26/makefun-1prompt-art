# 1 Prompt Art — short post entry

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
