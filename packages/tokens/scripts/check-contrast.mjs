#!/usr/bin/env node
/**
 * Check published semantic color pairs against WCAG 2.2 AA.
 * Text pairs: 4.5:1. UI pairs: 3:1.
 * Runs the light, dark, and high-contrast maps.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { checkPairs, flatten, pairs, themes } from "./contrast-lib.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

function readJson(rel) {
  return JSON.parse(fs.readFileSync(path.join(root, rel), "utf8"));
}

let failed = 0;

for (const theme of themes) {
  const tokens = Object.assign({}, ...theme.files.map((file) => flatten(readJson(file))));
  console.log(`\n${theme.name}`);
  for (const result of checkPairs(tokens)) {
    const mark = result.ok ? "pass" : "FAIL";
    console.log(
      `${mark} ${result.kind} ${result.fg} on ${result.bg}: ${result.ratio.toFixed(2)}:1 (min ${result.min}:1)`,
    );
    if (!result.ok) failed += 1;
  }
}

if (failed) {
  console.error(`\n${failed} color pair${failed === 1 ? "" : "s"} failed.`);
  process.exit(1);
}

console.log(`\n${pairs.length * themes.length} color pairs passed.`);
