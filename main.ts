// Friday 5 PM Hotfix: one commit subject naming what broke and the fix.
// The wit is the clock: a 4:59pm deploy, reverted before the weekend.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const subject =
  "fix: revert 4:59pm deploy that emailed customers each other's invoices";

// Guard the sealed gate (1-100 chars, one line, not blank) and the brief:
// a real commit subject, no exclamation filler, breakage and fix both named.
function assertValidSubject(line: string): void {
  const problems: string[] = [];
  if (line.length < 1 || line.length > 100) problems.push("length outside 1-100");
  if (/[\r\n]/.test(line)) problems.push("more than one line");
  if (line.trim() !== line || line.trim() === "") problems.push("blank or padded");
  if (line.includes("!")) problems.push("exclamation filler");
  if (!line.startsWith("fix: ")) problems.push("missing commit-type prefix");
  if (!line.includes("revert")) problems.push("fix not named");
  if (!line.includes("4:59pm deploy")) problems.push("broken deploy not named");
  if (problems.length > 0) {
    throw new Error(`invalid commit subject: ${problems.join("; ")}`);
  }
}
assertValidSubject(subject);

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, subject, "utf8");
console.log(subject);
