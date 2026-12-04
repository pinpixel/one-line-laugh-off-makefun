import { mkdirSync, writeFileSync } from "node:fs";

// One short funny line, readable in a breath, that lands on its own.
const line = "My savings account and I are in a long-distance relationship: I know it exists, I just never see it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
