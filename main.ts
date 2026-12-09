import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Whisk the seasoning packet with a spoon of peanut butter, chili crisp, black vinegar, and hot noodle water; toss with noodles, a jammy egg, and scallions — instant dan dan.";

// Gate: 1-180 characters of UTF-8 text.
if (entry.length < 1 || entry.length > 180) throw new Error("entry outside gate");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
