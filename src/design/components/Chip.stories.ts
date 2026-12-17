import type { Meta, StoryObj } from "@storybook/html-vite";
import { chipVariants } from "./chip.ts";

interface Args {
  label: string;
  selected: boolean;
}

const story = (
  description: string,
  args?: Partial<Args>,
): StoryObj<Args> => ({
  args,
  parameters: { docs: { description: { story: description } } },
});

export default {
  title: "Components/Chip",
  parameters: {
    docs: {
      description: {
        component:
          "A short choice that narrows a list. Show several together and mark the active one.",
      },
    },
  },
  argTypes: {
    label: { control: "text", description: "The visible text." },
    selected: { control: "boolean", description: "Marks the active choice." },
  },
  args: { label: "Parks", selected: false },
  render({ label, selected }) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = chipVariants({ selected });
    chip.setAttribute("aria-pressed", String(selected));
    chip.textContent = label;
    return chip;
  },
} satisfies Meta<Args>;
export const Default = story(
  "Use for choices that are available.",
);
export const Selected = story(
  "Use for the choice that is active.",
  { selected: true },
);
