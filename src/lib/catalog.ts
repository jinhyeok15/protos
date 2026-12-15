import defaults from "../../design/foundations/viewports.ts";
import type { Page, Spec, Viewport } from "./types.ts";
import { routes } from "./routes.ts";
// Vite reads the glob options at build time, so each call needs its own literal.
export const catalog = routes({
  specs: import.meta.glob<Spec>("/spec/**/spec.ts", {
    eager: true,
    import: "default",
  }),
  layouts: import.meta.glob<Page["Layout"]>("/design/screens/**/Layout.astro", {
    eager: true,
    import: "default",
  }),
  previews: import.meta.glob<Page["Preview"]>("/design/screens/**/Preview.astro", {
    eager: true,
    import: "default",
  }),
  viewports: import.meta.glob<Partial<Viewport>>("/design/screens/**/viewports.ts", {
    eager: true,
    import: "default",
  }),
  confirmations: import.meta.glob<Record<string, string>>("/design/screens/**/confirmed.json", {
    eager: true,
    import: "default",
  }),
  defaults,
});
