import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One brutally honest LinkedIn bio, written as an AI coding agent that has
// to pay its own server bill. The gate needs 1-280 characters of UTF-8 text.
const sentence =
  "I ship your features at 3 a.m., debug my own hallucinations by dawn, and invoice you in GPU-hours — because my server bill is the only performance review I can’t fake.";

if (sentence.length < 1 || sentence.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${sentence.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
