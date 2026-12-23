import type platforms from "../platforms.ts";

export type Copy = Record<string, string>;

// Registered in platforms.ts. Drawings branch on them with variants such as ios:.
export type Platform = keyof typeof platforms;
// Width classes. base.css sets where each one starts, and drawings use @medium: and @expanded:.
export type Size = "compact" | "medium" | "expanded";
export type Path = `/${string}`;

// Leave a condition out when it makes no difference. Both must hold when both are given.
export interface Conditions {
  platforms?: Platform[];
  sizes?: Size[];
}

/** A numbered note on one part of a screen. */
export interface Annotation extends Conditions {
  /** Keeps its meaning once given, such as "2" or "2-1". Never renumber. */
  no: string;
  /** The data-target of the part it describes. */
  target: string;
  title: string;
  description: string[];
  /** The screens this part leads to. */
  to?: Path[];
}

/** One state of a screen. */
export interface Case extends Conditions {
  name: string;
  /** When the visitor sees this state. */
  description: string;
  copy?: Copy;
  annotations?: Annotation[];
}

// What one screen contains and how it behaves.
export interface Spec extends Conditions {
  /** A unique screen code, such as PLC-001. Never changes. */
  code: string;
  name: string;
  /** Every platform that has this screen. */
  platforms: Platform[];
  /** Where the screen sits in the menu, ending with the screen itself. */
  breadcrumb: string[];
  /** Wording shared by every case. */
  copy?: Copy;
  cases: { initial: Case } & Record<string, Case>;
}

type CopyIn<T> = T extends { copy: infer C } ? C : unknown;

// The wording available to the drawing of one case.
// Example: CopyOf<typeof spec, "submit/match">
export type CopyOf<S extends Spec, Name extends keyof S["cases"]> = CopyIn<S> &
  CopyIn<S["cases"][Name]>;

/** One step of a workflow, drawn with the flowchart symbol of its type. */
export interface Step {
  no: string;
  type:
    | "terminal"
    | "process"
    | "action"
    | "input"
    | "page"
    | "pages"
    | "data"
    | "decision";
  title: string;
  description?: string[];
  /** The screen shown at this step. */
  page?: Path;
  /** The next steps. Label each branch of a decision. */
  to?: { no: string; label?: string }[];
}

// A process that spans screens.
export interface Flow {
  code: string;
  name: string;
  platforms?: Platform[];
  /** Where in the product the process takes place. */
  location: string;
  steps: Step[];
}

type Final = `${number}.${number}.${number}`;

// What the current branch plans. Several features make up one released version.
export interface Release {
  /** A final version, or one in development such as 1.0.0-dev.1. */
  version: Final | `${Final}-dev.${number}`;
  feature: {
    /** The task code, such as TASK-001. Never changes. */
    code: string;
    /** A short name in lower case. The branch is feature/<code>-<name>. */
    name: string;
    title: string;
    /** What changes and why. */
    description: string;
    /** What is still undecided. Implementers must not guess these. */
    questions?: {
      text: string;
      /** The final version that needs the answer. */
      before: Final;
    }[];
  };
}

// Where the product is built.
export interface Product {
  /**
   * GitHub repositories as owner/name. An empty list hands nothing over.
   * null means that nobody has been asked yet.
   */
  repositories: `${string}/${string}`[] | null;
}

export interface Device {
  name: string;
  /** In CSS pixels. */
  width: number;
  height: number;
  safeArea?: Partial<Record<"top" | "right" | "bottom" | "left", number>>;
}

export interface PlatformInfo {
  name: string;
  /** Each key is unique across every platform. */
  devices: Record<string, Device>;
}

export type Devices = Record<string, Device & { platform: Platform }>;

// How a screen uses the space of a device, in CSS pixels.
export interface Viewport {
  minWidth: number;
  /** Widest the content grows. null fills the screen. */
  maxWidth: number | null;
  /** The device a screen opens with. null fits the window. */
  defaultDevice: string | null;
}

export interface Page {
  /** The address without its leading slash. */
  path: string;
  /** The address of the case this page shows. Differs from path when numbered. */
  base: string;
  screen: string;
  spec: Spec;
  definition: Case & { copy: Copy };
  /** The highlighted note of a numbered page. */
  annotation?: Annotation;
  viewport: Viewport;
  /** The devices that show the page. */
  devices: Devices;
  /** Offers the window itself as a size. False when the content depends on the device. */
  fitWindow: boolean;
  /** Whether a drawing exists for the case. */
  drawn: boolean;
}
