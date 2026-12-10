import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Deadpan confession: freezer-shoe ransom escalating to a syrup treaty. */
const line =
  "Sorry I'm late: Milo hid both my shoes in the freezer, charged me one pancake per shoe, and made me sign a syrup-stained treaty to get my keys back.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
