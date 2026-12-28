#!/usr/bin/env node
/**
 * Build CSS variables, Figma DTCG JSON, and WordPress theme.json
 * from the token source. Dark and high-contrast maps override
 * semantic color and focus tokens.
 */
import StyleDictionary from "style-dictionary";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
process.chdir(root);

const defaultSource = [
  "src/primitive/**/*.json",
  "src/semantic/**/*.json",
  "src/component/**/*.json",
];

function themeSource(theme) {
  return [
    "src/primitive/**/*.json",
    "src/semantic/font.json",
    "src/semantic/space.json",
    "src/semantic/radius.json",
    "src/semantic/shadow.json",
    "src/semantic/motion.json",
    "src/semantic/size.json",
    `src/theme/${theme}/*.json`,
    "src/component/**/*.json",
  ];
}

async function buildCss({ source, destination, selector, filter, verbosity = "default" }) {
  const sd = new StyleDictionary({
    source,
    log: { verbosity },
    platforms: {
      css: {
        transformGroup: "css",
        buildPath: "dist/css/",
        files: [
          {
            destination,
            format: "css/variables",
            filter,
            options: { selector, outputReferences: true },
          },
        ],
      },
    },
  });
  await sd.buildAllPlatforms();
}

const semanticColorRoles = new Set(["text", "surface", "action", "border", "status"]);

function themeOverride(token) {
  if (token.path[0] === "focus") return true;
  return token.path[0] === "color" && semanticColorRoles.has(token.path[1]);
}

function stripGeneratedHeader(css) {
  return css.replace(/^\/\*\*[\s\S]*?\*\/\s*/, "");
}

async function readJson(rel) {
  return JSON.parse(await fs.readFile(path.join(root, rel), "utf8"));
}

function mergeTokens(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (key.startsWith("$")) {
      target[key] = value;
      continue;
    }
    if (
      value &&
      typeof value === "object" &&
      !("$value" in value) &&
      target[key] &&
      typeof target[key] === "object"
    ) {
      mergeTokens(target[key], value);
    } else {
      target[key] = value;
    }
  }
  return target;
}

async function collectSource(files) {
  const tree = {};
  for (const file of files) {
    mergeTokens(tree, await readJson(file));
  }
  return tree;
}

async function listJson(dir) {
  const abs = path.join(root, dir);
  const entries = await fs.readdir(abs, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const rel = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await listJson(rel)));
    else if (entry.name.endsWith(".json")) files.push(rel);
  }
  return files.sort();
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

function titleCase(slug) {
  return slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function shadowToCss(value) {
  if (!value || typeof value !== "object") return String(value);
  const { offsetX, offsetY, blur, spread, color } = value;
  return `${offsetX} ${offsetY} ${blur} ${spread ?? "0"} ${color}`;
}

async function writeFigma() {
  const primitive = await listJson("src/primitive");
  const semantic = await listJson("src/semantic");
  const component = await listJson("src/component");
  const light = await collectSource([...primitive, ...semantic, ...component]);
  const dark = await collectSource([
    ...primitive,
    ...semantic.filter((f) => !f.endsWith("color.json") && !f.endsWith("focus.json")),
    ...(await listJson("src/theme/dark")),
    ...component,
  ]);
  const highContrast = await collectSource([
    ...primitive,
    ...semantic.filter((f) => !f.endsWith("color.json") && !f.endsWith("focus.json")),
    ...(await listJson("src/theme/high-contrast")),
    ...component,
  ]);

  const outDir = path.join(dist, "figma");
  await fs.mkdir(outDir, { recursive: true });
  await fs.writeFile(path.join(outDir, "tokens.json"), JSON.stringify(light, null, 2) + "\n");
  await fs.writeFile(path.join(outDir, "dark.json"), JSON.stringify(dark, null, 2) + "\n");
  await fs.writeFile(
    path.join(outDir, "high-contrast.json"),
    JSON.stringify(highContrast, null, 2) + "\n",
  );
}

async function writeThemeJson() {
  const tokens = flatten(
    await collectSource([
      ...(await listJson("src/primitive")),
      ...(await listJson("src/semantic")),
    ]),
  );

  const colorSlugs = [
    "text.default",
    "text.muted",
    "text.brand",
    "text.inverse",
    "text.action",
    "surface.default",
    "surface.subtle",
    "surface.warm",
    "surface.brand",
    "surface.inverse",
    "action.primary.background",
    "action.primary.text",
    "action.secondary.background",
    "action.secondary.text",
    "border.default",
    "border.accent",
    "status.danger.background",
    "status.danger.text",
  ];

  const palette = colorSlugs.map((slug) => ({
    slug: slug.replace(/\./g, "-"),
    name: titleCase(slug.replace(/\./g, "-")),
    color: resolve(tokens[`color.${slug}`], tokens),
  }));

  const fontSizes = ["sm", "md", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "6xl"].map(
    (slug) => ({
      slug,
      name: titleCase(slug),
      size: resolve(tokens[`font.size.${slug}`], tokens),
    }),
  );

  const fontFamilies = [
    {
      slug: "display",
      name: "Display",
      fontFamily: resolve(tokens["font.family.display"], tokens),
    },
    {
      slug: "ui",
      name: "UI",
      fontFamily: resolve(tokens["font.family.ui"], tokens),
    },
  ];

  const spacingSizes = ["0", "1", "2", "3", "4", "5", "6", "8", "10", "12", "16"].map(
    (slug) => ({
      slug,
      name: slug,
      size: resolve(tokens[`space.${slug}`], tokens),
    }),
  );

  const shadows = ["sm", "md", "lg"].map((slug) => ({
    slug,
    name: titleCase(slug),
    shadow: shadowToCss(resolve(tokens[`shadow.${slug}`], tokens)),
  }));

  const theme = {
    $schema: "https://schemas.wp.org/trunk/theme.json",
    version: 3,
    settings: {
      appearanceTools: true,
      color: {
        custom: false,
        defaultPalette: false,
        palette,
      },
      typography: {
        customFontSize: false,
        defaultFontSizes: false,
        fontFamilies,
        fontSizes,
      },
      spacing: {
        defaultSpacingSizes: false,
        spacingSizes,
        units: ["rem", "px"],
      },
      shadow: {
        defaultPresets: false,
        presets: shadows,
      },
      custom: {
        radius: {
          control: resolve(tokens["radius.control"], tokens),
          surface: resolve(tokens["radius.surface"], tokens),
          full: resolve(tokens["radius.full"], tokens),
        },
        size: {
          targetMin: resolve(tokens["size.target.min"], tokens),
          targetPrimary: resolve(tokens["size.target.primary"], tokens),
        },
        focus: {
          width: resolve(tokens["focus.width"], tokens),
          offset: resolve(tokens["focus.offset"], tokens),
        },
      },
    },
  };

  const outDir = path.join(dist, "wordpress");
  await fs.mkdir(outDir, { recursive: true });
  await fs.writeFile(path.join(outDir, "theme.json"), JSON.stringify(theme, null, 2) + "\n");
}

async function appendThemeCss() {
  const cssDir = path.join(dist, "css");
  const light = await fs.readFile(path.join(cssDir, "tokens.css"), "utf8");
  const dark = stripGeneratedHeader(
    await fs.readFile(path.join(cssDir, "tokens.dark.css"), "utf8"),
  );
  const highContrast = stripGeneratedHeader(
    await fs.readFile(path.join(cssDir, "tokens.high-contrast.css"), "utf8"),
  );

  const reducedMotion = `
@media (prefers-reduced-motion: reduce) {
  :root {
    --motion-duration-instant: 0ms;
    --motion-duration-fast: 0ms;
    --motion-duration-normal: 0ms;
    --motion-duration-slow: 0ms;
    --motion-transition-duration-fast: 0ms;
    --motion-transition-duration-normal: 0ms;
    --motion-transition-duration-slow: 0ms;
  }
}
`;

  const autoDark = dark.replace('[data-theme="dark"]', ":root:not([data-theme])");
  const autoContrast = highContrast.replace(
    '[data-theme="high-contrast"]',
    ":root:not([data-theme])",
  );

  const combined = [
    light.trim(),
    "",
    dark.trim(),
    "",
    highContrast.trim(),
    "",
    "@media (prefers-color-scheme: dark) {",
    autoDark
      .split("\n")
      .map((line) => (line ? `  ${line}` : line))
      .join("\n"),
    "}",
    "",
    "@media (prefers-contrast: more) {",
    autoContrast
      .split("\n")
      .map((line) => (line ? `  ${line}` : line))
      .join("\n"),
    "}",
    reducedMotion,
  ].join("\n");

  await fs.writeFile(path.join(cssDir, "tokens.css"), combined);
  await fs.rm(path.join(cssDir, "tokens.dark.css"));
  await fs.rm(path.join(cssDir, "tokens.high-contrast.css"));
}

await fs.rm(dist, { recursive: true, force: true });

await buildCss({
  source: defaultSource,
  destination: "tokens.css",
  selector: ":root",
});
await buildCss({
  source: themeSource("dark"),
  destination: "tokens.dark.css",
  selector: '[data-theme="dark"]',
  filter: themeOverride,
  verbosity: "silent",
});
await buildCss({
  source: themeSource("high-contrast"),
  destination: "tokens.high-contrast.css",
  selector: '[data-theme="high-contrast"]',
  filter: themeOverride,
  verbosity: "silent",
});

await appendThemeCss();
await writeFigma();
await writeThemeJson();

console.log("Built dist/css/tokens.css, dist/figma/*.json, and dist/wordpress/theme.json");
