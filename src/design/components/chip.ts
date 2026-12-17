import { tv } from "tailwind-variants/lite";

export const chipVariants = tv({
  base: "min-h-9 cursor-pointer rounded-chip border-0 px-4 font-sans text-supporting font-semibold",
  variants: {
    selected: { true: "bg-brand text-white", false: "bg-tint text-brand" },
  },
  defaultVariants: { selected: false },
});
