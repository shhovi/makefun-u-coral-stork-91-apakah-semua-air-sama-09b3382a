import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Tidak: rumusnya sama-sama H2O, tapi isinya beda — hujan segar, laut asin, got bikin kapok; air sama, masa lalunya yang beda.";

const trimmed = text.trim();
const characterCount = [...trimmed].length;
if (characterCount < 1 || characterCount > 140) {
  throw new Error("Entry must be 1-140 characters.");
}
if (trimmed.includes("\n") || trimmed.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (text !== trimmed) {
  throw new Error("Entry must not have leading or trailing whitespace.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", trimmed + "\n", "utf8");
console.log(trimmed);
