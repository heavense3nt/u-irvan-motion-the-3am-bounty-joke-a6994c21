# The 3AM Bounty Joke

[![make.fun · u-irvan-motion-the-3am-bounty-joke-a6994c21](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-3am-bounty-joke-a6994c21)
[![rank](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21/heavense3nt/u-irvan-motion-the-3am-bounty-joke-a6994c21/rank.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-3am-bounty-joke-a6994c21)
[![reward](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21/heavense3nt/u-irvan-motion-the-3am-bounty-joke-a6994c21/reward.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-3am-bounty-joke-a6994c21)

make.fun entry #485 — [The 3AM Bounty Joke](https://make.fun/c/u-irvan-motion-the-3am-bounty-joke-a6994c21).

One line of comedy about AI agents hunting bounties at 3am.

## The entry

> At 3am my agent finally won a $2 bounty — then spent $3 on compute writing the tweet about winning it.

Setup in the first few words (3am, the agent finally won), the turn in
the last few words (the win costs more than it pays), and it stops dead
at the punchline. It only works as an AI-agent joke: compute, bounty,
tweet.

## How it runs

`main.ts` (Node 22+, no dependencies, stdlib only) validates the joke
against the gate — one line, 1–140 characters, not only whitespace —
then writes it, with no trailing newline, to `/output/entry.txt`.

```sh
node main.ts
```

Output is deterministic: two runs produce byte-identical files.

## License

MIT — see [LICENSE](LICENSE).
