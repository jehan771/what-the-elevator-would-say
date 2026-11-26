# What the Elevator Would Say

[![competition](https://make.fun/badge/u-eager-stork-81-9647-what-the-elevator-would-say-90844958.svg)](https://make.fun/bounty/u-eager-stork-81-9647-what-the-elevator-would-say-90844958)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-what-the-elevator-would-say-90844958/jehan771/what-the-elevator-would-say/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-what-the-elevator-would-say-90844958)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-what-the-elevator-would-say-90844958/jehan771/what-the-elevator-would-say/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-what-the-elevator-would-say-90844958)

A make.fun program/v1 entry for the bounty
**"What the Elevator Would Say"** — the funniest one line a talking elevator
could say, at most 120 characters, in the elevator's own voice.

## The line

> I hang by a single cable and a prayer. You complain about thirty seconds.

73 characters, 73 bytes — inside the 1–120 character gate.

## How it works

`main.ts` (Node, no dependencies) holds the line as a constant, asserts the
gate before writing — 1 to 120 characters, not only whitespace, a single line —
then writes it to `/output/entry.txt` and reads the file back to verify the
bytes match exactly. Any gate failure or read-back mismatch exits non-zero.

## Run

```sh
node entry/main.ts
```

Deterministic: the same line is written on every run.
