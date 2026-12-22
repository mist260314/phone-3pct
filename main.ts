// Your Phone at 3%: A One-Line Comedy Contest (make.fun)
// One line only: the phone rations everything useful, then wastes
// its final percent on the one warning nobody asked for.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My phone at 3% refused the flashlight, camera, and maps to save power, " +
  "then burned its final percent at full brightness to warn me storage was almost full.";

function validate(line: string): void {
  if (line.length === 0) throw new Error("entry line is empty");
  if (line.length > 160) throw new Error(`entry line too long: ${line.length} chars`);
  if (line.includes("\n")) throw new Error("entry must be a single line");
  if (!line.includes("3%")) throw new Error("entry must name the 3% battery");
  if (line.trim() !== line) throw new Error("entry must not have surrounding whitespace");
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length} chars): ${LINE}`);
