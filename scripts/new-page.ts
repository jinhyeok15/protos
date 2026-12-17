// Creates the definition of a screen. The viewer shows it as "Design needed".
// Usage: pnpm new-page library/search [code]
import fs from "node:fs";
import { platforms } from "../src/design/foundations/viewports.ts";
import { isPath } from "../src/lib/routes.ts";
import { nextScreen, screenCodes } from "./codes.ts";
const screen = process.argv[2];
if (!screen || !isPath(screen))
  throw Error("Use a screen path such as library/search");
const root = "src/pages/" + screen;
const code = process.argv[3] ?? nextScreen(screen, screenCodes());
const words = screen.replaceAll(/[/-]/g, " ");
const name = words.charAt(0).toUpperCase() + words.slice(1);
if (fs.existsSync(root + "/_spec.ts")) throw Error("Already exists: " + root);
fs.mkdirSync(root, { recursive: true });
fs.writeFileSync(
  root + "/_spec.ts",
  `import type { Spec } from "${"../".repeat(screen.split("/").length + 1)}lib/types.ts";

export default {
  code: "${code}",
  name: "${name}",
  platforms: ${JSON.stringify(Object.keys(platforms)).replaceAll(",", ", ")},
  breadcrumb: ["Home", "${name}"],
  copy: { title: "${name}" },
  cases: {
    initial: {
      name: "When the screen opens",
      description: "The visitor has just arrived.",
    },
  },
} satisfies Spec;
`,
);
console.log(`${code}: replace the sample content in ${root}`);
