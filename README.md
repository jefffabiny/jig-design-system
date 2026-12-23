# Jig

Private design system workspace. Tokens are the only package so far.

## Build

From the repo root:

```sh
pnpm build
```

That runs Style Dictionary in `@jig/tokens` and writes `packages/tokens/dist/css/tokens.css`. `dist` is gitignored, so run the build after a fresh clone.

## Layout

- `packages/tokens/src/primitive/` — brand color primitives in DTCG JSON, taken from the Rochester Makerspace palette.
- `packages/tokens/src/semantic/` — contrast-checked color pairs such as `color.action.primary.background` + `color.action.primary.text`.
- `packages/tokens` publishes CSS as `@jig/tokens/css` once the build has run. The build also checks those pairs at 4.5:1 for text and 3:1 for UI.
- `apps/` — reserved for a future consumer. Nothing lives here yet.

A future app depends on `"@jig/tokens": "workspace:*"` and imports `@jig/tokens/css`.

Type, spacing, and component packages are the next work. They are not part of this layout yet.
