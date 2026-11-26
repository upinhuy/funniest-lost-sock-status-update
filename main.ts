// Funniest Lost Sock Status Update
// Writes one original status update, in the voice of a lost sock,
// to /output/entry.txt. Pure Node standard library, no network,
// no input files, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one line, 116 characters, written by the author of this
// program. The sock was not eaten by the dryer -- it left on purpose,
// and its partner has already moved on.
const ENTRY =
  "I wasn't eaten by the dryer. I left. My partner's dating a dish towel now. I live inside a shoe. Don't come looking.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // The gate requires 1 to 120 characters, one line of text.
  const length = [...ENTRY].length;
  if (length < 1 || length > 120) {
    throw new Error(`entry is ${length} characters, must be 1-120`);
  }
  if (ENTRY.trim() === "" || ENTRY.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  console.log(`wrote ${length} characters to ${OUTPUT_PATH}`);
}

main();
