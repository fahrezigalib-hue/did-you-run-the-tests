// The Funniest 'Did You Run the Tests?' Excuse — one-line entry for make.fun.
// Writes the excuse to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Entry: 78 characters, within the 140-character cap in RULES.txt.
// Verified locally: entry.txt content matches the approved draft exactly.
// Built in session 4d868145-b2ff-45e5-a888-f94651a2f489.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const LINE =
  "'Of course I ran the tests,' I said, as the tests ran for the very first time.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
