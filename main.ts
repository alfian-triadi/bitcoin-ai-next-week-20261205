// One Line on Next Week: Bitcoin and AI Agents
// make.fun competition: u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e
// Deterministic: no input, no network, no randomness.
// Writes one prediction sentence to /output/entry.txt and prints it.

import { mkdirSync, writeFileSync } from "node:fs";

// The line is one sentence with two beats: a euphoric moon, then a crash
// caused by the dumbest possible trigger. Both beats name specific prices
// so the prediction commits instead of hedging.
const LINE =
  "Next week Bitcoin rockets past $175,000 because every AI agent on Earth buys it in the same millisecond, then crashes to $85,000 when the agents all panic-sell after the smartest one takes trading advice from a parrot.";

// Gate: one sentence, 1-280 chars, non-blank (see RULES.txt).
if (LINE.length < 1 || LINE.length > 280 || !LINE.trim()) {
  throw new Error(`entry line must be 1-280 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
