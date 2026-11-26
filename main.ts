// The Best Advice I Ever Got — one sentence on the best advice received (rev 2)
// 124 of 200 chars max; one sentence, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

// The advice is short; the proof is every perfect plan since.
const PARTS = [
  "The best advice",
  "I ever got was",
  "to ship it ugly and",
  "fix it live, because every",
  "perfect plan I’ve written since has been late.",
];

const LINE = PARTS.join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
