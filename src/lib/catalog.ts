import defaults from "../design/foundations/viewports.ts";
import css from "../design/foundations/base.css?raw";
import platforms from "../platforms.ts";
import type { Flow, Spec, Viewport } from "./types.ts";
import { routes } from "./routes.ts";
import { devicesOf, readSizes } from "./viewport.ts";

export const sizes = readSizes(css);
// Vite reads the glob options at build time, so each call needs its own literal.
export const catalog = routes({
  specs: import.meta.glob<Spec>("/src/pages/**/_spec.ts", {
    eager: true,
    import: "default",
  }),
  // Only the names are used. The viewer's own pages are not drawings.
  drawings: Object.keys(
    import.meta.glob([
      "/src/pages/**/*.astro",
      "!/src/pages/**/_*",
      "!/src/pages/index.astro",
      "!/src/pages/\\[...path\\].astro",
    ]),
  ),
  viewports: import.meta.glob<Partial<Viewport>>("/src/pages/**/_viewports.ts", {
    eager: true,
    import: "default",
  }),
  flows: import.meta.glob<Flow>("/src/flows/*.ts", {
    eager: true,
    import: "default",
  }),
  devices: devicesOf(platforms),
  defaults,
  sizes,
});
