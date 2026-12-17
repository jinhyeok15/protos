import { tv } from "tailwind-variants/lite";

export const dialogVariants = tv({
  slots: {
    overlay: "absolute inset-0 grid place-items-center bg-overlay p-pad",
    content: "grid w-80 max-w-full gap-gap rounded-curve bg-white p-pad",
    title: "text-heading",
    description: "text-supporting text-muted",
    actions: "grid gap-2",
  },
});
