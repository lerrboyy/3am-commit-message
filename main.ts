import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "fix: the bug only appears when someone is watching, so I closed my eyes and merged it anyway";

const MAX_CHARS = 139;

function main() {
  const chars = [...LINE].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1..${MAX_CHARS} chars, got ${chars}`);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (LINE !== LINE.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  for (const ch of LINE) {
    if (ch.codePointAt(0) < 0x20 || ch.codePointAt(0) === 0x7f) {
      throw new Error("entry must not contain control characters");
    }
  }

  const outDir = "/output";
  if (!existsSync(outDir)) {
    mkdirSync(outDir, { recursive: true });
  }
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE + "\n", "utf8");

  const back = readFileSync(outPath, "utf8");
  if (back !== LINE + "\n") {
    throw new Error("read-back verification failed: entry.txt does not match the line");
  }
  const leftovers = readdirSync(outDir).filter((name) => name !== "entry.txt");
  if (leftovers.length > 0) {
    throw new Error(`unexpected files left in /output: ${leftovers.join(", ")}`);
  }
  const lines = back.split("\n");
  if (lines.length !== 2 || lines[1] !== "" || [...lines[0]].length !== chars) {
    throw new Error("entry.txt must contain exactly one line");
  }
  console.log(`wrote ${outPath} (${chars} chars)`);
}

main();
