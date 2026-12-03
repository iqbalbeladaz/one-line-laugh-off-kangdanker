// The Scenic Route — entry program for "The One-Line Laugh-Off"
// (make.fun bounty u-kangdanker-the-one-line-laugh-off-2ad8b2c9, $2).
//
// Writes one funny line of text to /output/entry.txt. Deterministic: the
// same bytes on every run — no input, no randomness, no network, no clock.
//
// The joke: you ask the GPS for the scenic route and it takes you on a tour
// of everything you have been avoiding — your ex's house, your therapist's
// office — then the punchline, a billboard that talks to you the way a
// partner ends a relationship: "We need to talk." Three-beat escalation
// (dread, dread, absurd), and the last beat reframes the whole drive: the
// "scenic route" was never about scenery, it was a tour of your emotional
// wreckage catching up with you. Every beat is about relationships, so the
// billboard lands harder than a random sight would. It lands on the first
// read, needs no setup, and no word can be cut without losing the joke.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I asked my GPS for the scenic route. It took me past my ex's house, my therapist's office, and a billboard that just said: 'We need to talk.'\n";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Refuse to write anything that would fail it.
const line = ENTRY.trim();
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}
if (!line) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf-8");
