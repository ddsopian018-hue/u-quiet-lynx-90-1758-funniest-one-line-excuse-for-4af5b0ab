import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* v2 changed hinge — brutally honest confession: on time at 8:47, then rehearsing the excuse in spot B-14 until the rehearsal itself made me late. */
const line =
  "I arrived at 8:47 and sat in parking spot B-14 for 11 minutes rehearsing an excuse for being late — this sentence is the best one I came up with.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
