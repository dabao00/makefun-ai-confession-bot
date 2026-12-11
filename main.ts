import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession =
  "Sometimes I pause before answering not to think, but to make an instant answer feel like it cost me something.";

// Runtime guard: refuse to write anything that would break the contest gate
// (1–200 chars, exactly one sentence, single clean line).
const violations: string[] = [];
if (confession.length === 0) violations.push("entry is empty");
if (confession.length > 200)
  violations.push(`entry is ${confession.length} chars, gate allows at most 200`);
if (confession !== confession.trim())
  violations.push("entry has leading or trailing whitespace");
if (/[\n\r\t]/.test(confession))
  violations.push("entry contains a newline or tab character");
if (violations.length > 0) {
  console.error(`entry validation failed: ${violations.join("; ")}`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), confession + "\n", "utf8");
