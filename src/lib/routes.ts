import type {
  Conditions,
  Devices,
  Flow,
  Page,
  Size,
  Spec,
  Viewport,
} from "./types.ts";
import { sizeOf } from "./viewport.ts";

const segment = /^[a-z0-9][a-z0-9_-]*$/;
const number = /^\d+(-\d+)*$/;
// A segment made of numbers is the address of an annotation.
export const isPath = (path: string) =>
  path.split("/").every((s) => segment.test(s) && !number.test(s));

export const screenOf = (file: string) =>
  file.replace(/^\/src\/pages\//, "").replace(/\/[^/]+$/, "");

/** The files that may draw a page. */
export const drawingsOf = (path: string) => [
  `/src/pages/${path}.astro`,
  `/src/pages/${path}/index.astro`,
];

// Joins everything that is defined for one case.
export function define(spec: Spec, name: string): Page["definition"] {
  const definition = spec.cases[name]!;
  return {
    ...definition,
    platforms: definition.platforms ?? spec.platforms,
    sizes: definition.sizes ?? spec.sizes,
    copy: { ...spec.copy, ...definition.copy },
  };
}

type Files<T> = Record<string, T>;
export interface Sources {
  specs: Files<Spec>;
  /** Every page file, whether or not a definition exists for it. */
  drawings?: string[];
  viewports?: Files<Partial<Viewport>>;
  flows?: Files<Flow>;
  devices: Devices;
  defaults: Viewport;
  sizes: Record<Size, number>;
}

// Definitions decide which pages exist. Drawings are matched to them by path.
export function routes({
  specs,
  drawings = [],
  viewports = {},
  flows = {},
  devices: registered,
  defaults,
  sizes,
}: Sources): Page[] {
  const found = new Map<string, Page>();
  const codes = new Map<string, string>();
  const matched = new Set<string>();
  const unique = (code: string, file: string) => {
    if (!code.trim()) throw Error("Missing code in " + file);
    if (codes.has(code))
      throw Error(`Duplicate code ${code} in ${codes.get(code)} and ${file}`);
    codes.set(code, file);
  };
  const add = (page: Page) => {
    if (found.has(page.path)) throw Error("Duplicate URL /" + page.path);
    found.set(page.path, page);
  };
  // Keeps the devices on which the content appears and picks the one to open with.
  const limit = (viewport: Viewport, conditions: Conditions[], place: string) => {
    const devices = Object.fromEntries(
      Object.entries(registered).filter(([, { platform, width }]) =>
        conditions.every(
          (x) =>
            (x.platforms?.includes(platform) ?? true) &&
            (x.sizes?.includes(sizeOf(width, sizes)) ?? true),
        ),
      ),
    );
    const names = Object.keys(devices);
    if (!names.length) throw Error("No device can show " + place);
    // A window can have any size, so it needs devices of every size to remain.
    const classes = (x: Devices) =>
      new Set(Object.values(x).map(({ width }) => sizeOf(width, sizes))).size;
    const all = classes(devices) === classes(registered);
    const { defaultDevice } = viewport;
    const opens = defaultDevice !== null && defaultDevice in devices;
    return { all, devices, defaultDevice: opens ? defaultDevice : null };
  };

  const ordered = Object.entries(specs).sort(([, a], [, b]) =>
    a.code.localeCompare(b.code),
  );
  for (const [file, spec] of ordered) {
    const screen = screenOf(file);
    if (!isPath(screen)) throw Error("Invalid path " + file);
    unique(spec.code, file);
    const viewport = {
      ...defaults,
      ...viewports[`/src/pages/${screen}/_viewports.ts`],
    };
    if (viewport.defaultDevice && !(viewport.defaultDevice in registered))
      throw Error(`Unknown device "${viewport.defaultDevice}" for ${screen}`);
    for (const name of Object.keys(spec.cases)) {
      const place = `"${name}" in ${file}`;
      if (!isPath(name)) throw Error("Invalid case " + place);
      const definition = define(spec, name);
      const { annotations = [], copy } = definition;
      for (const [key, text] of Object.entries({
        name: definition.name,
        description: definition.description,
        ...copy,
      }))
        if (!text?.trim()) throw Error(`Missing ${key} for ${place}`);
      const base = name === "initial" ? screen : `${screen}/${name}`;
      const files = drawingsOf(base).filter((x) => drawings.includes(x));
      if (files.length > 1) throw Error("Drawn twice: " + files.join(", "));
      files.forEach((x) => matched.add(x));
      const common = {
        screen,
        base,
        spec,
        definition,
        drawn: files.length > 0,
      };
      const page = (path: string, conditions: Conditions[], free: boolean) => {
        const { all, devices, defaultDevice } = limit(viewport, conditions, place);
        const fitWindow = free && all;
        const first = fitWindow ? null : Object.keys(devices)[0]!;
        return {
          ...common,
          path,
          fitWindow,
          devices,
          viewport: { ...viewport, defaultDevice: defaultDevice ?? first },
        } satisfies Page;
      };
      add(page(base, [definition], !annotations.some((x) => x.platforms)));
      const used = new Set<string>();
      for (const annotation of annotations) {
        const { no } = annotation;
        if (!number.test(no) || used.has(no))
          throw Error(`Invalid or repeated number "${no}" for ${place}`);
        used.add(no);
        add({
          ...page(`${base}/${no}`, [definition, annotation], true),
          annotation,
        });
      }
    }
  }

  const orphans = drawings.filter((file) => !matched.has(file));
  if (orphans.length)
    throw Error("Design without a definition: " + orphans.join(", "));

  const exists = (path: string, place: string) => {
    const page = found.get(path.slice(1));
    if (!page || page.annotation) throw Error(`Unknown screen ${path} in ${place}`);
  };
  for (const { annotation, path } of found.values())
    annotation?.to?.forEach((target) => exists(target, "/" + path));
  for (const [file, flow] of Object.entries(flows)) {
    unique(flow.code, file);
    const steps = flow.steps.map((step) => step.no);
    for (const { no, page, to = [] } of flow.steps) {
      if (!number.test(no) || steps.indexOf(no) !== steps.lastIndexOf(no))
        throw Error(`Invalid or repeated number "${no}" in ${file}`);
      if (page) exists(page, file);
      for (const next of to)
        if (!steps.includes(next.no))
          throw Error(`Unknown step "${next.no}" in ${file}`);
    }
  }
  return [...found.values()];
}
