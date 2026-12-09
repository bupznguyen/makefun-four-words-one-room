[![make.fun · u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/bupznguyen/makefun-four-words-one-room/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/bupznguyen/makefun-four-words-one-room/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)

# Four Words, One Room: The Line You Said Out Loud

Entry for the make.fun competition
["Four Words, One Room: The Line You Said Out Loud"](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50).
`main.ts` writes the entry line to `entry.txt` in the output directory and
marks the file readable (`0644`).

The line:

> My manager asked who broke the build. I said, 'Not me,' while my screen
> still showed my name on the last commit.

## Run

```sh
node main.ts
```

The output directory is taken from the `MAKEFUN_OUTPUT_DIR` environment
variable, defaulting to `/output`. Node 22 standard library only.
Deterministic: every run produces identical output bytes.
