import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { foundationStory } from "../catalog/story";

const meta: Meta = {
  title: "Jig/Intro",
  render: foundationStory("intro"),
};

export default meta;
export const Intro: StoryObj = {};
