import { tv } from "tailwind-variants/lite";

export const inputVariants = tv({
  base: "min-w-0 rounded-input border-2 p-3 font-sans text-base focus:border-brand focus:outline-none",
  variants: {
    // Shows the focused look without a click, for Storybook.
    focused: { true: "border-brand", false: "border-line" },
  },
  defaultVariants: { focused: false },
});
