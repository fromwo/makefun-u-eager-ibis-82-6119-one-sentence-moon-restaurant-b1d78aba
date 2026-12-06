import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-sentence review of a restaurant on the Moon, written by a diner
// who has just finished eating there. Verdict up front, then the
// one-sixth-gravity complaint that only a lunar dining room could cause.
const ENTRY =
  "Five stars for the food, one star because in one-sixth gravity my soup escaped the bowl, drifted across the dining room, and the waiter billed me for the extra oxygen I used chasing it.";

if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(`entry must be 1-240 characters, got ${ENTRY.length}`);
}
if (/\r|\n/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters`);
