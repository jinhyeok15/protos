import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { ratio } from "../src/lib/ratio.ts";
import defaults from "../design/foundations/viewports.ts";
import { define, revision, routes } from "../src/lib/routes.ts";
import type { Sources } from "../src/lib/routes.ts";
import type { Page, Spec } from "../src/lib/types.ts";
import { fileURLToPath } from "node:url";
import { compile } from "tailwindcss";

// Stands in for an Astro component. The router only checks that it exists.
const drawing = (() => {}) as unknown as Page["Preview"];
const root = "/design/screens/shop";
const main = root + "/cases/open/Preview.astro";
const spec = {
  copy: { title: "Shop" },
  cases: {
    open: {
      description: "A fixture",
      usecase: "Opening shows details.",
      copy: { heading: "Details" },
    },
  },
} satisfies Spec;
const base: Sources = {
  specs: { "/spec/shop/spec.ts": spec },
  layouts: { [root + "/Layout.astro"]: drawing },
  previews: { [root + "/Preview.astro"]: drawing, [main]: drawing },
  defaults,
};
const withCase = (
  change: Partial<(typeof spec)["cases"]["open"]>,
): Sources => ({
  ...base,
  specs: {
    "/spec/shop/spec.ts": {
      ...spec,
      cases: { open: { ...spec.cases.open, ...change } },
    },
  },
});
const confirmations = {
  [root + "/confirmed.json"]: {
    initial: revision(define(spec, "")),
    open: revision(define(spec, "open")),
  },
};
const statuses = (input: Sources) => routes(input).map((x) => x.status);
test("definitions decide the pages and variants share their definition", () => {
  const variant = root + "/cases/open/variants/ios/compact/Preview.astro";
  const all = routes({ ...base, previews: { ...base.previews, [variant]: drawing } });
  assert.deepEqual(
    all.map((x) => x.path),
    ["shop", "shop/open", "shop/open/ios/compact"],
  );
  assert.deepEqual(all[1]?.definition.copy, {
    title: "Shop",
    heading: "Details",
  });
  assert.equal(all[2]?.definition, all[1]?.definition);
});
test("a definition without a drawing needs design", () => {
  assert.deepEqual(statuses({ specs: base.specs, defaults }), ["needed", "needed"]);
  const previews = { [root + "/Preview.astro"]: drawing };
  assert.deepEqual(statuses({ ...base, previews, confirmations }), [
    "ready",
    "needed",
  ]);
});
test("changing a definition asks for a design review of that state", () => {
  assert.deepEqual(statuses({ ...base, confirmations }), ["ready", "ready"]);
  for (const change of [{ usecase: "Changed." }, { copy: { heading: "New" } }])
    assert.deepEqual(statuses({ ...withCase(change), confirmations }), [
      "ready",
      "review",
    ]);
});
test("a drawing without a definition fails", () => {
  const specs = { "/spec/shop/spec.ts": { ...spec, cases: {} } };
  assert.throws(() => routes({ ...base, specs }), /without a definition/);
  assert.throws(() => routes({ ...base, specs: {} }), /without a definition/);
});
test("incomplete definitions and colliding paths fail", () => {
  assert.throws(() => routes(withCase({ usecase: " " })), /usecase/);
  assert.throws(() => routes(withCase({ copy: { heading: "" } })), /heading/);
  assert.throws(
    () =>
      routes({
        ...base,
        specs: { ...base.specs, "/spec/shop/open/spec.ts": spec },
      }),
    /Duplicate/,
  );
});
test("a screen overrides single viewport values", () => {
  const viewports = { [root + "/viewports.ts"]: { maxWidth: 470 } };
  assert.deepEqual(routes({ ...base, viewports })[0]?.viewport, {
    ...defaults,
    maxWidth: 470,
  });
});
test("the planner limits devices and the designer picks the default", () => {
  const open = (devices?: string[], defaultDevice: string | null = null) => {
    const { viewport } = routes({
      ...base,
      specs: { "/spec/shop/spec.ts": { ...spec, devices } },
      viewports: { [root + "/viewports.ts"]: { defaultDevice } },
    })[0]!;
    return [Object.keys(viewport.devices), viewport.defaultDevice];
  };
  const all = Object.keys(defaults.devices);
  assert.deepEqual(open(), [all, null]);
  assert.deepEqual(open(undefined, "phone"), [all, "phone"]);
  assert.deepEqual(open(["phone"]), [["phone"], "phone"]);
  assert.deepEqual(open(["phone", "tablet"], "tablet")[1], "tablet");
  assert.deepEqual(open(["phone"], "desktop"), [["phone"], "phone"]);
  for (const devices of [["watch"], []])
    assert.throws(() => open(devices), /device/);
  assert.throws(() => open(undefined, "watch"), /watch/);
});
test("designs respond to their container instead of the browser window", () => {
  for (const file of fs.globSync("design/**/*.{astro,css}"))
    assert.doesNotMatch(
      fs.readFileSync(file, "utf8"),
      /@media[^{]*(width|height|orientation|aspect-ratio)|\d[sdl]?v(w|h|i|b|min|max)\b/,
      file + " should use @container and cqi or cqb units",
    );
});
const baseCss = fs.readFileSync("design/foundations/base.css", "utf8");
const tokens = baseCss.match(/^\s*--.*$/gm)!;
test("every design token states its group and purpose", () => {
  // Names such as --text-title--line-height belong to the token before them.
  for (const line of tokens.filter((line) => !/--\w[\w-]*?--/.test(line)))
    assert.match(
      line,
      /^\s*--[\w-]+: [^;]+; \/\* (Color|Spacing|Corner|Typography|Typeface|Weight): .+ \*\/$/,
    );
});
test("a text size and a color never share a name", () => {
  // Both would claim the same text-* class, and one would silently win.
  const names = (kind: string) =>
    tokens.flatMap((line) => line.match(`--${kind}-(\\w+):`)?.[1] ?? []);
  const colors = names("color");
  assert.deepEqual(names("text").filter((name) => colors.includes(name)), []);
});
test("drawings use only registered Tailwind classes", async () => {
  const classes = new Map<string, string>();
  const add = (value: unknown, file: string) => {
    if (typeof value === "string")
      for (const name of value.split(/\s+/).filter(Boolean)) classes.set(name, file);
    else if (value && typeof value === "object")
      for (const item of Object.values(value)) add(item, file);
  };
  for (const file of fs.globSync("design/**/*.{astro,ts}")) {
    const code = fs.readFileSync(file, "utf8");
    for (const [, value] of code.matchAll(/class(?:Name)?\s*=\s*["']([^"'$]+)["']/g))
      add(value, file);
    if (!code.includes("= tv(")) continue;
    for (const item of Object.values(await import("../" + file))) {
      const { base, slots, variants, compoundVariants } = Object(item);
      add([base, slots, variants], file);
      for (const compound of compoundVariants ?? [])
        add([compound.class, compound.className], file);
    }
  }
  assert.ok(classes.size);
  const { build } = await compile(baseCss, {
    loadStylesheet: async (id) => {
      const path = fileURLToPath(import.meta.resolve(id));
      return { path, base: "", content: fs.readFileSync(path, "utf8") };
    },
  });
  let css = build([]);
  for (const [name, file] of classes) {
    assert.doesNotMatch(
      name,
      /-\[[^\]=]*\]|-\(|(^|:)(portrait|landscape):|-(screen|[sdl]?v[wh])$/,
      `${name} in ${file} should use a registered value and follow its container`,
    );
    const next = build([name]);
    assert.notEqual(
      next,
      css,
      `${name} in ${file} does nothing. Register its value in base.css`,
    );
    css = next;
  }
});
test("previews do not navigate", () => {
  for (const file of fs.globSync("design/**/*.astro"))
    assert.doesNotMatch(
      fs.readFileSync(file, "utf8"),
      /<form\b|\bhref=(?!"#)|\blocation\b/,
      file,
    );
});
test("screen ratios use common names in either orientation", () => {
  assert.equal(ratio(1920, 1080), "16:9");
  assert.equal(ratio(1440, 900), "16:10");
  assert.equal(ratio(390, 844), "9:19.5");
  assert.equal(ratio(1000, 560), "16:9");
  assert.equal(ratio(940, 813), "1.16:1");
});
