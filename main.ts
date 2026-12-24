// One Bowl, Five Minutes: Best High-Protein Snack
// Writes the single plain-text recipe (max 180 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Whisk 170g Greek yogurt, 80g cottage cheese, 1 tbsp peanut butter, 1 tsp honey, cinnamon & salt till silky; top with 1/2 banana coins + 2 tbsp granola. ~32g protein, 3 min!";

// The gate accepts 1–180 characters of UTF-8 text; fail loudly rather than
// ever writing an entry that would be refused.
if (entry.length < 1 || entry.length > 180) {
  throw new Error(`entry is ${entry.length} characters, outside 1-180`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`${entry.length} characters`);
