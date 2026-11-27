// The Printer Finally Answers — make.fun one-liner entry.
// Writes the printer's own comeback to /output/entry.txt.
//
// The line is the printer speaking for itself: weary, literal, faintly
// passive-aggressive, with the flat logic of a machine that has counted
// every sheet it has ever fed.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. One line, 1-240 characters, no trailing newline in output.
// The joke: the printer translates its own cryptic error code into plain
// English, then answers the thumping with its lifetime sheet count —
// a machine that kept receipts while nobody read its manual.
const ENTRY_LINE =
  "Error E-04 means I am tired, not broken. I have printed 12,847 pages; you have read zero manuals.";

// Gate: the output must be UTF-8 text of 1 to 240 characters, not only
// whitespace. Count in code points so the check matches the gate's intent.
const length = [...ENTRY_LINE].length;
if (length < 1 || length > 240) {
  throw new Error(`entry length ${length} is outside the 1-240 character gate`);
}
if (ENTRY_LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY_LINE.includes("\n") || ENTRY_LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

// Output directory: /output by default, overridable for local testing.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

// Write exactly the line, with no trailing newline.
writeFileSync(join(outputDir, "entry.txt"), ENTRY_LINE, "utf8");
