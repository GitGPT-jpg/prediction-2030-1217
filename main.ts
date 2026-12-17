import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opener =
  "In 2030, robot baristas will remember everyone's order and self-driving buses will arrive on time — ";

const PUNCH = "and humans will still reply-all by accident.";

function validate(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) throw new Error("entry must not be empty");
  if (trimmed.length > 160) throw new Error(`entry too long: ${trimmed.length}`);
  if (trimmed.includes("\n")) throw new Error("entry must be one line");
  if (!trimmed.includes("2030")) throw new Error("entry must mention 2030");
  return trimmed;
}

const entry = validate(opener + PUNCH);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
