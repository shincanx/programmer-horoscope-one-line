import * as fs from "node:fs";
import * as path from "node:path";

const TEXT = `The stars say your Friday deploy will go perfectly, which is exactly how you will know the stars have never shipped on a Friday.`;

// The gate requires 1-159 characters of non-whitespace UTF-8 text in one
// line, so refuse to write anything that would fail it instead of silently
// shipping an invalid entry.
if (TEXT.length === 0 || TEXT.length > 159 || TEXT.trim().length === 0) {
  throw new Error(`entry must be 1-159 characters, got ${TEXT.length}`);
}
if (TEXT.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`Wrote ${TEXT.length} characters to entry.txt`);
