import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "In our defense, the latch clicked before we could jingle, so we hid in your coat pocket and are now sitting on a March bus ticket like tiny kings who pay no rent.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
