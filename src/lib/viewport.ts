import type { Device, Viewport } from "./types.ts";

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
export function describeViewport(viewport: Viewport): [string, string][] {
  const { layout, breakpoints, minWidth, maxWidth } = viewport;
  return [
    ["Layout", layout.charAt(0).toUpperCase() + layout.slice(1)],
    ["Breakpoints", breakpoints.map((x) => x + "px").join(", ") || "None"],
    [
      "Content width",
      `From ${minWidth}px ${maxWidth ? `to ${maxWidth}px` : "to the full screen"}`,
    ],
  ];
}
