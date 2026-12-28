# ADR 0002: Dark and high-contrast color sets

- **Status:** Accepted
- **Date:** 2026-12-28

## Context

Phase 2 asks for dark mode and high-contrast token sets. The light semantic pairs cannot be reused on `#0f1428`:

| Pair | Ratio | AA |
|---|---|---|
| `#4a5680` muted on `#0f1428` | 2.55:1 | fail |
| `#943e15` orange.strong on `#0f1428` | 2.57:1 | fail for text and UI |
| `#26326a` brand blue on `#0f1428` | 1.52:1 | fail |

White on `#f26522` still fails text contrast, so a dark primary button cannot keep the light-mode fill and label.

## Decision

Keep the primitive palette. Publish separate semantic maps:

- **Dark:** night surfaces, white body text, `#688dc1` muted/links/borders, primary actions as `#f7915e` fill with `#0f1428` labels (7.96:1).
- **High contrast:** black and white only, 3px focus rings, secondary buttons use a black border on white.

`prefers-color-scheme` and `prefers-contrast` switch the sets. `[data-theme]` can force a set.

## Consequences

Dark primary buttons look lighter than the light-mode `#943e15` fill. High-contrast mode drops brand orange from actions so every pair is black on white or white on black.
