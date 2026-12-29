import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { foundationStory } from "../catalog/story";

const meta: Meta = {
  title: "Foundations/Color",
  render: foundationStory("color"),
};

export default meta;
export const Color: StoryObj = {};
