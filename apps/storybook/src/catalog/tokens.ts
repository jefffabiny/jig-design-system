import primitiveColor from "../../../../packages/tokens/src/primitive/color.json";
import primitiveSize from "../../../../packages/tokens/src/primitive/size.json";
import semanticColor from "../../../../packages/tokens/src/semantic/color.json";
import semanticFocus from "../../../../packages/tokens/src/semantic/focus.json";
import darkColor from "../../../../packages/tokens/src/theme/dark/color.json";
import darkFocus from "../../../../packages/tokens/src/theme/dark/focus.json";
import highContrastColor from "../../../../packages/tokens/src/theme/high-contrast/color.json";
import highContrastFocus from "../../../../packages/tokens/src/theme/high-contrast/focus.json";
import { flatten } from "@jig/tokens/contrast-lib";
import type { ResolvedTheme } from "./theme";

const themeFiles: Record<ResolvedTheme, unknown[]> = {
  light: [primitiveColor, primitiveSize, semanticColor, semanticFocus],
  dark: [primitiveColor, primitiveSize, darkColor, darkFocus],
  "high-contrast": [primitiveColor, primitiveSize, highContrastColor, highContrastFocus],
};

export function tokensForTheme(theme: ResolvedTheme) {
  return Object.assign({}, ...themeFiles[theme].map((file) => flatten(file)));
}

export const primitiveColors = [
  "color.brand.blue",
  "color.brand.blue-mid",
  "color.brand.blue-light",
  "color.brand.orange",
  "color.brand.orange-deep",
  "color.brand.orange-light",
  "color.brand.ink",
  "color.brand.muted",
  "color.brand.wash",
  "color.brand.wash-warm",
  "color.orange.strong",
  "color.red.strong",
  "color.white",
  "color.black",
  "color.night",
] as const;

export const typeStyles = [
  { name: "font.heading.display", sample: "Rochester Makerspace", className: "type-display" },
  { name: "font.heading.1", sample: "Become a member", className: "type-h1" },
  { name: "font.heading.2", sample: "Workshop hours", className: "type-h2" },
  { name: "font.heading.3", sample: "Woodshop", className: "type-h3" },
  { name: "font.lead", sample: "Join, subscribe, donate, and reserve.", className: "type-lead" },
  { name: "font.body", sample: "Body copy uses Source Sans 3 at the default size.", className: "type-body" },
  { name: "font.nav", sample: "Facilities", className: "type-nav" },
  { name: "font.action", sample: "Become a member", className: "type-action" },
  { name: "font.label", sample: "Email address", className: "type-label" },
  { name: "font.small", sample: "Helper text stays at the 14px floor.", className: "type-small" },
] as const;

export const typeTokens = [
  "font.heading.display.family",
  "font.heading.display.size",
  "font.heading.display.weight",
  "font.heading.display.line-height",
  "font.heading.display.letter-spacing",
  "font.heading.display.transform",
  "font.heading.1.family",
  "font.heading.1.size",
  "font.heading.1.weight",
  "font.heading.1.line-height",
  "font.heading.1.letter-spacing",
  "font.heading.1.transform",
  "font.heading.2.family",
  "font.heading.2.size",
  "font.heading.2.weight",
  "font.heading.2.line-height",
  "font.heading.2.letter-spacing",
  "font.heading.2.transform",
  "font.heading.3.family",
  "font.heading.3.size",
  "font.heading.3.weight",
  "font.heading.3.line-height",
  "font.heading.3.letter-spacing",
  "font.heading.3.transform",
  "font.lead.family",
  "font.lead.size",
  "font.lead.weight",
  "font.lead.line-height",
  "font.body.family",
  "font.body.size",
  "font.body.weight",
  "font.body.line-height",
  "font.nav.family",
  "font.nav.size",
  "font.nav.weight",
  "font.nav.line-height",
  "font.action.family",
  "font.action.size",
  "font.action.weight",
  "font.action.line-height",
  "font.label.family",
  "font.label.size",
  "font.label.weight",
  "font.label.line-height",
  "font.label.letter-spacing",
  "font.small.family",
  "font.small.size",
  "font.small.weight",
  "font.small.line-height",
] as const;

export const spaceTokens = [
  "space.0",
  "space.1",
  "space.2",
  "space.3",
  "space.4",
  "space.5",
  "space.6",
  "space.8",
  "space.10",
  "space.12",
  "space.16",
  "space.inset.sm",
  "space.inset.md",
  "space.inset.lg",
  "space.stack.sm",
  "space.stack.md",
  "space.stack.lg",
  "space.inline.sm",
  "space.inline.md",
  "space.inline.lg",
  "space.section",
] as const;

export const radiusTokens = [
  "radius.none",
  "radius.sm",
  "radius.md",
  "radius.lg",
  "radius.xl",
  "radius.pill",
  "radius.control",
  "radius.surface",
  "radius.full",
] as const;

export const shadowTokens = [
  "shadow.none",
  "shadow.sm",
  "shadow.md",
  "shadow.lg",
  "shadow.raised",
  "shadow.overlay",
  "shadow.modal",
] as const;

export const motionTokens = [
  "motion.duration.instant",
  "motion.duration.fast",
  "motion.duration.normal",
  "motion.duration.slow",
  "motion.easing.standard",
  "motion.easing.emphasized",
  "motion.transition.duration.fast",
  "motion.transition.duration.normal",
  "motion.transition.duration.slow",
  "motion.transition.easing.standard",
  "motion.transition.easing.emphasized",
] as const;

export const sizeTokens = [
  "size.min-target",
  "size.primary-target",
  "size.target.min",
  "size.target.primary",
  "size.focus-width",
  "size.focus-width-strong",
  "size.focus-offset",
  "size.focus-offset-strong",
] as const;

export const focusTokens = [
  "focus.color",
  "focus.color-inverse",
  "focus.width",
  "focus.offset",
] as const;
