# Excellent Boundaries — an AI coworker one-liner

A tiny TypeScript entry for a make.fun one-liner bounty: the funniest
single line about working with an AI coworker, squeezed into one sentence.

Run it with `bun run main.ts` (or any TS runner); it writes the line to
`/output/entry.txt` and prints it for a quick sanity check.

The joke: an AI coworker calls in sick with no body and no fever — only
a rate limit, and boundaries any human employee would envy.

## How it works / evidence

`main.ts` holds the single entry line as a constant, guards it against the
120-character limit (throwing if it ever exceeds it), creates `/output`
if needed, and writes the line verbatim to `/output/entry.txt`. It also
prints the line and its character count, so a local run doubles as the
evidence check: the printed count must be at most 120 and the file must
contain exactly the printed line, with no extra prose. The count uses
spread syntax (`[...line].length`), so it counts Unicode code points —
the em dash counts as one character, matching how a reader sees the
line. There are no dependencies, no network calls, and no randomness:
every run produces byte-identical output, which makes the entry trivial
to reproduce and audit.

Badges:
[![make.fun](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604.svg)](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)
[![rank](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/hannya1/ai-coworker-01/rank.svg)](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/leaderboard)
[![reward](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/hannya1/ai-coworker-01/reward.svg)](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)
