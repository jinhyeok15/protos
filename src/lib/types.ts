import type { AstroComponentFactory } from "astro/runtime/server/index.js";

export type Copy = Record<string, string>;

// What the planner defines for one screen.
export interface Spec {
  /** Limits the screen to these devices. Leave out to allow every device. */
  devices?: string[];
  copy?: Copy;
  initial?: { copy?: Copy };
  cases?: Record<string, { description: string; usecase: string; copy?: Copy }>;
}

type CopyIn<T> = T extends { copy: infer C } ? C : unknown;

// The wording available to the drawing of one case, or of the initial screen.
// Example: CopyOf<typeof spec, "submit/match">
export type CopyOf<
  S extends Spec,
  Name extends "initial" | keyof S["cases"],
> = CopyIn<S> &
  (Name extends keyof S["cases"]
    ? CopyIn<S["cases"][Name]>
    : CopyIn<S["initial"]>);

export interface Device {
  name: string;
  width: number;
  height: number;
  safeArea?: Partial<Record<"top" | "right" | "bottom" | "left", number>>;
}

// Screen sizes set by the designer, in CSS pixels.
export interface Viewport {
  /** "responsive" adjusts one drawing. "adaptive" uses one drawing per device. */
  layout: "responsive" | "adaptive";
  /** Widths at which the arrangement changes. */
  breakpoints: number[];
  minWidth: number;
  /** Widest the content grows. null fills the screen. */
  maxWidth: number | null;
  devices: Record<string, Device>;
  /** The device a screen opens with. null fits the window. */
  defaultDevice: string | null;
}

export interface Definition {
  devices?: string[];
  description?: string;
  usecase?: string;
  copy: Copy;
}

export type Status = "needed" | "review" | "ready";

export interface Page {
  path: string;
  screen: string;
  definition: Definition;
  viewport: Viewport;
  status: Status;
  Layout?: AstroComponentFactory;
  Preview?: AstroComponentFactory;
}
