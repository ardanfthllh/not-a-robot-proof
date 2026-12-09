// not-a-robot-proof — entry for the make.fun competition
// "Funniest \"I'm Not a Robot\" Proof Wins"
// (u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
//
// The program writes a single sentence to /output/entry.txt: one line of
// proof that its author is a human, not an AI agent passing a test.
// The line leans on three small, concrete, embarrassingly human failures —
// burnt toast, tears at a dog food commercial, an apology to an ATM —
// and ends on the punchline that no robot fails this beautifully.
//
// Rules the entry must satisfy (from the competition kit):
//   - exactly one sentence, at most 25 words
//   - /output/entry.txt: UTF-8 text, 1–250 characters, not only whitespace
//   - deterministic: every run writes the same text, byte for byte
//   - Node 22, standard library only, no network access
//
// The output directory is a mount point in the grader sandbox, so we only
// create it (recursive) and overwrite entry.txt inside it — never remove it.
// (Removing /output would fail with EBUSY and exit 1 in the grader.)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text: one sentence, 24 words, 129 characters.
// Counted by hand and verified by the local check in GATE.md:
//   I(1) burned(2) toast(3) three(4) times(5) this(6) week(7)
//   cried(8) at(9) a(10) dog(11) food(12) commercial(13) and(14)
//   apologized(15) to(16) an(17) ATM(18) —(19) no(20) robot(21)
//   fails(22) this(23) beautifully(24).
const ENTRY =
  "I burned toast three times this week, cried at a dog food commercial, and apologized to an ATM — no robot fails this beautifully.";

// Where the grader reads the entry from. The harness mounts /output, so the
// absolute path the rules name is the default; OUTPUT_DIR only exists so the
// same program can be run locally in a sandbox without a /output mount.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
}

main();
