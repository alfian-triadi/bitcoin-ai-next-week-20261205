// One Line on Next Week: Bitcoin and AI Agents
// make.fun competition: u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e
// Deterministic: no input, no network, no randomness.
// Writes one prediction sentence to /output/entry.txt and prints it.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Next week Bitcoin rockets past $150,000 because every AI agent on Earth buys it in the same millisecond, then crashes to $90,000 when the agents all panic-sell after one of them takes trading advice from a parrot.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
