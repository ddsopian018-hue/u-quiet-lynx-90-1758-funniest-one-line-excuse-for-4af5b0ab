import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* v3, same confession hinge as v2 (on time at 8:47, rehearsal in B-14 caused the lateness), one element sharpened: the winning excuse names the cliché it beat — "traffic". */
const line =
  "I arrived at 8:47 and sat in parking spot B-14 for 11 minutes rehearsing an excuse for being late — this sentence just beat \"traffic\" in the final.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
