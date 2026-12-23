import assert from "node:assert/strict";
import { test } from "node:test";
import { handover } from "../scripts/handover.ts";
import type { Handover, Snapshot } from "../scripts/handover.ts";
import type { Annotation, Spec } from "../src/lib/types.ts";

const note: Annotation = {
  no: "1",
  target: "title",
  title: "Title",
  description: ["First.", "Second."],
};
const spec: Spec = {
  code: "SHP-001",
  name: "Shop",
  platforms: [],
  breadcrumb: ["Home", "Shop"],
  copy: { title: "Shop" },
  cases: {
    initial: { name: "Opened", description: "A fixture", annotations: [note] },
    empty: { name: "Nothing left", description: "A fixture" },
  },
};
const css = "src/design/foundations/base.css";
const empty: Snapshot = {
  files: {},
  specs: {},
  flows: {},
  platforms: {},
  viewports: {},
};
const first: Snapshot = {
  ...empty,
  files: {
    [css]: "  --color-ink: #000; /* Color: Text. */\n",
    "src/pages/shop/index.astro": "a",
    "src/pages/shop/empty.astro": "a",
    "src/pages/shop/_Layout.astro": "a",
    "src/design/components/Button.astro": "a",
  },
  specs: { shop: spec },
};
const issues = (after: Snapshot, change: Partial<Handover> = {}) =>
  handover({
    version: "1.1.0",
    previous: "1.0.0",
    source: "https://github.com/acme/plan",
    tasks: [],
    before: first,
    after,
    ...change,
  });
const body = (after: Snapshot, change?: Partial<Handover>) =>
  issues(after, change)
    .map((issue) => issue.body)
    .join("\n");
const withSpec = (change: Partial<Spec>) => ({
  ...first,
  specs: { shop: { ...spec, ...change } },
});

test("a release without changes hands nothing over", () => {
  assert.deepEqual(issues(first), []);
});
test("the first release is split by screen", () => {
  assert.deepEqual(
    issues(first, { previous: "", before: empty }).map((issue) => issue.title),
    ["Apply plan v1.1.0: shared parts", "Apply plan v1.1.0: SHP-001 Shop"],
  );
});
test("a later release is one issue with only what changed", () => {
  const after = withSpec({ copy: { title: "Store" } });
  const [issue, ...others] = issues(after);
  assert.equal(issue!.title, "Apply plan v1.1.0");
  assert.equal(others.length, 0);
  assert.match(
    issue!.body,
    /Wording `title`\n  - Before: `Shop`\n  - Now: `Store`/,
  );
  assert.doesNotMatch(issue!.body, /Nothing left|Shared by|Drawing/);
});
test("notes are matched by number, and cases can come and go", () => {
  const { initial, empty: gone } = spec.cases;
  const result = body(
    withSpec({
      cases: {
        initial: {
          ...initial!,
          annotations: [
            { ...note, no: "2", title: "Added" },
            { ...note, description: ["First."] },
          ],
        },
        full: { ...gone!, name: "Full" },
      },
    }),
  );
  assert.match(
    result,
    /Note 1, description\n  - Before: First\. Second\.\n  - Now: First\./,
  );
  assert.match(result, /Note 2, title: Added/);
  assert.match(result, /### Nothing left: removed/);
  assert.match(result, /### Full \(new\)[^#]*Drawing: none yet/);
});
test("a screen that moves keeps its identity through its code", () => {
  const files = Object.fromEntries(
    Object.entries(first.files).map(([file, text]) => [
      file.replace("pages/shop/", "pages/store/front/"),
      text,
    ]),
  );
  assert.deepEqual(
    issues({ ...first, files, specs: { "store/front": spec } }),
    [],
  );
  assert.match(body({ ...first, specs: {} }), /## SHP-001 Shop: removed/);
});
test("changed drawings and shared values are linked at the release", () => {
  const changed = (file: string) =>
    body({ ...first, files: { ...first.files, [file]: "b" } });
  const at = "(https://github.com/acme/plan/blob/v1.1.0/";
  for (const [file, words] of [
    ["src/pages/shop/empty.astro", "Drawing changed"],
    ["src/pages/shop/_Layout.astro", "Shared by its drawings"],
    ["src/design/components/Button.astro", "Components and images"],
  ] as const) {
    const result = changed(file);
    assert.ok(result.includes(words) && result.includes(at + file), file);
  }
  assert.equal(changed("src/design/components/Button.stories.ts"), "");
  assert.match(
    changed(css) +
      body({
        ...first,
        files: { ...first.files, [css]: "  --color-ink: #111;\n" },
      }),
    /`--color-ink`\n  - Before: `#000`\n  - Now: `#111`/,
  );
});
test("text of the plan never becomes a mention, a link or markup", () => {
  const result = body(
    withSpec({ name: "Ask @team #12", copy: { title: "a `b` @all" } }),
  );
  assert.ok(result.includes("- Now: `Ask @team #12`"));
  assert.ok(result.includes("- Now: ``a `b` @all``"));
});
test("tasks bring their reason and what is undecided", () => {
  const tasks = [
    {
      code: "TASK-001",
      name: "rename",
      title: "Rename",
      description: "Clearer",
      questions: [{ text: "Which icon?", before: "1.0.0" as const }],
    },
  ];
  assert.match(
    body(withSpec({ name: "Store" }), { tasks }),
    /\*\*TASK-001\*\* Rename: Clearer\n  - Undecided: Which icon\?/,
  );
});
test("long text is divided and nothing is lost", () => {
  const copy = Object.fromEntries(
    Array.from({ length: 3000 }, (_, i) => ["key" + i, "Wording number " + i]),
  );
  const parts = issues(withSpec({ copy }));
  assert.ok(parts.length > 1);
  assert.match(parts[1]!.title, /^Apply plan v1\.1\.0 \(2 of \d\)$/);
  assert.ok(parts.every((part) => part.body.length < 65_536));
  const all = parts.map((part) => part.body).join("");
  for (const key of Object.keys(copy)) assert.ok(all.includes("`" + key + "`"));
});
test("the address of the product is a GitHub repository", async () => {
  const { default: product } = await import("../product.ts");
  const { repositories }: { repositories: string[] | null } = product;
  for (const name of repositories ?? [])
    assert.match(name, /^[\w.-]+\/[\w.-]+$/);
});
