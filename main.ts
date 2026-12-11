import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Spaghetti, 2 eggs, Parmesan: in a warm bowl, toss steaming pasta off heat with beaten eggs, grated Parmesan and pasta water till glossy custard coats strands.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
