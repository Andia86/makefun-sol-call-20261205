// SOL tomorrow call entry: writes the call to /output/entry.txt.
// Eight candidate calls were written off the live tape; this one won its
// double-order duels under the competition's own judge brief.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tomorrow SOL prints $64.10: the bounce attempts keep failing at $67 because sellers from the November unlock are still distributing; a close above $67.50 kills this call.";
const LIMIT = 300;

function check(line: string): void {
  if (line.includes("\n") || line.includes("\r")) throw new Error("entry must be a single line");
  if (line.trim().length === 0) throw new Error("entry is empty");
  if (line.length > LIMIT) throw new Error(`entry is ${line.length} chars, over ${LIMIT}`);
  if (Buffer.byteLength(line, "utf8") > LIMIT * 3) throw new Error("entry too long in bytes");
}

check(LINE);
// A sharp call must name both its target and its invalidation; guard both.
if (!LINE.includes("$64.10")) throw new Error("the target level has drifted");
if (!LINE.includes("$67.50")) throw new Error("the invalidation level has drifted");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length} chars)`);
