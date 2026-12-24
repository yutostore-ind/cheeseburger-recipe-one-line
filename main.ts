import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Toast soft bun 20s; smash 45g 80/20 beef thin, sear 60s/side, salt-pepper, melt American cheese; 2 pickles, 1 tsp diced onion, ketchup, mustard; steam-wrap 30s.";

const MAX_ENTRY_CHARS = 160;
if (LINE.length > MAX_ENTRY_CHARS || LINE.includes("\n")) {
  throw new Error(`entry must be one line of at most ${MAX_ENTRY_CHARS} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n");
console.log(LINE);
