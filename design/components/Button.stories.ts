import type { Meta, StoryObj } from "@storybook/html-vite";
import type { VariantProps } from "tailwind-variants/lite";
import { buttonVariants } from "./button.ts";

interface Args extends VariantProps<typeof buttonVariants> {
  label: string;
  disabled: boolean;
}

const story = (
  description: string,
  args?: Partial<Args>,
): StoryObj<Args> => ({
  args,
  parameters: { docs: { description: { story: description } } },
});

export default {
  title: "Components/Button",
  parameters: {
    docs: {
      description: {
        component:
          "A button that starts something the visitor chose to do. Label it with a verb, such as Search.",
      },
    },
  },
  argTypes: {
    label: { control: "text", description: "The visible text." },
    variant: {
      control: "select",
      options: Object.keys(buttonVariants.variants.variant),
      description: "The level of emphasis.",
    },
    disabled: { control: "boolean", description: "Prevents the action." },
  },
  args: { label: "Search", variant: "primary", disabled: false },
  render({ label, variant, disabled }) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = buttonVariants({ variant });
    button.disabled = disabled;
    button.textContent = label;
    return button;
  },
} satisfies Meta<Args>;
export const Primary = story(
  "Use for the main action of a screen. Show only one at a time.",
);
export const Secondary = story(
  "Use for an optional action, such as clearing or starting over.",
  { label: "Clear search", variant: "secondary" },
);
export const Disabled = story(
  "Use while required input is missing. Enable it as soon as the action is possible.",
  { disabled: true },
);
