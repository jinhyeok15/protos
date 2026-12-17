import type { Meta, StoryObj } from "@storybook/html-vite";
import { icons, svg, type IconName } from "./icons.ts";

interface Args {
  name: IconName;
}

const story = (
  description: string,
  args?: Partial<Args>,
): StoryObj<Args> => ({
  args,
  parameters: { docs: { description: { story: description } } },
});

export default {
  title: "Components/Icon",
  parameters: {
    docs: {
      description: {
        component:
          "A small picture that supports a label. It takes the color of the text around it and never replaces the label.",
      },
    },
  },
  argTypes: {
    name: {
      control: "select",
      options: Object.keys(icons),
      description: "The picture.",
    },
  },
  args: { name: "search" },
  render({ name }) {
    const root = document.createElement("div");
    root.innerHTML = svg(name);
    return root;
  },
} satisfies Meta<Args>;
export const Search = story(
  "Looking for something.",
  { name: "search" },
);
export const Pin = story(
  "A place or an address.",
  { name: "pin" },
);
export const Clock = story(
  "Time or an earlier search.",
  { name: "clock" },
);
export const Back = story(
  "Returning to the previous screen.",
  { name: "back" },
);
export const Heart = story(
  "Saving a place.",
  { name: "heart" },
);
export const Star = story(
  "A rating.",
  { name: "star" },
);
export const Info = story(
  "A message.",
  { name: "info" },
);
