import type { Meta, StoryObj } from "@storybook/html-vite";
import type { VariantProps } from "tailwind-variants/lite";
import { skeletonVariants } from "./skeleton.ts";

interface Args {
  variant: VariantProps<typeof skeletonVariants>["variant"];
}

const story = (
  description: string,
  args?: Partial<Args>,
): StoryObj<Args> => ({
  args,
  parameters: { docs: { description: { story: description } } },
});

export default {
  title: "Components/Skeleton",
  parameters: {
    docs: {
      description: {
        component:
          "Holds the place of content while it loads. Match the shape of what will appear.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: Object.keys(skeletonVariants.variants.variant),
      description: "The shape of the content.",
    },
  },
  args: { variant: "text" },
  render({ variant }) {
    const skeleton = document.createElement("div");
    skeleton.className = skeletonVariants({ variant });
    skeleton.setAttribute("aria-hidden", "true");
    return skeleton;
  },
} satisfies Meta<Args>;
export const Text = story(
  "Use for a line of text.",
);
export const Rectangular = story(
  "Use for an image or a list item.",
  { variant: "rectangular" },
);
