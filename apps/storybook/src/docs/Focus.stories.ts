import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { foundationStory } from "../catalog/story";

const meta: Meta = {
  title: "Foundations/Focus",
  render: foundationStory("focus"),
};

export default meta;
export const Focus: StoryObj = {};
