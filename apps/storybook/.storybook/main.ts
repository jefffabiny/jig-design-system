import { defineMain } from "@storybook/web-components-vite/node";

export default defineMain({
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-a11y", "@storybook/addon-docs"],
  framework: "@storybook/web-components-vite",
  staticDirs: ["../../../docs"],
  core: {
    disableWhatsNewNotifications: true,
  },
  features: {
    sidebarOnboardingChecklist: false,
    menuOnboardingChecklist: false,
  },
  storySorts: [
    {
      order: [
        "Jig",
        ["Intro"],
        "Foundations",
        ["Color", "Type", "Space", "Radius", "Shadow", "Motion", "Size", "Focus"],
      ],
    },
  ],
});
