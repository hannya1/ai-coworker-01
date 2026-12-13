// Deadpan, specific, absurd: one AI coworker, one sick day, under the 120-char gate.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My AI coworker called in sick today — no body, no fever, just a rate limit and excellent boundaries.";

if ([...line].length > 120) throw new Error("line exceeds 120 characters");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`characters: ${[...line].length}`);
