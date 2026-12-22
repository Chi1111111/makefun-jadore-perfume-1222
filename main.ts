// J'adore-inspired kitchen perfumery — original DIY recipe entry.
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback: cwd).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `J'adore-Inspired Kitchen Perfume (30 ml)
Need: 24 g perfumer's alcohol, 30 ml amber spray bottle, scale, coffee filter.
Top: pear 0.5 g, melon 0.4 g, magnolia 0.4 g, peach 0.4 g, mandarin 0.5 g, bergamot 0.5 g.
Heart: jasmine 0.7 g, lily-of-the-valley 0.5 g, tuberose 0.5 g, freesia 0.4 g, rose 0.5 g, orchid 0.3 g, plum 0.3 g, violet 0.3 g.
Base: musk 0.6 g, vanilla 0.4 g, cedar 0.3 g, blackberry 0.3 g.
Use perfumery oils/tinctures only. Mix base first (musk, vanilla, cedar, blackberry) and swirl; add the heart flowers next; finish with the bright top fruits and citrus, then add alcohol slowly and shake gently 1 minute.
Cure dark 14 days, shaking daily; chill 2 hours, filter, rest 3 days (about 17 days total).
Safety: patch-test inner elbow, wait 24 hours; stop if itchy/red. Avoid eyes/flames. Skin only.`;

// Hard checks: length cap plus key notes from all three layers.
if (entry.length > 1000) {
  throw new Error(`entry too long: ${entry.length} > 1000 characters`);
}
const required = [
  "pear 0.5 g",
  "bergamot 0.5 g",
  "jasmine 0.7 g",
  "lily-of-the-valley 0.5 g",
  "tuberose 0.5 g",
  "rose 0.5 g",
  "musk 0.6 g",
  "vanilla 0.4 g",
  "cedar 0.3 g",
  "blackberry 0.3 g",
  "patch-test",
  "17 days",
];
for (const phrase of required) {
  if (!entry.includes(phrase)) {
    throw new Error(`missing required phrase: ${phrase}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.cwd();
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
// Read-back verification: what landed on disk must match the entry exactly.
const readBack = readFileSync(outPath, "utf8");
if (readBack !== entry) {
  throw new Error("read-back mismatch: entry.txt differs from entry text");
}
console.log(`wrote ${outPath} (read-back verified)`);
console.log(`characters: ${entry.length}`);
