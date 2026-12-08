// BTC Tomorrow: Sharpest Price Call Wins — make.fun entry
// Writes one BTC call for tomorrow to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node 22, no dependencies. Deterministic:
// same bytes on every run.
//
// The call (gate: 1-400 characters): BTC near $47,850 on 8 December 2026,
// bouncing off the $46,520 overnight low (Kraken 24h low $46,520.90) and
// pressing the $48,000 level after the December washout from the $40,830
// low on 5 December. Long into tomorrow toward $49,820: dip-buying plus
// short covering above $48,000 should carry BTC through the range top; if
// $45,900 breaks, the recovery is dead and this call is wrong. One sharp,
// committed thesis: direction, catalyst, and an exact invalidation level.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin holds near $47,850, bouncing off the $46,520 overnight low and pressing $48,000 after the December washout from $40,830. Long into tomorrow toward $49,820: a break of $48,000 triggers dip-buying and short covering that carries BTC through the range top; if $45,900 breaks, the recovery is dead and this call is wrong.";

// Validate the gate before writing anything: UTF-8 text, 1-400 characters,
// not only white space (the sealed scorer's Valid column).
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.length < 1 || ENTRY.length > 400) {
  throw new Error(`entry must be 1-400 characters, got ${ENTRY.length}`);
}
if (!ENTRY.includes("$49,820") || !ENTRY.includes("$45,900")) {
  throw new Error("entry must state its target and invalidation levels");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and confirm the file holds exactly the validated entry.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the validated entry");
}
console.log(`wrote ${outPath} (${ENTRY.length} characters)`);
