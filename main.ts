// The Friday Afternoon Alibi — make.fun entry.
//
// Writes one Friday-afternoon excuse (110 characters, under the 160 cap)
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt in the grader).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I autosaved a blank page over your finished report at 4:59pm Friday. The undo button is on leave until Monday.";

// Hard gate from the competition rules: the entry must be 1-160 UTF-8
// characters. Refuse to write anything invalid rather than risk a 0.
if (EXCUSE.length < 1 || EXCUSE.length > 160 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse is ${EXCUSE.length} chars, outside the 1-160 gate`);
}
// Keep the text plain ASCII so characters equal bytes: the tie-break
// favours the smaller text, and 110 chars must stay 110 bytes.
if (Buffer.byteLength(EXCUSE, "utf8") !== EXCUSE.length) {
  throw new Error("excuse must be plain ASCII so chars equal bytes");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, EXCUSE, "utf8");

// Read back and confirm the file holds exactly the excuse.
if (readFileSync(outPath, "utf8") !== EXCUSE) {
  throw new Error("entry.txt does not match the excuse");
}
