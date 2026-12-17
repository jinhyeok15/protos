import { tv } from "tailwind-variants/lite";

export const buttonVariants = tv({
  base: "flex min-h-12 cursor-pointer items-center justify-center rounded-button border-0 px-gap py-3 text-center font-sans text-base font-semibold enabled:hover:brightness-92 disabled:cursor-not-allowed disabled:opacity-40",
  variants: {
    variant: {
      primary: "bg-brand text-white",
      secondary: "bg-tint text-brand",
    },
  },
  defaultVariants: { variant: "primary" },
});
