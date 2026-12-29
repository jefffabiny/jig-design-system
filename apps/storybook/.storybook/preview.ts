import { definePreview } from "@storybook/web-components-vite";
import addonDocs from "@storybook/addon-docs";
import addonA11y from "@storybook/addon-a11y";
import { addons } from "storybook/preview-api";
import { GLOBALS_UPDATED } from "storybook/internal/core-events";
import "@jig/tokens/fonts.css";
import "@jig/tokens/css";
import "../src/catalog/catalog.css";
import "../src/catalog/element";
import { applyTheme, type ThemeChoice } from "../src/catalog/theme";

function refreshPages() {
  document.querySelectorAll("jig-foundations-page").forEach((node) => {
    if ("paint" in node && typeof node.paint === "function") {
      node.paint();
    }
  });
}

function syncTheme(theme: ThemeChoice | undefined) {
  applyTheme(theme ?? "light");
  refreshPages();
}

function themeFromUrl(): ThemeChoice {
  const globals = new URLSearchParams(window.location.search).get("globals") ?? "";
  const match = globals.match(/(?:^|;)theme:([^;]+)/);
  const value = match?.[1];
  if (value === "dark" || value === "high-contrast" || value === "system" || value === "light") {
    return value;
  }
  return "light";
}

syncTheme(themeFromUrl());
addons.getChannel().on(GLOBALS_UPDATED, ({ globals }: { globals: { theme?: ThemeChoice } }) => {
  syncTheme(globals.theme);
});

export default definePreview({
  addons: [addonDocs(), addonA11y()],
  parameters: {
    layout: "fullscreen",
    controls: { disable: true },
    viewport: {
      options: {
        auditDesktop: {
          name: "Audit desktop",
          styles: { width: "1280px", height: "800px" },
          type: "desktop",
        },
        auditReflow: {
          name: "Audit reflow",
          styles: { width: "320px", height: "568px" },
          type: "mobile",
        },
      },
    },
    a11y: {
      test: "todo",
    },
  },
  globalTypes: {
    theme: {
      description: "Jig color theme",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
          { value: "high-contrast", title: "High contrast" },
          { value: "system", title: "System" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "light",
  },
  decorators: [
    (story, context) => {
      syncTheme((context.globals.theme as ThemeChoice) ?? "light");
      return story();
    },
  ],
});
