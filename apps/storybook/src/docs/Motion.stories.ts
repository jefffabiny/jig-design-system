import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { foundationStory } from "../catalog/story";

const meta: Meta = {
  title: "Foundations/Motion",
  render: foundationStory("motion"),
};

export default meta;
export const Motion: StoryObj = {};
