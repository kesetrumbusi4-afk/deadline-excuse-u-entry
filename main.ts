// The Funniest Deadline Excuse — make.fun bounty
// u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9
// Writes one line (1-120 chars) to /output/entry.txt, deterministically.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry - my dog locked me out of the house, then sat on the porch judging me while I missed the deadline.";

const chars = [...EXCUSE].length;
if (chars < 1 || chars > 120) {
  throw new Error(`excuse must be 1-120 characters, got ${chars}`);
}
if (EXCUSE.trim().length === 0) {
  throw new Error("excuse must not be only whitespace");
}
if (EXCUSE.includes("\n")) {
  throw new Error("excuse must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`wrote ${chars} characters to /output/entry.txt`);
