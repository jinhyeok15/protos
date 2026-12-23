import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { compile } from "tailwindcss";
import release from "../feature.ts";
import { compareVersions } from "../scripts/codes.ts";
import { copyOf } from "../src/lib/copy.ts";
import { ratio } from "../src/lib/ratio.ts";
import { isPath, routes } from "../src/lib/routes.ts";
import type { Sources } from "../src/lib/routes.ts";
import type {
  Annotation,
  Case,
  Flow,
  Platform,
  Release,
  Spec,
  Viewport,
} from "../src/lib/types.ts";
import { devicesOf, readSizes, sizeOf } from "../src/lib/viewport.ts";
import platforms from "../src/platforms.ts";

// Drawings and design values. The viewer's own pages follow other rules.
const drawn = (extensions: string) =>
  [
    ...fs.globSync(`src/design/**/*.{${extensions},}`),
    ...fs.globSync(`src/pages/*/**/*.{${extensions},}`),
  ].filter((file) => extensions.split(",").some((x) => file.endsWith("." + x)));
// Fixtures of their own, so that a product can register other platforms and devices.
const on = (...names: string[]) => names as Platform[];
const device = (platform: string, width: number) => ({
  name: platform,
  platform: platform as Platform,
  width,
  height: 800,
});
const defaults: Viewport = {
  minWidth: 320,
  maxWidth: null,
  defaultDevice: null,
};
const registered = {
  iphone: device("ios", 390),
  ipad: device("ios", 820),
  android: device("android", 360),
  pc: device("pc", 1440),
};
const root = "/src/pages/shop/";
const open: Case = {
  name: "Details",
  description: "A fixture",
  copy: { heading: "Details" },
};
const spec = {
  code: "SHP-001",
  name: "Shop",
  platforms: on("pc", "ios", "android"),
  breadcrumb: ["Home", "Shop"],
  copy: { title: "Shop" },
  cases: { initial: { name: "Initial", description: "A fixture" }, open },
} satisfies Spec;
const base: Sources = {
  specs: { [root + "_spec.ts"]: spec },
  drawings: [root + "index.astro", root + "open.astro"],
  devices: registered,
  defaults,
  sizes: { compact: 0, medium: 600, expanded: 840 },
};
const withSpec = (change: Partial<Spec>): Sources => ({
  ...base,
  specs: { [root + "_spec.ts"]: { ...spec, ...change } },
});
const withCase = (change: Partial<Case>) =>
  withSpec({ cases: { ...spec.cases, open: { ...open, ...change } } });
const note: Annotation = {
  no: "1",
  target: "heading",
  title: "Heading",
  description: ["A fixture"],
};
const at = (input: Sources, path: string) =>
  routes(input).find((x) => x.path === path)!;
const devices = (input: Sources, path = "shop/open") => {
  const { devices, viewport, fitWindow } = at(input, path);
  return [Object.keys(devices), viewport.defaultDevice, fitWindow];
};
const everyDevice = Object.keys(registered);

test("definitions decide the pages and share the wording of their screen", () => {
  assert.deepEqual(routes(base).map((x) => x.path), ["shop", "shop/open"]);
  assert.deepEqual(at(base, "shop/open").definition.copy, {
    title: "Shop",
    heading: "Details",
  });
});
test("a definition without a drawing needs design", () => {
  const drawings = [root + "index.astro"];
  assert.deepEqual(
    routes({ ...base, drawings }).map((x) => x.drawn),
    [true, false],
  );
});
test("a drawing needs exactly one definition", () => {
  const { open: _, ...cases } = spec.cases;
  assert.throws(() => routes(withSpec({ cases })), /without a definition/);
  assert.throws(() => routes({ ...base, specs: {} }), /without a definition/);
  const drawings = [...base.drawings!, root + "open/index.astro"];
  assert.throws(() => routes({ ...base, drawings }), /Drawn twice/);
});
test("incomplete definitions, repeated codes and colliding paths fail", () => {
  assert.throws(() => routes(withCase({ description: " " })), /description/);
  assert.throws(() => routes(withCase({ copy: { heading: "" } })), /heading/);
  const other = (path: string, code: string) => ({
    ...base,
    specs: { ...base.specs, [path]: { ...spec, code } },
  });
  assert.throws(() => routes(other(root + "open/_spec.ts", "B")), /Duplicate URL/);
  assert.throws(
    () => routes(other("/src/pages/cart/_spec.ts", spec.code)),
    /Duplicate code/,
  );
});
test("every note has its own address and shows the drawing of its case", () => {
  const input = withCase({
    annotations: [note, { ...note, no: "1-1", to: ["/shop"] }],
  });
  assert.deepEqual(
    routes(input).map((x) => x.path),
    ["shop", "shop/open", "shop/open/1", "shop/open/1-1"],
  );
  assert.equal(at(input, "shop/open/1-1").base, "shop/open");
  assert.equal(at(input, "shop/open/1-1").annotation?.no, "1-1");
  assert.equal(isPath("shop/1-1"), false);
});
test("notes need a unique number and lead to screens that exist", () => {
  for (const annotations of [
    [note, note],
    [{ ...note, no: "first" }],
    [{ ...note, to: ["/shop/missing" as const] }],
    [note, { ...note, no: "2", to: ["/shop/open/1" as const] }],
  ])
    assert.throws(
      () => routes(withCase({ annotations })),
      /repeated number|Unknown screen/,
    );
});
test("platforms and sizes limit the devices independently", () => {
  assert.deepEqual(devices(base), [everyDevice, null, true]);
  assert.deepEqual(devices(withSpec({ platforms: on("ios") })), [
    ["iphone", "ipad"],
    "iphone",
    false,
  ]);
  assert.deepEqual(devices(withCase({ sizes: ["compact"] })), [
    ["iphone", "android"],
    "iphone",
    false,
  ]);
  const both = withCase({ platforms: on("ios"), sizes: ["medium"] });
  assert.deepEqual(devices(both), [["ipad"], "ipad", false]);
  assert.deepEqual(devices(both, "shop"), [everyDevice, null, true]);
  assert.throws(
    () => routes(withCase({ platforms: on("pc"), sizes: ["compact"] })),
    /No device/,
  );
});
test("a new platform reaches only the screens that list it", () => {
  const added = {
    ...base,
    devices: { ...registered, terminal: device("tui", 672) },
  };
  assert.deepEqual(routes(added), routes(base));
  const { specs } = withSpec({ platforms: on("tui") });
  const listed = { ...added, specs };
  assert.deepEqual(devices(listed)[0], ["terminal"]);
});
test("every platform has devices of its own", () => {
  assert.ok(Object.keys(devicesOf(platforms)).length);
  const phone = { name: "Phone", width: 390, height: 844 };
  const one = { name: "One", devices: { phone } };
  assert.equal(devicesOf({ one }).phone?.platform, "one");
  assert.throws(() => devicesOf({ one, two: one }), /Repeated device/);
  assert.throws(() => devicesOf({ one: { ...one, devices: {} } }), /Add a device/);
});
test("a note for one platform needs a device to be chosen", () => {
  const ios = withCase({ annotations: [{ ...note, platforms: on("ios") }] });
  assert.deepEqual(devices(ios), [everyDevice, "iphone", false]);
  assert.deepEqual(devices(ios, "shop/open/1")[0], ["iphone", "ipad"]);
  const wide = withCase({ annotations: [{ ...note, sizes: ["expanded"] }] });
  assert.deepEqual(devices(wide), [everyDevice, null, true]);
  assert.deepEqual(devices(wide, "shop/open/1")[0], ["pc"]);
});
test("a screen can pick the device it opens with", () => {
  const viewports = (defaultDevice: string) => ({
    [root + "_viewports.ts"]: { defaultDevice, maxWidth: 470 },
  });
  const chosen = { ...base, viewports: viewports("ipad") };
  assert.deepEqual(devices(chosen), [everyDevice, "ipad", true]);
  assert.equal(at(chosen, "shop").viewport.maxWidth, 470);
  const pc = { ...withSpec({ platforms: on("pc") }), viewports: viewports("ipad") };
  assert.deepEqual(devices(pc), [["pc"], "pc", false]);
  assert.throws(
    () => routes({ ...base, viewports: viewports("watch") }),
    /watch/,
  );
});
test("workflow steps lead to steps and screens that exist", () => {
  const flow = (step: Partial<Flow["steps"][number]>): Sources => ({
    ...base,
    flows: {
      "/src/flows/buy.ts": {
        code: "SHP-F01",
        name: "Buy",
        location: "Shop",
        steps: [{ no: "1", type: "page", title: "Shop", ...step }],
      },
    },
  });
  assert.equal(routes(flow({ page: "/shop" })).length, 2);
  assert.throws(() => routes(flow({ page: "/cart" })), /Unknown screen/);
  assert.throws(() => routes(flow({ to: [{ no: "2" }] })), /Unknown step/);
});
test("removed wording shows its name in the drawing", () => {
  const copy: Record<string, string> = copyOf(spec, "open");
  assert.equal(copy.heading, "Details");
  assert.equal(copy.title, "Shop");
  assert.equal(copy.gone, "[gone]");
});
test("the feature uses its branch name and a release version", () => {
  assert.match(release.version, /^(0|[1-9]\d*)(\.(0|[1-9]\d*)){2}(-dev\.[1-9]\d*)?$/);
  assert.match(release.feature.name, /^[a-z0-9]+(-[a-z0-9]+)*$/);
  for (const text of [release.feature.title, release.feature.description])
    assert.ok(text.trim());
});
test("a final version leaves no question open that it needs answered", () => {
  const { version, feature }: Release = release;
  for (const { text, before } of feature.questions ?? []) {
    assert.ok(text.trim());
    assert.match(before, /^\d+\.\d+\.\d+$/);
    assert.ok(compareVersions(version, before) < 0, `${version} needs an answer: ${text}`);
  }
});
test("width classes start at the registered breakpoints", () => {
  const sizes = readSizes(baseCss);
  assert.deepEqual(
    [sizes.medium - 1, sizes.medium, sizes.expanded].map((x) => sizeOf(x, sizes)),
    ["compact", "medium", "expanded"],
  );
});
test("designs respond to their container instead of the browser window", () => {
  for (const file of drawn("astro,css"))
    assert.doesNotMatch(
      fs.readFileSync(file, "utf8"),
      /@media[^{]*(width|height|orientation|aspect-ratio)|\d[sdl]?v(w|h|i|b|min|max)\b/,
      file + " should use @container and cqi or cqb units",
    );
});
const baseUrl = new URL("../src/design/foundations/base.css", import.meta.url);
const baseCss = fs.readFileSync(baseUrl, "utf8");
const tokens = baseCss.match(/^\s*--.*$/gm)!;
test("every design token states its group and purpose", () => {
  // Names such as --text-title--line-height belong to the token before them.
  for (const line of tokens.filter((line) => !/--\w[\w-]*?--/.test(line)))
    assert.match(
      line,
      /^\s*--[\w-]+: [^;]+; \/\* (Color|Spacing|Corner|Typography|Typeface|Weight|Breakpoint): .+ \*\/$/,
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
  for (const file of drawn("astro,ts")) {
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
  // Before the first screen or component is drawn there is nothing to check.
  if (!classes.size) return;
  const { build } = await compile(baseCss, {
    loadStylesheet: async (id) => {
      // Files next to base.css resolve from there.
      const path = fileURLToPath(
        id.startsWith(".") ? new URL(id, baseUrl) : import.meta.resolve(id),
      );
      return { path, base: "", content: fs.readFileSync(path, "utf8") };
    },
    loadModule: async (id) => {
      const path = fileURLToPath(new URL(id, baseUrl));
      return { path, base: "", module: (await import(path)).default };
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
  for (const file of drawn("astro"))
    assert.doesNotMatch(
      fs.readFileSync(file, "utf8"),
      /<form\b|\bhref=(?!"#)|\blocation\s*[.=]/,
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
