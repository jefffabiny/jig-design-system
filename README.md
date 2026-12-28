# Jig

Private design system workspace. Tokens are the only package so far.

## Build

From the repo root:

```sh
pnpm build
```

That runs Style Dictionary in `@jig/tokens` and writes `packages/tokens/dist/css/tokens.css`. `dist` is gitignored, so run the build after a fresh clone.

## Layout

- `packages/tokens/src/primitive/` — brand color and type primitives in DTCG JSON, taken from the Rochester Makerspace palette.
- `packages/tokens/src/semantic/` — contrast-checked color pairs such as `color.action.primary.background` + `color.action.primary.text`, and type roles such as `font.body` and `font.heading.1`.
- `packages/tokens` publishes CSS as `@jig/tokens/css` once the build has run. The build also checks those pairs at 4.5:1 for text and 3:1 for UI.
- `packages/tokens/fonts.css` loads Barlow Condensed 600/700 and Source Sans 3 400/600/700. Import `@jig/tokens/fonts.css` with the tokens.
- `apps/` — reserved for a future consumer. Nothing lives here yet.

A future app depends on `"@jig/tokens": "workspace:*"` and imports `@jig/tokens/css` and `@jig/tokens/fonts.css`.

Spacing and component packages are the next work. They are not part of this layout yet.
