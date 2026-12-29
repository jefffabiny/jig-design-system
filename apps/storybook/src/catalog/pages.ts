import { checkPairs } from "@jig/tokens/contrast-lib";
import { cssVarName, readCssVar, resolvedTheme } from "./theme";
import {
  focusTokens,
  motionTokens,
  primitiveColors,
  radiusTokens,
  shadowTokens,
  sizeTokens,
  spaceTokens,
  tokensForTheme,
  typeStyles,
  typeTokens,
} from "./tokens";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function meta(token: string) {
  const variable = cssVarName(token);
  const value = readCssVar(token) || "—";
  return `<dl class="token-meta">
    <div><dt>Token</dt><dd><code>${escapeHtml(token)}</code></dd></div>
    <div><dt>CSS</dt><dd><code>${escapeHtml(variable)}</code></dd></div>
    <div><dt>Value</dt><dd><code data-token-value="${escapeHtml(token)}">${escapeHtml(value)}</code></dd></div>
  </dl>`;
}

function note(html: string) {
  return `<p class="page-note">${html}</p>`;
}

function renderIntro() {
  return `
    <article class="catalog-page">
      <h1>Jig</h1>
      <p class="lead">Foundations catalog for the Rochester Makerspace design system. Tokens are the source of truth; components come later.</p>
      ${note('Read the full principles in <a href="/principles.md">docs/principles.md</a>.')}
      <section>
        <h2>1. Build it once</h2>
        <p>One component per job, reused everywhere, so a fix made once reaches every page. Components are styled only through tokens.</p>
      </section>
      <section>
        <h2>2. Accessibility is a first class citizen</h2>
        <p>WCAG 2.2 AA is a requirement of the tokens, components, and checks. Accessible defaults include contrast-checked pairs, visible focus, minimum targets, and reduced motion. Brand choices that fail get accessible variants, recorded in <a href="/adr/0001-accessible-action-oranges.md">ADR 0001</a>.</p>
      </section>
      <section>
        <h2>3. The most important actions are the easiest to use</h2>
        <p>Join, subscribe, donate, and reserve get the highest contrast, 44px targets, and clear focus states.</p>
      </section>
      <section>
        <h2>Themes</h2>
        <p>Use the toolbar to force Light, Dark, or High contrast, or choose System so <code>prefers-color-scheme</code> and <code>prefers-contrast</code> apply. Dark and high-contrast maps are recorded in <a href="/adr/0002-dark-and-high-contrast-colors.md">ADR 0002</a>.</p>
      </section>
    </article>
  `;
}

function renderColor() {
  const theme = resolvedTheme();
  const results = checkPairs(tokensForTheme(theme));
  const rows = results
    .map((pair) => {
      const status = pair.ok ? "Pass" : "Fail";
      const sample =
        pair.kind === "text"
          ? `<div class="pair-sample" style="background: var(${cssVarName(pair.bg)}); color: var(${cssVarName(pair.fg)})">Sample</div>`
          : `<div class="pair-sample pair-sample-ui" style="background: var(${cssVarName(pair.bg)}); border-color: var(${cssVarName(pair.fg)})" role="img" aria-label="${escapeHtml(pair.fg)} on ${escapeHtml(pair.bg)}"></div>`;
      return `<tr>
        <td>
          ${sample}
        </td>
        <td><code>${escapeHtml(pair.fg)}</code><br><code>${escapeHtml(cssVarName(pair.fg))}</code></td>
        <td><code>${escapeHtml(pair.bg)}</code><br><code>${escapeHtml(cssVarName(pair.bg))}</code></td>
        <td>${pair.ratio.toFixed(2)}:1</td>
        <td>${pair.min}:1 ${escapeHtml(pair.kind)}</td>
        <td>${status}</td>
      </tr>`;
    })
    .join("");

  const primitives = primitiveColors
    .map(
      (token) => `<figure class="swatch">
        <div class="swatch-chip" style="background: var(${cssVarName(token)})"></div>
        <figcaption>${meta(token)}</figcaption>
      </figure>`,
    )
    .join("");

  return `
    <article class="catalog-page">
      <h1>Color</h1>
      ${note(`Semantic pairs for the <strong>${escapeHtml(theme)}</strong> theme. Ratios use the same pair list and thresholds as <code>packages/tokens/scripts/check-contrast.mjs</code>. See <a href="/principles.md">principle 2</a> and <a href="/adr/0001-accessible-action-oranges.md">ADR 0001</a>.`)}
      <section>
        <h2>Semantic pairs</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Pair</th>
                <th>Foreground</th>
                <th>Background</th>
                <th>Ratio</th>
                <th>Minimum</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </section>
      <section>
        <h2>Primitive palette</h2>
        <p>Raw brand values. Use semantic pairs for text and controls.</p>
        <div class="swatch-grid">${primitives}</div>
      </section>
    </article>
  `;
}

function renderType() {
  const specimens = typeStyles
    .map(
      (style) => `<section class="specimen">
        <p class="${style.className}">${escapeHtml(style.sample)}</p>
        <p class="specimen-name"><code>${escapeHtml(style.name)}</code></p>
      </section>`,
    )
    .join("");

  const tokens = typeTokens.map((token) => `<div class="token-row">${meta(token)}</div>`).join("");

  return `
    <article class="catalog-page">
      <h1>Type</h1>
      ${note('Barlow Condensed for headings and Source Sans 3 for UI. Load <code>@jig/tokens/fonts.css</code> with the tokens. See <a href="/principles.md">docs/principles.md</a>.')}
      <section>
        <h2>Text styles</h2>
        ${specimens}
      </section>
      <section>
        <h2>Type tokens</h2>
        ${tokens}
      </section>
    </article>
  `;
}

function renderSpace() {
  const rows = spaceTokens
    .map(
      (token) => `<div class="space-row">
        <div class="space-bar" style="width: var(${cssVarName(token)})"></div>
        ${meta(token)}
      </div>`,
    )
    .join("");

  return `
    <article class="catalog-page">
      <h1>Space</h1>
      ${note('Spacing tokens cover the primitive scale and semantic inset, stack, inline, and section roles.')}
      <section>${rows}</section>
    </article>
  `;
}

function renderRadius() {
  const items = radiusTokens
    .map(
      (token) => `<figure class="radius-sample">
        <div class="radius-box" style="border-radius: var(${cssVarName(token)})"></div>
        <figcaption>${meta(token)}</figcaption>
      </figure>`,
    )
    .join("");

  return `
    <article class="catalog-page">
      <h1>Radius</h1>
      ${note("Control, surface, and full radii alias the primitive scale.")}
      <div class="radius-grid">${items}</div>
    </article>
  `;
}

function renderShadow() {
  const items = shadowTokens
    .map(
      (token) => `<figure class="shadow-sample">
        <div class="shadow-box" style="box-shadow: var(${cssVarName(token)})"></div>
        <figcaption>${meta(token)}</figcaption>
      </figure>`,
    )
    .join("");

  return `
    <article class="catalog-page">
      <h1>Shadow</h1>
      ${note("Raised, overlay, and modal shadows alias the primitive elevation scale.")}
      <div class="shadow-grid">${items}</div>
    </article>
  `;
}

function renderMotion() {
  const tokens = motionTokens.map((token) => `<div class="token-row">${meta(token)}</div>`).join("");

  return `
    <article class="catalog-page">
      <h1>Motion</h1>
      ${note("When <code>prefers-reduced-motion</code> is on, Jig sets motion durations to <code>0ms</code>. This page follows the OS setting.")}
      <section>
        <h2>Duration sample</h2>
        <div class="motion-track" aria-hidden="true">
          <div class="motion-bar"></div>
        </div>
      </section>
      <section>
        <h2>Motion tokens</h2>
        ${tokens}
      </section>
    </article>
  `;
}

function renderSize() {
  const items = sizeTokens
    .map((token) => {
      const isTarget = token.includes("target");
      const sample = isTarget
        ? `<div class="size-target" style="width: var(${cssVarName(token)}); height: var(${cssVarName(token)})"></div>`
        : `<div class="size-line" style="height: var(${cssVarName(token)})"></div>`;
      return `<figure class="size-sample">${sample}<figcaption>${meta(token)}</figcaption></figure>`;
    })
    .join("");

  return `
    <article class="catalog-page">
      <h1>Size</h1>
      ${note('Minimum targets are 24px. Primary actions are 44px. See <a href="/principles.md">principle 3</a>.')}
      <div class="size-grid">${items}</div>
    </article>
  `;
}

function renderFocus() {
  const tokens = focusTokens.map((token) => `<div class="token-row">${meta(token)}</div>`).join("");

  return `
    <article class="catalog-page">
      <h1>Focus</h1>
      ${note('Tab to the sample control to see the ring. High contrast uses a 3px ring. See <a href="/adr/0002-dark-and-high-contrast-colors.md">ADR 0002</a>.')}
      <section>
        <h2>Sample control</h2>
        <p>
          <button type="button" class="focus-sample">Focus sample</button>
        </p>
        <p class="inverse-panel">
          <button type="button" class="focus-sample focus-sample-inverse">Focus sample on brand</button>
        </p>
      </section>
      <section>
        <h2>Focus tokens</h2>
        ${tokens}
      </section>
    </article>
  `;
}

const pages: Record<string, () => string> = {
  intro: renderIntro,
  color: renderColor,
  type: renderType,
  space: renderSpace,
  radius: renderRadius,
  shadow: renderShadow,
  motion: renderMotion,
  size: renderSize,
  focus: renderFocus,
};

export function renderPage(page: string) {
  const render = pages[page] ?? renderIntro;
  return render();
}
