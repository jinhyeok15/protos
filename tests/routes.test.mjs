import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { routes } from "../src/lib/routes.mjs";
const root = "../ui/shop";
const base = root + "/cases/open";
const layouts = { [root + "/Layout.astro"]: true };
const spec = { description: "A fixture", usecase: "Opening shows details." };
const previews = {
  [base + "/Preview.astro"]: { spec },
  [root + "/Preview.astro"]: {},
};
const variant = base + "/variants/ios/compact/Preview.astro";
test("initial path precedes cases and variants inherit the specification", () => {
  const all = routes(layouts, { ...previews, [variant]: {} });
  assert.deepEqual(
    all.map((x) => x.path),
    ["shop", "shop/open", "shop/open/ios/compact"],
  );
  assert.equal(all[0].spec, undefined);
  assert.equal(all[1].spec, spec);
  assert.equal(all[2].spec, spec);
});
test("missing, incomplete and misplaced specifications fail", () => {
  const open = (page) => ({ ...previews, [base + "/Preview.astro"]: page });
  assert.throws(() => routes(layouts, open({})), /Missing/);
  assert.throws(
    () => routes(layouts, open({ spec: { description: "missing" } })),
    /usecase/,
  );
  assert.throws(
    () => routes(layouts, { ...previews, [variant]: { spec: { ...spec } } }),
    /Only a case/,
  );
  assert.throws(
    () => routes(layouts, { ...previews, [root + "/Preview.astro"]: { spec } }),
    /Only a case/,
  );
});
test("a case cannot shadow a screen", () => {
  assert.throws(
    () =>
      routes(
        { ...layouts, [root + "/open/Layout.astro"]: true },
        { ...previews, [root + "/open/Preview.astro"]: {} },
      ),
    /Duplicate/,
  );
});
test("every design token states its group and purpose", () => {
  const css = fs.readFileSync("src/design-system/tokens/base.css", "utf8");
  for (const line of css.match(/^\s*--.*$/gm))
    assert.match(
      line,
      /^\s*--[\w-]+: [^;]+; \/\* (Color|Spacing|Corner|Typography): .+ \*\/$/,
    );
});
test("previews do not navigate", () => {
  for (const file of fs.globSync("src/ui/**/*.astro"))
    assert.doesNotMatch(
      fs.readFileSync(file, "utf8"),
      /<form\b|\bhref=(?!"#)|\blocation\b/,
      file,
    );
});
