import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { foundationStory } from "../catalog/story";

const meta: Meta = {
  title: "Foundations/Size",
  render: foundationStory("size"),
};

export default meta;
export const Size: StoryObj = {};
