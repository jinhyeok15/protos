import { createHash } from "node:crypto";
import type { Definition, Page, Spec, Status, Viewport } from "./types.ts";

const segment = /^[a-z0-9][a-z0-9_-]*$/;
const reserved = ["cases", "variants"];
export const isPath = (path: string) =>
  path.split("/").every((s) => segment.test(s) && !reserved.includes(s));

export const screenOf = (file: string) =>
  file.replace(/^\/(spec|design\/screens)\//, "").replace(/\/[^/]+$/, "");

// Joins everything the planner defines for one state.
export function define(spec: Spec, name: string): Definition {
  const state: Partial<Definition> | undefined = name
    ? spec.cases?.[name]
    : spec.initial;
  const { description, usecase, copy } = state ?? {};
  return {
    devices: spec.devices,
    description,
    usecase,
    copy: { ...spec.copy, ...copy },
  };
}

export const revision = (definition: Definition) =>
  createHash("sha256")
    .update(JSON.stringify(definition))
    .digest("hex")
    .slice(0, 12);

// The planner limits the devices and the designer picks the default among them.
function limit(viewport: Viewport, allowed: string[] | undefined, file: string) {
  const { devices, defaultDevice } = viewport;
  const unknown = [...(allowed ?? []), defaultDevice ?? []]
    .flat()
    .filter((name) => !(name in devices));
  if (unknown.length || allowed?.length === 0)
    throw Error(`Unknown or missing device in ${file}: ${unknown.join(", ")}`);
  if (!allowed) return viewport;
  return {
    ...viewport,
    devices: Object.fromEntries(
      Object.entries(devices).filter(([name]) => allowed.includes(name)),
    ),
    defaultDevice:
      defaultDevice && allowed.includes(defaultDevice)
        ? defaultDevice
        : allowed[0]!,
  };
}

type Files<T> = Record<string, T>;
export interface Sources {
  specs: Files<Spec>;
  layouts?: Files<Page["Layout"]>;
  previews?: Files<Page["Preview"]>;
  viewports?: Files<Partial<Viewport>>;
  confirmations?: Files<Record<string, string>>;
  defaults: Viewport;
}

// Definitions decide which pages exist. Drawings are matched to them by path.
export function routes({
  specs,
  layouts = {},
  previews = {},
  viewports = {},
  confirmations = {},
  defaults,
}: Sources): Page[] {
  const found = new Map<string, Page>();
  const drawn = new Set<string>();
  const add = (item: Page) => {
    if (found.has(item.path)) throw Error("Duplicate URL /" + item.path);
    found.set(item.path, item);
  };
  for (const [file, spec] of Object.entries(specs)) {
    const screen = screenOf(file);
    if (!isPath(screen)) throw Error("Invalid path " + file);
    const root = "/design/screens/" + screen;
    const Layout = layouts[root + "/Layout.astro"];
    const viewport = limit(
      { ...defaults, ...viewports[root + "/viewports.ts"] },
      spec.devices,
      file,
    );
    const confirmed = confirmations[root + "/confirmed.json"] ?? {};
    for (const name of ["", ...Object.keys(spec.cases ?? {})]) {
      if (name && (!isPath(name) || name === "initial"))
        throw Error(`Invalid case "${name}" in ${file}`);
      const definition = define(spec, name);
      for (const field of name ? (["description", "usecase"] as const) : [])
        if (!definition[field]?.trim())
          throw Error(`Missing ${field} for "${name}" in ${file}`);
      for (const [key, text] of Object.entries(definition.copy))
        if (!text?.trim())
          throw Error(`Missing copy "${key}" for "${name}" in ${file}`);
      const base = name ? `${root}/cases/${name}` : root;
      const main = base + "/Preview.astro";
      const path = name ? `${screen}/${name}` : screen;
      const status: Status = !Layout || !previews[main]
        ? "needed"
        : confirmed[name || "initial"] === revision(definition)
          ? "ready"
          : "review";
      const item = { screen, definition, viewport, Layout, status };
      drawn.add(main);
      add({ ...item, path, Preview: previews[main] });
      for (const variant of Object.keys(previews)
        .filter((x) => x.startsWith(base + "/variants/"))
        .sort()) {
        const suffix = variant
          .slice((base + "/variants/").length)
          .replace(/\/?Preview\.astro$/, "");
        if (!isPath(suffix) || suffix.split("/").length > 2)
          throw Error("Invalid path " + variant);
        drawn.add(variant);
        add({ ...item, path: `${path}/${suffix}`, Preview: previews[variant] });
      }
    }
  }
  const defined = new Set(Object.keys(specs).map(screenOf));
  const orphans = [
    ...Object.keys(previews).filter((file) => !drawn.has(file)),
    ...Object.keys(layouts).filter((file) => !defined.has(screenOf(file))),
  ];
  if (orphans.length)
    throw Error("Design without a definition: " + orphans.join(", "));
  return [...found.values()];
}
