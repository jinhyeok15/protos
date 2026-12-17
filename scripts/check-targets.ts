// Checks in the built pages that every numbered note points at one part of its drawing.
import fs from "node:fs";
import { pathToFileURL } from "node:url";
import type { Spec } from "../src/lib/types.ts";
import { drawingsOf, screenOf } from "../src/lib/routes.ts";
const problems: string[] = [];
for (const file of fs.globSync("src/pages/**/_spec.ts")) {
  const screen = screenOf("/" + file);
  const { default: spec }: { default: Spec } = await import(
    pathToFileURL(file).href
  );
  for (const [name, { annotations = [] }] of Object.entries(spec.cases)) {
    const path = name === "initial" ? screen : `${screen}/${name}`;
    if (!drawingsOf(path).some((drawing) => fs.existsSync("." + drawing)))
      continue;
    const html = fs.readFileSync(`dist/${path}/index.html`, "utf8");
    for (const { no, target } of annotations) {
      const count = html.split(`data-target="${target}"`).length - 1;
      if (count !== 1)
        problems.push(
          `/${path}/${no} points at "${target}", found ${count} times`,
        );
    }
  }
}
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
