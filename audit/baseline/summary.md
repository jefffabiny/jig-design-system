# Baseline accessibility audit

- **Site:** https://rocmakers.org
- **Automated pass:** 2026-09-26, axe-core 4.13.0, WCAG 2.0/2.1/2.2 A and AA rules, plus a 320px reflow check
- **Manual pass:** 2026-12-23, live pages in the browser; keyboard, VoiceOver, structure, zoom/reflow, target size, reduced motion, and color-cue checks from `AXE-README.md`
- **Scope:** 9 pages

> Automated tools find only part of the real issues. Manual rows in `findings.csv` use `how_found` values such as `manual: keyboard`.

## Totals

| Severity | Issue groups |
|---|---|
| critical | 0 |
| serious | 10 |
| moderate | 1 |
| minor | 0 |
| **Total** | **11** |

## By page

| Page | Issue groups | Needs review | Overflow at 320px |
|---|---|---|---|
| home | 1 | 1 | none |
| facilities | 1 | 1 | none |
| reservations | 1 | 1 | none |
| faq | 1 | 1 | none |
| become-a-member | 1 | 1 | none |
| mission-vision | 1 | 1 | none |
| leadership | 1 | 1 | none |
| contacting-us | 1 | 1 | none |
| support-us | 1 | 1 | none |

## Site-wide patterns

Issues sorted by how many pages they appear on. These point to shared templates (header, footer, theme styles) and are the best candidates for design system fixes.

| Rule | WCAG | Severity | Pages |
|---|---|---|---|
| Elements must meet minimum color contrast ratio thresholds | 1.4.3 | serious | 9 of 9 |
| Skip link does not move focus to main content | 2.4.1 | serious | sitewide |
| PayPal iframes titled only “PayPal” | 4.1.2 | moderate | become-a-member |

## Manual pass

Checked every in-scope page for the keyboard, structure, zoom, and other items in `AXE-README.md`. Lighthouse scores above were already recorded and were not re-run.

### Findings

- **B010 (sitewide, 2.4.1):** The skip link is present and CSS is written to reveal it on focus. Activating it sets `#main-content` and scrolls, but focus remains on `BODY`. `#main-content` has no `tabindex`.
- **B011 (Become a Member, 4.1.2):** Each membership PayPal iframe is titled `PayPal`. Nearby wrappers have labels such as “Subscribe with PayPal: Individual”, but those wrappers have no role, so the frame title is the reliable name.

### Passed or not filed

- Unique titles, one `h1`, landmarks, and heading order held on all 9 pages.
- Home gallery images have useful alt text; the hero image and Leadership portraits use empty alt beside visible names.
- FAQ uses native `details`/`summary`; opening an item works. Closed answers are not visible.
- Reservations password field is labeled and required. A wrong password shows a `role=alert` message tied with `aria-describedby`. `aria-invalid` is not set.
- Newsletter fields are labeled and required. Empty submit uses the browser’s native required message. Signup confirmation happens on Mailchimp in a new tab; a real signup was not completed, so 4.1.3 was not fully verified.
- “this form” on Become a Member is weak out of context, but the surrounding sentence names the shelf waitlist, so 2.4.4 is met.
- 320px and 640px (200% zoom stand-in) reflow: no horizontal overflow on the 9 pages. 200% CSS zoom also showed no overflow or clipped body text.
- Footer links are about 18–19px tall and spaced far enough apart for the 2.5.8 spacing exception.
- Current nav items use an underline or a filled button, not color alone.
- Reduced motion stops the home hero animation.
- Mobile menu on Home opens, closes with Escape, and returns focus to the toggle.
- Focus is correct on all 9 pages: rings are visible, not hidden behind the sticky header, and Tab order follows the visual order (keyboard check in a focused browser, 2026-12-23).
- VoiceOver on the 9 pages is correct: titles, headings, landmarks, names, and reading order held (VoiceOver, 2026-12-23). Named regions such as “Come to an open house” are announced as expected. Existing findings B010 and B011 still stand.
- axe DevTools review of the incomplete color-contrast items found no new failures. The only contrast issues were white text on orange buttons, already logged as B001–B009 (2026-12-23).

### Not fully verified

- PayPal iframe internals and Reservations booking widgets behind the password.
- Newsletter success or failure announcements (4.1.3): confirmation happens on Mailchimp in a new tab, and a real signup was not completed.

## Lighthouse scores (fill in by hand)

Run Chrome DevTools > Lighthouse on each page and record Performance, Accessibility, Best Practices, and SEO.

| Page | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| home | 93 | 96 | 100 | 92 |
| facilities | 80 | 96 | 100 | 92 |
| reservations | 97 | 88 | 100 | 92 |
| faq | 99 | 96 | 100 | 92 |
| become-a-member | 99 | 97 | 100 | 92 |
| mission-vision | 100 | 96 | 100 | 92 |
| leadership | 99 | 96 | 100 | 92 |
| contacting-us | 100 | 96 | 100 | 92 |
| support-us | 99 | 96 | 100 | 92 |
