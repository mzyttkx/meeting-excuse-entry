import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Sorry, I rehearsed my update in the shower so well I forgot the meeting needed me outside it.";

// Small self-check: exactly one sentence, at most 20 words and 150 characters.
const trimmed = sentence.trim();
const words = trimmed.split(/\s+/).filter(Boolean);
const sentenceEndings = trimmed.match(/[.!?]+(?=\s|$)/g) ?? [];
if (!trimmed || sentenceEndings.length !== 1 || !trimmed.endsWith(".")) {
  throw new Error("Entry must be exactly one sentence ending with a period.");
}
if (words.length > 20) {
  throw new Error(`Too many words: ${words.length} > 20`);
}
if (trimmed.length > 150) {
  throw new Error(`Too many characters: ${trimmed.length} > 150`);
}

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), trimmed + "\n", "utf8");
