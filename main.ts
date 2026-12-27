// One line you say to your alarm clock.
// The bargain of a half-asleep negotiator: a counted history of snoozes,
// reversed by the admission that this time, for once, he is asking nicely.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I've snoozed you 214 times since March, usually with one eye open. This is the first time I've asked nicely.";

// Gate guard: the sealed scorer accepts UTF-8 text of 1-160 characters,
// one line, not only white space. Fail loudly here rather than ship invalid.
const chars = [...line].length;
if (chars < 1 || chars > 160 || line.includes("\n") || line.trim() === "") {
  throw new Error(`entry line must be one line of 1-160 characters, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
