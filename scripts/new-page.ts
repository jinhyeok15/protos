// Creates the definition of a screen. The viewer shows it as "Design needed".
// Usage: pnpm new-page library/search
import fs from "node:fs";
import { isPath } from "../src/lib/routes.ts";
const screen = process.argv[2];
if (!screen || !isPath(screen))
  throw Error("Use a screen path such as library/search");
const root = "src/pages/" + screen;
const words = screen.replaceAll(/[/-]/g, " ");
const name = words.charAt(0).toUpperCase() + words.slice(1);
if (fs.existsSync(root + "/_spec.ts")) throw Error("Already exists: " + root);
fs.mkdirSync(root, { recursive: true });
fs.writeFileSync(
  root + "/_spec.ts",
  `import type { Spec } from "${"../".repeat(screen.split("/").length + 1)}lib/types.ts";

export default {
  code: "${screen.replaceAll("/", "-").toUpperCase()}",
  name: "${name}",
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
console.log("Replace the sample content in " + root);
