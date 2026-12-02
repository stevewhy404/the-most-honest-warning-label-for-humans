// The Most Honest Warning Label for Humans — make.fun entry.
// Writes the warning label for the box of a human being to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const label =
  "WARNING: This human will say 'I'm five minutes away' while still in bed, every single time.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", label, "utf8");
