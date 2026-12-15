// Records that the designer confirmed the drawings of a screen against its current definition.
// Usage: pnpm confirm-design place/search [submit/match ...]
import fs from "node:fs";
import { pathToFileURL } from "node:url";
import type { Spec } from "../src/lib/types.ts";
import { define, isPath, revision } from "../src/lib/routes.ts";
const [screen, ...names] = process.argv.slice(2);
if (!screen || !isPath(screen))
  throw Error("Use a screen path such as place/search");
const { default: spec }: { default: Spec } = await import(
  pathToFileURL(`spec/${screen}/spec.ts`).href
);
const all = ["initial", ...Object.keys(spec.cases ?? {})];
const unknown = names.filter((name) => !all.includes(name));
if (unknown.length) throw Error("Unknown case: " + unknown.join(", "));
const root = "design/screens/" + screen;
const file = root + "/confirmed.json";
const previous: Record<string, string> = fs.existsSync(file)
  ? JSON.parse(fs.readFileSync(file, "utf8"))
  : {};
const next: Record<string, string> = {};
for (const name of all) {
  const drawing =
    root + (name === "initial" ? "" : "/cases/" + name) + "/Preview.astro";
  if (!fs.existsSync(drawing)) {
    if (names.includes(name)) throw Error("Not drawn yet: " + name);
    continue;
  }
  const value =
    !names.length || names.includes(name)
      ? revision(define(spec, name === "initial" ? "" : name))
      : previous[name];
  if (value) next[name] = value;
}
fs.writeFileSync(file, JSON.stringify(next, null, 2) + "\n");
console.log("Confirmed " + (names.join(", ") || "every drawn state"));
