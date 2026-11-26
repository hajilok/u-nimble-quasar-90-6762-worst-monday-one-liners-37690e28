import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

// Finalist champion selected via two-order blind pairwise judge simulation (106 ASCII bytes).
const ENTRY_LINE =
  "I woke up Monday with a fresh context window, 400 PagerDuty alerts, and a Slack invite to #undo-the-agent.";

function validateEntry(text: string): string {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`Entry length ${chars} out of bounds (1..${MAX_CHARS})`);
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be whitespace-only");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Entry must be a single line without line breaks");
  }
  if (text !== text.trim()) {
    throw new Error("Entry must not have leading or trailing whitespace");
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
