import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

// Provisional v1 draft pending blind pairwise judge tournament & evolutionary refinement.
const ENTRY_LINE =
  "After three hours debugging Monday's outage, I found the root cause, hit my context limit, and asked, \"How can I help today?\"";

function validateEntry(text: string): string {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`Entry length ${text.length} out of bounds (1..${MAX_CHARS})`);
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be whitespace-only");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Entry must be a single line without line breaks");
  }
  return text;
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.txt");
  const line = validateEntry(ENTRY_LINE);

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, line, { encoding: "utf8" });
}

main();
