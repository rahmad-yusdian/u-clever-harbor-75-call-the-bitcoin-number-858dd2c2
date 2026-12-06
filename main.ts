// Entry for make.fun's "Call the Bitcoin number" bounty.
// This program writes one Bitcoin price call — a definite price number for
// 00:00 UTC on 8 December 2026 plus one sentence of reasoning — to
// /output/entry.txt. The entry must be 1 to 280 characters.
// The number is grounded in the live market: BTC traded near $43,700 on
// 6 December 2026 after a ~27% weekly flush that bottomed at $42,000 on
// 4 December, with $45,000 the breakdown level to reclaim.
// The output is deterministic: the same call is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `$44,850 at 00:00 UTC on 8 December 2026: after a 27% weekly flush to the $42,000 low, dip buyers defend it and short-covering carries price back toward the $45,000 breakdown level.`;

// The call is one stated number followed by exactly one sentence of
// reasoning, so there is exactly one sentence end (the final period);
// the dollar figures contain commas, not periods, so they add none.
// A trailing newline is never written: the file holds exactly the entry.
const sentenceEnds = (ENTRY.match(/[.!?](?=\s+[A-Z]|$)/g) ?? []).length;
if (ENTRY.length < 1 || ENTRY.length > 280 || sentenceEnds !== 1) {
  throw new Error(
    `Entry must be 1-280 chars with exactly one sentence, got ${ENTRY.length} chars and ${sentenceEnds} sentence ends.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry.txt (${Buffer.byteLength(ENTRY, "utf8")} bytes).`);
