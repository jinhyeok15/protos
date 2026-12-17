import type { Viewport } from "../../lib/types.ts";

// The platforms a product runs on, with the names shown to people. Register a new
// one here together with a device below. A screen gets it once its spec lists it.
export const platforms = {
  pc: "PC",
  ios: "iOS",
  android: "Android",
};

// A screen overrides single values in its own _viewports.ts.
export default {
  minWidth: 320,
  maxWidth: null,
  devices: {
    iphone: {
      name: "iPhone",
      platform: "ios",
      width: 390,
      height: 844,
      safeArea: { top: 47, bottom: 34 },
    },
    ipad: { name: "iPad", platform: "ios", width: 820, height: 1180 },
    android: { name: "Android", platform: "android", width: 360, height: 800 },
    pc: { name: "PC", platform: "pc", width: 1440, height: 900 },
  },
  defaultDevice: null,
} satisfies Viewport;
