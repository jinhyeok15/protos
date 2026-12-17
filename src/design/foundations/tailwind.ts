import plugin from "tailwindcss/plugin";
import { platforms } from "./viewports.ts";

// Lets drawings branch on every registered platform, such as ios:flex.
// The viewer names the chosen platform on the area that holds the drawing.
export default plugin(({ addVariant }) => {
  for (const name of Object.keys(platforms))
    addVariant(name, `&:where([data-platform="${name}"] *)`);
});
