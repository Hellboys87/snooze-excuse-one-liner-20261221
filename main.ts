// One-line excuse for hitting snooze.
//
// The angle: sleepy bargaining as debt collection. The speaker spent
// half the night awake worrying about oversleeping, so in half-asleep
// logic the alarm itself owes the lost minutes back. Framing the plea
// as collecting on that debt — not begging for a favour — is the twist,
// and it keeps the negotiation aimed squarely at the alarm.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You owe me five more minutes — I spent half the night awake worrying I'd oversleep, and I intend to collect.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");

console.log(`Wrote ${line.length} characters to ${outputPath}`);
