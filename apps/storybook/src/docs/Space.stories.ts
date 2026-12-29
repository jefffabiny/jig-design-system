import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { foundationStory } from "../catalog/story";

const meta: Meta = {
  title: "Foundations/Space",
  render: foundationStory("space"),
};

export default meta;
export const Space: StoryObj = {};
