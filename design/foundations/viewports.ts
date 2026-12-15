import type { Viewport } from "../../src/lib/types.ts";

// A screen overrides single values in its own viewports.ts.
export default {
  layout: "responsive",
  breakpoints: [],
  minWidth: 320,
  maxWidth: null,
  devices: {
    phone: {
      name: "Phone",
      width: 390,
      height: 844,
      safeArea: { top: 47, bottom: 34 },
    },
    tablet: { name: "Tablet", width: 820, height: 1180 },
    desktop: { name: "Desktop", width: 1440, height: 900 },
  },
  defaultDevice: null,
} satisfies Viewport;
