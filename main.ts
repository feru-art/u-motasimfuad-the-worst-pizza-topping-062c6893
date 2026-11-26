import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pitchText = "Try the pizza topped with snooze buttons: hit one for nine more minutes, and dinner keeps postponing itself until breakfast.";
function resolveOutputDirectory(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  return configured && configured.length > 0 ? configured : "/output";
}

function writeEntry(): void {
  const directory = resolveOutputDirectory();
  const target = join(directory, "entry.txt");
  mkdirSync(directory, { recursive: true });
  writeFileSync(target, pitchText, "utf8");
}

writeEntry();
