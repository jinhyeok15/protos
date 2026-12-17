import type { Viewport } from "../../lib/types.ts";

// How screens use the space of a device. A screen overrides single values in its
// own _viewports.ts.
export default {
  minWidth: 320,
  maxWidth: null,
  defaultDevice: null,
} satisfies Viewport;
