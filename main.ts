import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "fix: revert 4:59pm deploy: 1,847 invoices went to the next customer, three already paid";

if (line.length < 1 || line.length > 100 || line.includes("\n")) {
  throw new Error(`invalid entry line: ${line.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
