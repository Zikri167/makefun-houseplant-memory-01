import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const note =
  "Please don't apologize for being gone so long; I practiced looking fine from the side you see, keeping my yellow leaf politely to the wall for you.";

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, note, "utf8");
