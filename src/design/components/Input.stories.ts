import type { Meta, StoryObj } from "@storybook/html-vite";
import { inputVariants } from "./input.ts";

interface Args {
  label: string;
  placeholder: string;
  value: string;
  focused: boolean;
}

const story = (
  description: string,
  args?: Partial<Args>,
): StoryObj<Args> => ({
  args,
  parameters: { docs: { description: { story: description } } },
});

export default {
  title: "Components/Input",
  parameters: {
    docs: {
      description: {
        component:
          "A single line of text from the visitor. Give every field a label that assistive technology can read.",
      },
    },
  },
  argTypes: {
    label: { control: "text", description: "The accessible name." },
    placeholder: { control: "text", description: "An example of valid input." },
    value: { control: "text", description: "The entered text." },
    focused: { control: "boolean", description: "Shows the focused style." },
  },
  args: {
    label: "Place",
    placeholder: "Park, trail or garden",
    value: "",
    focused: false,
  },
  render({ label, placeholder, value, focused }) {
    const input = document.createElement("input");
    input.className = inputVariants({ focused });
    input.setAttribute("aria-label", label);
    input.placeholder = placeholder;
    input.setAttribute("value", value);
    return input;
  },
} satisfies Meta<Args>;
export const Empty = story(
  "The initial state. The placeholder suggests what to enter.",
);
export const Focused = story(
  "The brand-colored border shows where typing will appear.",
  { focused: true },
);
export const Filled = story("The entered text replaces the placeholder.", {
  value: "park",
});
