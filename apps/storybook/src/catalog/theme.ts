export type ThemeChoice = "light" | "dark" | "high-contrast" | "system";
export type ResolvedTheme = "light" | "dark" | "high-contrast";

export function applyTheme(choice: ThemeChoice) {
  const root = document.documentElement;
  if (choice === "system") {
    root.removeAttribute("data-theme");
  } else {
    root.setAttribute("data-theme", choice);
  }
}

export function resolvedTheme(): ResolvedTheme {
  const forced = document.documentElement.getAttribute("data-theme");
  if (forced === "dark" || forced === "high-contrast" || forced === "light") {
    return forced;
  }
  if (window.matchMedia("(prefers-contrast: more)").matches) {
    return "high-contrast";
  }
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }
  return "light";
}

export function cssVarName(token: string) {
  return `--${token.replace(/\./g, "-")}`;
}

export function readCssVar(token: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(cssVarName(token)).trim();
}
