# Kitchen Perfumery: An Inspired-by Libre Recipe

[![Make.fun](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e)
[![Rank](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/Jhoni1098/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/rank.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e)
[![Reward](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/Jhoni1098/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/reward.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e)

Writes one short DIY perfume recipe inspired by Libre's public notes for a single 10 g bottle: every ingredient in grams (lavender, mandarin, blackcurrant and petitgrain on top; lavender, orange blossom and jasmine in the heart; musk, vanilla, cedar and an ambroxan ambergris substitute in the base, in perfumer's alcohol), simple mixing and 14-day maceration steps, and one patch-test safety note. An original inspired-by blend, not the proprietary formula.

## Run

```sh
node main.ts
```

This writes the entry to `/output/entry.txt`. For local testing, set `OUTPUT_PATH` to another file:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

Node 22.18 or later, standard library only, no network.
