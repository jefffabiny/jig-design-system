import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { foundationStory } from "../catalog/story";

const meta: Meta = {
  title: "Foundations/Type",
  render: foundationStory("type"),
};

export default meta;
export const Type: StoryObj = {};
