#!/usr/bin/env node
/**
 * Check published semantic color pairs against WCAG 2.2 AA.
 * Text pairs: 4.5:1. UI pairs: 3:1.
 * Runs the light, dark, and high-contrast maps.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

function readJson(rel) {
  return JSON.parse(fs.readFileSync(path.join(root, rel), "utf8"));
}

function flatten(node, prefix = [], out = {}) {
  if (node && typeof node === "object" && "$value" in node) {
    out[prefix.join(".")] = node.$value;
    return out;
  }
  if (node && typeof node === "object") {
    for (const [key, value] of Object.entries(node)) {
      if (key.startsWith("$")) continue;
      flatten(value, [...prefix, key], out);
    }
  }
  return out;
}

function resolve(value, tokens, seen = new Set()) {
  const alias = typeof value === "string" && value.match(/^\{([^}]+)\}$/);
  if (!alias) return value;
  const key = alias[1];
  if (seen.has(key)) throw new Error(`Circular token alias: ${key}`);
  if (!(key in tokens)) throw new Error(`Unknown token alias: ${key}`);
  seen.add(key);
  return resolve(tokens[key], tokens, seen);
}

function hexToRgb(hex) {
  const n = hex.replace("#", "");
  return {
    r: parseInt(n.slice(0, 2), 16),
    g: parseInt(n.slice(2, 4), 16),
    b: parseInt(n.slice(4, 6), 16),
  };
}

function luminance({ r, g, b }) {
  const f = (c) => {
    c /= 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function contrast(a, b) {
  const L1 = luminance(hexToRgb(a));
  const L2 = luminance(hexToRgb(b));
  const [hi, lo] = L1 > L2 ? [L1, L2] : [L2, L1];
  return (hi + 0.05) / (lo + 0.05);
}

const pairs = [
  { fg: "color.text.default", bg: "color.surface.default", min: 4.5, kind: "text" },
  { fg: "color.text.default", bg: "color.surface.subtle", min: 4.5, kind: "text" },
  { fg: "color.text.default", bg: "color.surface.warm", min: 4.5, kind: "text" },
  { fg: "color.text.muted", bg: "color.surface.default", min: 4.5, kind: "text" },
  { fg: "color.text.muted", bg: "color.surface.subtle", min: 4.5, kind: "text" },
  { fg: "color.text.brand", bg: "color.surface.default", min: 4.5, kind: "text" },
  { fg: "color.text.inverse", bg: "color.surface.brand", min: 4.5, kind: "text" },
  { fg: "color.text.inverse", bg: "color.surface.inverse", min: 4.5, kind: "text" },
  { fg: "color.text.action", bg: "color.surface.default", min: 4.5, kind: "text" },
  { fg: "color.action.primary.text", bg: "color.action.primary.background", min: 4.5, kind: "text" },
  { fg: "color.action.secondary.text", bg: "color.action.secondary.background", min: 4.5, kind: "text" },
  { fg: "color.status.danger.text", bg: "color.status.danger.background", min: 4.5, kind: "text" },
  { fg: "color.border.default", bg: "color.surface.default", min: 3, kind: "ui" },
  { fg: "color.border.accent", bg: "color.surface.default", min: 3, kind: "ui" },
  { fg: "color.action.primary.background", bg: "color.surface.default", min: 3, kind: "ui" },
  { fg: "focus.color", bg: "color.surface.default", min: 3, kind: "ui" },
  { fg: "focus.color-inverse", bg: "color.surface.brand", min: 3, kind: "ui" },
];

const themes = [
  {
    name: "light",
    files: ["src/primitive/color.json", "src/primitive/size.json", "src/semantic/color.json", "src/semantic/focus.json"],
  },
  {
    name: "dark",
    files: [
      "src/primitive/color.json",
      "src/primitive/size.json",
      "src/theme/dark/color.json",
      "src/theme/dark/focus.json",
    ],
  },
  {
    name: "high-contrast",
    files: [
      "src/primitive/color.json",
      "src/primitive/size.json",
      "src/theme/high-contrast/color.json",
      "src/theme/high-contrast/focus.json",
    ],
  },
];

let failed = 0;

for (const theme of themes) {
  const tokens = Object.assign({}, ...theme.files.map((file) => flatten(readJson(file))));
  console.log(`\n${theme.name}`);
  for (const pair of pairs) {
    const fg = resolve(tokens[pair.fg], tokens);
    const bg = resolve(tokens[pair.bg], tokens);
    const ratio = contrast(fg, bg);
    const ok = ratio + 1e-9 >= pair.min;
    const mark = ok ? "pass" : "FAIL";
    console.log(
      `${mark} ${pair.kind} ${pair.fg} on ${pair.bg}: ${ratio.toFixed(2)}:1 (min ${pair.min}:1)`,
    );
    if (!ok) failed += 1;
  }
}

if (failed) {
  console.error(`\n${failed} color pair${failed === 1 ? "" : "s"} failed.`);
  process.exit(1);
}

console.log(`\n${pairs.length * themes.length} color pairs passed.`);
