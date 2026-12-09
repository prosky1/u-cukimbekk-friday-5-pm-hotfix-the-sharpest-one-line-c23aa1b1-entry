import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SUBJECT =
  "fix: revert 4:59pm deploy: 1,847 invoices went to the next customer, three already paid";
const DESTINATION = "/output/entry.txt";
const CHARACTER_CAP = 100;

function collectProblems(line: string): string[] {
  const problems: string[] = [];
  if (line.trim().length === 0) {
    problems.push("subject must not be blank");
  }
  if (line.length > CHARACTER_CAP) {
    problems.push(`subject is ${line.length} characters, cap is ${CHARACTER_CAP}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("subject must stay on one line");
  }
  if (!line.startsWith("fix: ")) {
    problems.push("subject must open with the fix: prefix");
  }
  if (line !== line.trim()) {
    problems.push("subject must not carry edge whitespace");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    problems.push("subject must not contain control characters");
  }
  return problems;
}

function emit(): void {
  const problems = collectProblems(SUBJECT);
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
  const payload = `${SUBJECT}\n`;
  if (Buffer.byteLength(payload, "utf8") > CHARACTER_CAP + 1) {
    throw new Error("payload exceeds the character cap once terminated");
  }
  mkdirSync(dirname(DESTINATION), { recursive: true });
  writeFileSync(DESTINATION, payload, "utf8");
  chmodSync(DESTINATION, 0o644);
}

try {
  emit();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
