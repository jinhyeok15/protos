// Turns the difference between two releases into the text of GitHub issues.
import { drawingsOf } from "../src/lib/routes.ts";
import type { Case, Flow, Release, Spec } from "../src/lib/types.ts";

/** One release, read from its files. */
export interface Snapshot {
  /** Every file under src/ by path, such as src/platforms.ts. */
  files: Record<string, string>;
  specs: Record<string, Spec>;
  flows: Record<string, Flow>;
  platforms: object;
  viewports: object;
}
export interface Handover {
  version: string;
  /** The release before it. Empty for the first one. */
  previous: string;
  /** The address of this project on GitHub. Empty when there is none. */
  source: string;
  tasks: Release["feature"][];
  before: Snapshot;
  after: Snapshot;
}
export interface Issue {
  title: string;
  body: string;
}

// GitHub accepts 65,536 characters.
const limit = 60_000;

// Shows a value exactly, and keeps GitHub from reading it as a mention or a link.
const code = (value: string) => {
  const ticks = Math.max(0, ...(value.match(/`+/g) ?? []).map((x) => x.length));
  const fence = "`".repeat(ticks + 1);
  const space = /^`|`$/.test(value) ? " " : "";
  return fence + space + value.replaceAll("\n", "\\n") + space + fence;
};
const text = (value: string) =>
  /[@#<>*_`~[\]|\\\n]|https?:/.test(value) ? code(value) : value;

const between = (path: string) =>
  path.endsWith("description")
    ? " "
    : path.endsWith("breadcrumb")
      ? " > "
      : ", ";
// Lists every value with the way to it, so that a new field is never left out.
function flatten(value: unknown, path = ""): Map<string, string> {
  if (value === undefined) return new Map();
  if (value === null || typeof value !== "object")
    return new Map([[path, String(value)]]);
  if (Array.isArray(value) && value.every((x) => typeof x !== "object"))
    return new Map([[path, value.join(between(path))]]);
  return new Map(
    Object.entries(value).flatMap(([key, item]) => [
      ...flatten(item, path ? `${path}.${key}` : key),
    ]),
  );
}

type Show = (value: string) => string;
/** Lists what was added, changed or removed, one line for each value. */
function compare(
  before: unknown,
  after: unknown,
  label: (key: string) => string,
  show: Show = text,
) {
  const [old, now] = [flatten(before), flatten(after)];
  return [...new Set([...now.keys(), ...old.keys()])].flatMap((key) => {
    const [was, is] = [old.get(key), now.get(key)];
    if (was === is) return [];
    const name = label(key);
    if (is === undefined) return [`- ${name}: removed, was ${show(was!)}`];
    if (was === undefined) return [`- ${name}: ${show(is)}`];
    return [`- ${name}`, `  - Before: ${show(was)}`, `  - Now: ${show(is)}`];
  });
}
const capital = (key: string) => key.charAt(0).toUpperCase() + key.slice(1);
const wording = (before?: object, after?: object) =>
  compare(before, after, (key) => `Wording ${code(key)}`, code);

const token = /^\s*(--[\w-]+): ([^;]+);.*$/gm;
// Files are read byte by byte, so text that is shown needs decoding.
const tokens = (bytes = "") =>
  Object.fromEntries(
    [...Buffer.from(bytes, "latin1").toString().matchAll(token)].map(
      ([, name, value]) => [name, value],
    ),
  );

export function handover(input: Handover): Issue[] {
  const { version, previous, source, tasks, before, after } = input;
  const link = (file: string) =>
    source
      ? `[${file}](${source}/blob/v${version}/${encodeURI(file)})`
      : code(file);
  const changed = (old: string | undefined, now: string | undefined) =>
    before.files[old ?? ""] !== after.files[now ?? ""];
  const fileLine = (file: string) =>
    !(file in after.files)
      ? `- ${code(file)}: removed`
      : `- ${link(file)}${file in before.files || !previous ? "" : " (new)"}`;

  // Names screens as people do, with the address only to find the drawing.
  const namesIn = (specs: Snapshot["specs"]) =>
    new Map(
      Object.entries(specs).flatMap(([screen, spec]) =>
        Object.entries(spec.cases).map(([key, { name }]) => [
          "/" + screen + (key === "initial" ? "" : "/" + key),
          `${spec.code} ${spec.name}: ${name}`,
        ]),
      ),
    );
  const named = (snapshot: Snapshot) => {
    const names = namesIn(snapshot.specs);
    return (path: string) => names.get(path) ?? path;
  };
  const [oldName, newName] = [named(before), named(after)];

  function screenSection(codeOf: string): string[] {
    const find = (specs: Snapshot["specs"]) =>
      Object.entries(specs).find(([, spec]) => spec.code === codeOf);
    const [oldScreen, old] = find(before.specs) ?? [];
    const [screen, now] = find(after.specs) ?? [];
    if (!now)
      return [
        `## ${codeOf} ${text(old!.name)}: removed`,
        "",
        "Take this screen out of the product.",
      ];

    const lines: string[] = [];
    const {
      cases: previousCases,
      copy: oldCopy,
      ...oldMeta
    }: Partial<Spec> = old ?? {};
    const oldCases: Record<string, Case> = previousCases ?? {};
    const { copy, ...others } = now;
    const { cases: _, ...meta } = others;
    const cases: Record<string, Case> = now.cases;
    const general = [
      ...compare(oldMeta, meta, capital),
      ...wording(oldCopy, copy),
    ];
    // Parts that several cases share belong to the closest screen above them.
    const own = (files: object, root?: string) =>
      Object.keys(files).filter(
        (file) =>
          root !== undefined &&
          file.startsWith(`src/pages/${root}/`) &&
          /\/_[^/]+$/.test(file) &&
          !/\/_spec\.ts$|\.stories\.ts$/.test(file) &&
          !Object.keys(after.specs).some(
            (x) =>
              x.startsWith(root + "/") && file.startsWith(`src/pages/${x}/`),
          ),
      );
    const within = (file: string, from = "", to = "") =>
      file.replace(`src/pages/${from}/`, `src/pages/${to}/`);
    for (const file of own(after.files, screen))
      if (changed(within(file, screen, oldScreen), file))
        general.push(`- Shared by its drawings: ${link(file)}`);
    for (const file of own(before.files, oldScreen))
      if (!(within(file, oldScreen, screen) in after.files))
        general.push(`- No longer shared by its drawings: ${code(file)}`);
    if (general.length) lines.push("", "### Every case", "", ...general);

    const drawing = (files: object, root: string | undefined, key: string) =>
      root === undefined
        ? undefined
        : drawingsOf(key === "initial" ? root : `${root}/${key}`)
            .map((file) => file.slice(1))
            .find((file) => file in files);
    for (const key of new Set([
      ...Object.keys(cases),
      ...Object.keys(oldCases),
    ])) {
      const [was, is] = [oldCases[key], cases[key]];
      if (!is) {
        lines.push("", `### ${text(was!.name)}: removed`);
        continue;
      }
      const {
        copy: wasCopy,
        annotations: wasNotes = [],
        ...wasRest
      } = was ?? {};
      const { copy: isCopy, annotations: notes = [], ...rest } = is;
      const items = [
        ...compare(wasRest, was ? rest : { ...rest, name: undefined }, capital),
        ...wording(wasCopy, isCopy),
      ];
      for (const no of new Set(
        [...notes, ...wasNotes].map((note) => note.no),
      )) {
        const [a, b] = [wasNotes, notes].map((list) => {
          const note = list.find((item) => item.no === no);
          if (!note) return undefined;
          const { no: _, ...others } = note;
          return others;
        });
        if (!b) items.push(`- Note ${no}: removed, was ${text(a!.title)}`);
        else items.push(...noteLines(no, a, b));
      }
      const [oldFile, file] = [
        drawing(before.files, oldScreen, key),
        drawing(after.files, screen, key),
      ];
      if (file && (!oldFile || changed(oldFile, file)))
        items.push(
          `- ${oldFile ? "Drawing changed" : "Drawing"}: ${link(file)}`,
        );
      if (!file && (oldFile || !was)) items.push("- Drawing: none yet");
      if (items.length)
        lines.push(
          "",
          `### ${text(is.name)}${old && !was ? " (new)" : ""}`,
          "",
          ...items,
        );
    }
    if (!lines.length) return [];
    const isNew = previous && !old ? " (new)" : "";
    return [`## ${now.code} ${text(now.name)}${isNew}`, ...lines];
  }
  function noteLines(no: string, a: object | undefined, b: object) {
    const label: Record<string, string> = { to: "leads to", target: "part" };
    const route = (
      value: { to?: string[] } | undefined,
      name: (x: string) => string,
    ) => (value?.to ? { ...value, to: value.to.map(name).join(", ") } : value);
    return compare(
      route(a, oldName),
      route(b, newName),
      (key) => `Note ${no}, ${label[key] ?? key}`,
    );
  }

  function sharedSection() {
    const css = "src/design/foundations/base.css";
    const [oldCss, newCss] = [before.files[css], after.files[css]];
    const values = [
      ...compare(tokens(oldCss), tokens(newCss), code, code),
      ...compare(before.viewports, after.viewports, (key) => "Screens, " + key),
    ];
    const places = compare(before.platforms, after.platforms, (key) =>
      key
        .split(".")
        .filter((x) => x !== "devices")
        .join(", "),
    );
    const bare = (text = "") => text.replace(token, "");
    const files = [
      ...new Set([...Object.keys(after.files), ...Object.keys(before.files)]),
    ]
      .filter(
        (file) =>
          file.startsWith("src/design/") &&
          !/\.(stories\.ts|mdx?)$/.test(file) &&
          !/foundations\/(viewports|tailwind)\.ts$/.test(file) &&
          changed(file, file) &&
          (file !== css || bare(oldCss) !== bare(newCss)),
      )
      .sort();
    const lines = [
      ...(places.length
        ? ["", "### Platforms and devices", "", ...places]
        : []),
      ...(values.length
        ? ["", "### Colors, sizes and type", "", ...values]
        : []),
      ...(files.length
        ? ["", "### Components and images", "", ...files.map(fileLine)]
        : []),
    ];
    return lines.length ? ["## Shared by every screen", ...lines] : [];
  }

  function flowSection(codeOf: string) {
    const find = (snapshot: Snapshot, name: (path: string) => string) => {
      const flow = Object.values(snapshot.flows).find((x) => x.code === codeOf);
      if (!flow) return undefined;
      const { steps, ...rest } = flow;
      return {
        ...rest,
        steps: Object.fromEntries(
          steps.map(({ no, page, to, ...step }) => [
            no,
            {
              ...step,
              ...(page && { page: name(page) }),
              ...(to && {
                next: to
                  .map((x) => x.no + (x.label ? ` (${x.label})` : ""))
                  .join(", "),
              }),
            },
          ]),
        ),
      };
    };
    const [was, is] = [find(before, oldName), find(after, newName)];
    if (!is) return [`## Workflow ${codeOf} ${text(was!.name)}: removed`];
    const lines = compare(was, is, (key) =>
      capital(key.replace(/^steps\./, "step ").replace(".", ", ")),
    );
    return lines.length
      ? [`## Workflow ${codeOf} ${text(is.name)}`, "", ...lines]
      : [];
  }

  const codes = (items: (Spec | Flow)[]) =>
    [...new Set(items.map((item) => item.code))].sort();
  const both = <T>(pick: (snapshot: Snapshot) => Record<string, T>) => [
    ...Object.values(pick(after)),
    ...Object.values(pick(before)),
  ];
  const join = (lines: string[]) => lines.join("\n");
  const shared = join(sharedSection());
  const flows = codes(both((x) => x.flows)).map((x) => join(flowSection(x)));
  const screens = codes(both((x) => x.specs)).map(
    (codeOf) => [codeOf, join(screenSection(codeOf))] as const,
  );
  const general = [shared, ...flows].filter(Boolean);
  const filled = screens.filter(([, section]) => section);
  if (!general.length && !filled.length) return [];

  const plan = source
    ? `[v${version}](${source}/releases/tag/v${version})`
    : `v${version}`;
  const intro = join([
    previous
      ? `The plan ${plan} is released. This lists everything that changed since v${previous}. What is not listed stays as it is.`
      : `The plan ${plan} is the first release.`,
    "",
    "- Wording is exact. Names, numbers and dates in it can be examples.",
    "- A linked drawing shows the look. Follow its layout with what this product already has.",
    "- Do not guess what is undecided. Ask here in a comment.",
    "- When an issue of an earlier plan is open, do that one first.",
    "- Close this issue with the pull request that implements it.",
  ]);
  const why = tasks.length
    ? join([
        "## Why",
        "",
        ...tasks.flatMap(({ code, title, description, questions = [] }) => [
          `- **${code}** ${text(title)}: ${text(description)}`,
          ...questions.map((question) => `  - Undecided: ${text(question.text)}`),
        ]),
      ])
    : "";

  // Splits only between lines, and repeats the heading where a section goes on.
  function pack(title: string, sections: string[]): Issue[] {
    const bodies = [intro];
    for (const section of sections.filter(Boolean)) {
      if (bodies.at(-1)!.length + section.length + 2 <= limit) {
        bodies[bodies.length - 1] += "\n\n" + section;
        continue;
      }
      const [heading = ""] = section.split("\n");
      bodies.push(intro + "\n");
      for (const line of section.split("\n")) {
        if (bodies.at(-1)!.length + line.length + 1 > limit)
          bodies.push(`${intro}\n\n${heading}, continued\n`);
        bodies[bodies.length - 1] += "\n" + line;
      }
    }
    return bodies
      .filter((body) => body.trim() !== intro)
      .map((body, index, all) => ({
        title:
          all.length > 1 ? `${title} (${index + 1} of ${all.length})` : title,
        body: body + "\n",
      }));
  }
  const title = `Apply plan v${version}`;
  if (previous)
    return pack(title, [why, ...general, ...filled.map(([, x]) => x)]);
  return [
    ...pack(`${title}: shared parts`, [why, ...general]),
    ...filled.flatMap(([codeOf, section]) => {
      const spec = Object.values(after.specs).find((x) => x.code === codeOf)!;
      return pack(`${title}: ${codeOf} ${spec.name}`, [section]);
    }),
  ];
}
