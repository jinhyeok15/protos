import { tv } from "tailwind-variants/lite";

export const alertVariants = tv({
  base: "flex items-center gap-3 rounded-input p-3 text-supporting",
  variants: {
    severity: {
      info: "bg-tint text-brand",
      success: "bg-success-tint text-success",
      warning: "bg-warning-tint text-warning",
      error: "bg-error-tint text-error",
    },
  },
  defaultVariants: { severity: "info" },
});
