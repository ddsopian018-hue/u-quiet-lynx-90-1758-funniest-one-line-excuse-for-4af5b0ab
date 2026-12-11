// The excuse works by staging a tiny knockout bracket in the car park.
// One finalist is the classic, weightless alibi: "traffic".
// The other finalist is the truth, over-documented on purpose:
// a clock reading, a painted bay number, a counted rehearsal.
// Specificity is the tell — liars polish, confessors itemise.
// When the honest sentence wins, saying it becomes the proof,
// because the audience hears the champion delivered live.
// Eleven minutes of preparation for one line is the real confession:
// the lateness was brief, but the cover story got a full rehearsal.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const championLine =
  'I arrived at 8:47 and sat in parking spot B-14 for 11 minutes rehearsing an excuse for being late — this sentence just beat "traffic" in the final.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), championLine + "\n", "utf8");
