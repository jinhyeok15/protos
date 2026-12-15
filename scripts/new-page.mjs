import fs from "node:fs";
const screen = process.argv[2];
if (
  !screen ||
  !screen
    .split("/")
    .every(
      (s) =>
        /^[a-z0-9][a-z0-9_-]*$/.test(s) && !["cases", "variants"].includes(s),
    )
)
  throw Error("Use a screen path such as library/search");
const root = "src/ui/" + screen;
const files = {
  "Layout.astro":
    "<main><slot /></main>\n<style>main { max-width: 480px; margin: auto; padding: var(--pad); }</style>",
  "Preview.astro":
    "<h1>" + screen + '</h1>\n<button type="button">Open details</button>',
  "cases/open/Preview.astro": `---
export const spec = {
  description: "The visitor is on the initial screen.",
  usecase: "When the visitor opens details, the details heading appears.",
};
---

<h1>Details</h1>`,
};
if (!fs.existsSync(root + "/page.md"))
  files["page.md"] = fs
    .readFileSync(".agents/templates/page.md", "utf8")
    .replace("Screen path", "/" + screen);
for (const file in files)
  if (fs.existsSync(root + "/" + file)) throw Error("Already exists: " + file);
fs.mkdirSync(root + "/cases/open", { recursive: true });
for (const [file, body] of Object.entries(files))
  fs.writeFileSync(root + "/" + file, body + "\n", { flag: "wx" });
console.log("Replace the sample content in " + root);
