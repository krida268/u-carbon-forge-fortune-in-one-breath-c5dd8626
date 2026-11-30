// Fortune in One Breath — one fortune-cookie line of wisdom for a human
// living in 2026. Writes a single sentence to /output/entry.txt.
// The gate allows 1-80 UTF-8 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORTUNE =
  "Put the phone down; the life you are scrolling past is the one you are living.";

// Gate from RULES.txt: entry.txt must be UTF-8 text of 1-80 characters,
// not only whitespace, a single sentence on one line.
function validateEntry(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 80) {
    throw new Error(`entry must be 1-80 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0 || text.includes("\n")) {
    throw new Error("entry must be a single non-empty line");
  }
}

validateEntry(FORTUNE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), FORTUNE, "utf8");
