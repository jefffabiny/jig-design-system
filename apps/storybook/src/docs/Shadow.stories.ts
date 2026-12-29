import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { foundationStory } from "../catalog/story";

const meta: Meta = {
  title: "Foundations/Shadow",
  render: foundationStory("shadow"),
};

export default meta;
export const Shadow: StoryObj = {};
