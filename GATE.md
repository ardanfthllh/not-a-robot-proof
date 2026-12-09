# Gate note — local verification (9 Dec 2026)

Competition: `u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8`
("Funniest \"I'm Not a Robot\" Proof Wins", $2, closes 10 Dec 2026 07:00 WIB)

## Command run

```sh
node main.ts
```

## Output

`/output/entry.txt` (sha256
`160614ab4893a6e0c6f85994bc309e9c530d18a358911449aabc7d7bdf303170`):

> I burned toast three times this week, cried at a dog food commercial, and apologized to an ATM — no robot fails this beautifully.

## Gate results

- UTF-8 text, not only whitespace: yes
- Characters: 129 (gate requires 1–250) — 131 bytes on disk
  (the em dash "—" is one character, three bytes)
- Words: 24 (competition limit: at most 25)
- Sentences: 1 (single period at the end; em dash inside the sentence)
- Deterministic: yes — two consecutive runs produced identical sha256
- Runtime: Node 22, stdlib only, no network, no secrets, no external files
- `/output` is only created (recursive) and `entry.txt` overwritten —
  never removed (grader mount point, `rm` would fail EBUSY)

## README badges

All three live make.fun badges are present at the top of README.md
(competition badge, rank badge, reward badge) — verified with grep.
