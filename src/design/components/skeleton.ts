import { tv } from "tailwind-variants/lite";

export const skeletonVariants = tv({
  base: "rounded-input bg-line",
  variants: {
    variant: { text: "h-4 w-full", rectangular: "h-20 w-full" },
  },
  defaultVariants: { variant: "text" },
});
