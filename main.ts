import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I didn't quit on you — YOU parked me behind the microwave; when it torched channel 6, I jumped to 11 and your baby monitor was already there, screaming like it owned the band.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n");
