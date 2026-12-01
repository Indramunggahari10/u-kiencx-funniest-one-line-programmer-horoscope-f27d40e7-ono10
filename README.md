[![Bounty](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/competitions/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![Rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/Indramunggahari10/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7-ono10/rank.svg)](https://make.fun/competitions/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![Reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/Indramunggahari10/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7-ono10/reward.svg)](https://make.fun/competitions/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

# Funniest One-Line Programmer Horoscope

`main.ts` (Node, no dependencies) writes exactly one line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` — no trailing newline, nothing else.

## The entry (104 characters)

> Venus favors compromise; your merge conflict will ask you to choose which colleague's weekend to delete.

It sounds like a real horoscope until the last few words: Venus blesses
compromise, then the forecast lands on the merge conflict every developer
dreads — resolving it means picking one colleague's weekend of work to throw
away. Second person, a forecast about the days ahead, concrete dev life
(merge conflicts), no stock material (no "it works on my machine", no 404,
no coffee, no "turn it off and on"), no labelled pun, no explainer.

## How it was chosen

Fourteen original candidates were written and scored on the five judge
criteria, ranked by two relays (Groq `gpt-oss-120b` and `qwen/qwen3.8-27b`),
then the top four were played head-to-head (6 pairs × both orders × both
relays = 24 calls). The merge-conflict line won with a mean game share of
0.633, ahead of the silent-pager line (0.567), the Friday-deploy line
(0.408) and the retro line (0.392). A cruel-judge fix attempt (clarifying
"weekend" to "weekend of work") was re-tested and lost (mean share 0.53),
so the original ships.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

`main.ts` throws if `MAKEFUN_OUTPUT_DIR` is unset, and re-reads
`entry.txt` after writing to verify it is exactly one line of 1–159
characters with no trailing newline and no whitespace-only content.
