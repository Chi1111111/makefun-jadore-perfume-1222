# J'adore-Inspired Kitchen Perfume

[![make.fun](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e)
[![rank](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e/Chi1111111/makefun-jadore-perfume-1222/rank.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e)
[![reward](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e/Chi1111111/makefun-jadore-perfume-1222/reward.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e)

An original beginner-friendly DIY perfume recipe (30 ml) inspired by the
publicly listed J'adore notes: a bright top of pear, melon, magnolia, peach,
mandarin and bergamot; a floral heart of jasmine, lily-of-the-valley,
tuberose, freesia, rose, orchid, plum and violet; and a base of musk,
vanilla, cedar and blackberry. Every note has a gram amount, mixing follows
base → heart → top, the cure runs about 17 days, and patch-test safety is
included. The full entry text is under 1,000 characters.

`main.ts` writes the recipe to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback:
current directory), asserts the length cap and key notes from all three
layers, then verifies the file by reading it back.

```sh
bun main.ts        # or: node main.ts
```

MIT licensed — see `LICENSE`.
