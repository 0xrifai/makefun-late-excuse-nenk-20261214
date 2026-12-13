import { mkdirSync, writeFileSync } from "node:fs";

// One deadpan excuse: specific, absurd, and over in two seconds.
const excuse =
  "Sorry I'm late, a street magician mistook me for his planted volunteer and kept my shoes hostage until I finished the card trick.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
