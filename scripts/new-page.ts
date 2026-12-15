// Creates the definition of a screen. The viewer shows it as "Design needed".
import fs from "node:fs";
import { isPath } from "../src/lib/routes.ts";
const screen = process.argv[2];
if (!screen || !isPath(screen))
  throw Error("Use a screen path such as library/search");
const root = "spec/" + screen;
if (fs.existsSync(root + "/spec.ts")) throw Error("Already exists: " + root);
fs.mkdirSync(root, { recursive: true });
fs.writeFileSync(
  root + "/spec.ts",
  `import type { Spec } from "${"../".repeat(screen.split("/").length + 1)}src/lib/types.ts";

export default {
  copy: { title: "${screen}" },
  initial: { copy: { open: "Open details" } },
  cases: {
    open: {
      description: "The visitor is on the initial screen.",
      usecase: "When the visitor opens details, the details heading appears.",
      copy: { heading: "Details" },
    },
  },
} satisfies Spec;
`,
);
if (!fs.existsSync(root + "/page.md"))
  fs.writeFileSync(
    root + "/page.md",
    fs
      .readFileSync(".agents/templates/page.md", "utf8")
      .replace("Screen path", "/" + screen),
  );
console.log("Replace the sample content in " + root);
