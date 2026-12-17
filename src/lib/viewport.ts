import type {
  Device,
  Devices,
  Platform,
  PlatformInfo,
  Size,
  Viewport,
} from "./types.ts";

/** Lists the devices of every platform. */
export function devicesOf(platforms: Record<string, PlatformInfo>): Devices {
  const devices: Devices = {};
  for (const [platform, info] of Object.entries(platforms)) {
    const own = Object.entries(info.devices);
    if (!own.length) throw Error(`Add a device for ${info.name} in platforms.ts`);
    for (const [key, device] of own) {
      if (key in devices) throw Error(`Repeated device "${key}" in platforms.ts`);
      devices[key] = { ...device, platform: platform as Platform };
    }
  }
  return devices;
}

export const sizeNames: Size[] = ["compact", "medium", "expanded"];

/** Reads where each width class starts from the registered breakpoints. */
export function readSizes(css: string): Record<Size, number> {
  const start = (name: Size) => {
    const value = css.match(`--container-${name}: (\\d+)px;`)?.[1];
    if (!value) throw Error(`Register --container-${name} in base.css`);
    return Number(value);
  };
  return { compact: 0, medium: start("medium"), expanded: start("expanded") };
}

export const sizeOf = (width: number, sizes: Record<Size, number>) =>
  sizeNames.findLast((name) => width >= sizes[name])!;

export const deviceLabel = ({ name, width, height }: Device) =>
  `${name} ${width} × ${height}`;

export function deviceDetail(device?: Device) {
  if (!device) return "Fit window";
  const area = Object.entries(device.safeArea ?? {})
    .map(([side, value]) => `${side} ${value}`)
    .join(", ");
  return deviceLabel(device) + (area && ` (safe area: ${area})`);
}

// Lists the sizing rules as [term, value] pairs for display.
export function describeViewport(
  { minWidth, maxWidth }: Viewport,
  sizes: Record<Size, number>,
): [string, string][] {
  return [
    [
      "Breakpoints",
      `Medium ${sizes.medium}px, Expanded ${sizes.expanded}px`,
    ],
    [
      "Content width",
      `From ${minWidth}px ${maxWidth ? `to ${maxWidth}px` : "to the full screen"}`,
    ],
  ];
}
