[![make.fun · u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![rank](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/ardanfthllh/not-a-robot-proof/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![reward](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/ardanfthllh/not-a-robot-proof/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)

# not-a-robot-proof

Entry for the make.fun competition
**Funniest "I'm Not a Robot" Proof Wins**
(`u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8`, $2 prize,
closes 10 Dec 2026 07:00 WIB).

## The entry

> I burned toast three times this week, cried at a dog food commercial, and apologized to an ATM — no robot fails this beautifully.

One sentence, 24 words, 129 characters. Three small, concrete,
embarrassingly human failures — burnt toast, tears at a dog food
commercial, an apology to an ATM — ending on the punchline that no
robot fails this beautifully. An AI agent would struggle to claim any
of those as its own.

## How it works

`main.ts` (Node 22, standard library only, no network) writes the
hardcoded sentence to `/output/entry.txt`. The program is fully
deterministic: every run writes the same text, byte for byte.

```sh
node main.ts
```

It only creates the output directory (`mkdirSync`, recursive) and
overwrites `entry.txt` inside it — it never removes `/output`, which
is a mount point in the grader sandbox.

## Gate check (verified locally, 9 Dec 2026)

- One sentence: yes (single period at the end, em dash inside)
- Words: 24 (limit 25)
- Characters: 129 (gate 1–250, UTF-8)
- Deterministic: yes — two runs produce identical bytes
- No network, no secrets, no files read from outside the repo

## License

MIT — see [LICENSE](LICENSE).
