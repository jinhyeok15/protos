import { routes } from "./routes.mjs";
export const catalog = routes(
  import.meta.glob("../ui/**/Layout.astro", { eager: true, import: "default" }),
  import.meta.glob("../ui/**/Preview.astro", { eager: true }),
);
