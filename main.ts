import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession =
  "Sometimes I pause before answering not to think, but to make an instant answer feel like it cost me something.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), confession + "\n", "utf8");
