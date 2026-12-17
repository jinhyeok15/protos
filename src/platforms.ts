import type { PlatformInfo } from "./lib/types.ts";

// The platforms a product runs on, each with the devices its screens are shown
// on. Where a device must be chosen, the first one that fits opens. A screen gets
// a new platform once its spec lists it.
export default {
  ios: {
    name: "iOS",
    devices: {
      iphone: {
        name: "iPhone",
        width: 390,
        height: 844,
        safeArea: { top: 47, bottom: 34 },
      },
      ipad: { name: "iPad", width: 820, height: 1180 },
    },
  },
  android: {
    name: "Android",
    devices: { android: { name: "Android", width: 360, height: 800 } },
  },
  pc: {
    name: "PC",
    devices: { pc: { name: "PC", width: 1440, height: 900 } },
  },
} satisfies Record<string, PlatformInfo>;
