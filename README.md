# Jig

Private design system workspace. Tokens are the only package so far. Storybook is the current consumer.

## Build

From the repo root:

```sh
pnpm build
```

That builds `@jig/tokens` and writes CSS, Figma DTCG JSON, and WordPress `theme.json` under `packages/tokens/dist/`. `dist` is gitignored, so run the build after a fresh clone.

## Storybook

From the repo root:

```sh
pnpm storybook
```

That builds tokens first, then starts the foundations catalog in `apps/storybook`. Use the toolbar to switch Light, Dark, High contrast, and System. Static output:

```sh
pnpm storybook:build
```

## Layout

- `packages/tokens/src/primitive/` — raw color, type, space, radius, shadow, motion, and size values in DTCG JSON.
- `packages/tokens/src/semantic/` — role tokens such as contrast-checked color pairs, `font.body`, spacing insets, focus rings, and target sizes.
- `packages/tokens/src/component/` — component tokens such as `button.primary.background` and `field.min-height`.
- `packages/tokens/src/theme/` — dark and high-contrast overrides for color and focus.
- `packages/tokens` publishes `@jig/tokens/css`, `@jig/tokens/figma`, `@jig/tokens/figma/dark`, `@jig/tokens/figma/high-contrast`, and `@jig/tokens/theme.json` once the build has run. The build checks text pairs at 4.5:1 and UI pairs at 3:1 in every theme.
- `packages/tokens/fonts.css` loads Barlow Condensed 600/700 and Source Sans 3 400/600/700. Import `@jig/tokens/fonts.css` with the tokens.
- `apps/storybook` — foundations catalog. It depends on `"@jig/tokens": "workspace:*"` and imports `@jig/tokens/css` and `@jig/tokens/fonts.css`.

A future app depends on `"@jig/tokens": "workspace:*"` and imports `@jig/tokens/css` and `@jig/tokens/fonts.css`. Set `data-theme="dark"` or `data-theme="high-contrast"` to force a theme. Otherwise `prefers-color-scheme` and `prefers-contrast` apply. `prefers-reduced-motion` sets motion durations to `0ms`.

Component packages are the next work. They are not part of this layout yet.
