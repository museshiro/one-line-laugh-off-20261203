// The One-Line Laugh-Off — entry by museshiro.
// Writes one joke line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22, no dependencies, no network access.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The lab's new gravity detector kept falling off the table, which the grant committee called 'promising preliminary data.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // The directory already exists; ignore and continue to the write.
}

try {
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
} catch (err) {
  console.error(`Failed to write entry.txt: ${err}`);
  process.exit(1);
}
