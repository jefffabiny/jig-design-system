# ADR 0001: Darken brand oranges for text and actions

- **Status:** Accepted
- **Date:** 2026-12-23

## Context

The baseline audit of rocmakers.org found WCAG 1.4.3 contrast failures on every in-scope page. The main pairing is white text on brand orange:

| Pair | Ratio | AA normal text |
|---|---|---|
| `#ffffff` on `#f26522` (`--rm-orange`) | 3.15:1 | fail |
| `#f26522` on `#ffffff` | 3.15:1 | fail |
| `#ffffff` on `#e42f22` (`--rm-orange-deep`) | 4.44:1 | fail |
| `#e42f22` on `#fff4ed` | 4.11:1 | fail |

Principle 2 says accessibility is a first class citizen: brand choices that fail get accessible variants, and the change is recorded here. Principle 3 asks primary actions to aim for 7:1 where the brand allows.

`#f26522` on white is 3.15:1, which meets the 3:1 minimum for UI borders and icons. It stays as the brand accent for those uses.

## Decision

Keep the original brand oranges as primitive accents. Publish darker action colors for text and filled controls:

| Token | Value | White text | Use |
|---|---|---|---|
| `color.orange.strong` | `#943e15` | 7.10:1 | Primary buttons, action text |
| `color.red.strong` | `#ab231a` | 7.03:1 | Danger fill and text |

Semantic pairs such as `color.action.primary.background` + `color.action.primary.text` are the only approved combinations for those jobs.

## Consequences

Primary buttons and orange text will look darker than the current site. The original `#f26522` and `#e42f22` remain available for non-text brand accents.
