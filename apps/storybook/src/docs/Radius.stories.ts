import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { foundationStory } from "../catalog/story";

const meta: Meta = {
  title: "Foundations/Radius",
  render: foundationStory("radius"),
};

export default meta;
export const Radius: StoryObj = {};
