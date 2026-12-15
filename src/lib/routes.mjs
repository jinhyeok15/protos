export function routes(layouts, previews) {
  const found = new Map();
  for (const [file, page] of Object.entries(previews).sort(([a], [b]) =>
    a.localeCompare(b),
  )) {
    const parts = file
      .replace(/^\.\.\/ui\//, "")
      .split("/")
      .slice(0, -1);
    const boundary = parts.indexOf("cases");
    const screen = parts
      .slice(0, boundary < 0 ? parts.length : boundary)
      .join("/");
    const steps = boundary < 0 ? [] : parts.slice(boundary + 1);
    const variant = steps.indexOf("variants");
    const actions = variant < 0 ? steps : steps.slice(0, variant);
    const suffix = variant < 0 ? [] : steps.slice(variant + 1);
    const root = "../ui/" + screen;
    const Layout = layouts[root + "/Layout.astro"];
    if (!screen || !Layout || !previews[root + "/Preview.astro"])
      throw Error("Missing screen layout or initial preview for " + file);
    if (
      parts.some((p) => !/^[_a-z0-9-]+$/.test(p)) ||
      steps.includes("cases") ||
      (boundary >= 0 && !actions.length) ||
      (variant >= 0 &&
        (!suffix.length || suffix.length > 2 || suffix.includes("variants")))
    )
      throw Error("Invalid path " + file);
    let spec;
    if (actions.length) {
      const base = root + "/cases/" + actions.join("/");
      spec = previews[base + "/Preview.astro"]?.spec;
      if (!spec) throw Error("Missing preview or spec at " + base);
      for (const field of ["description", "usecase"]) {
        if (typeof spec?.[field] !== "string" || !spec[field].trim())
          throw Error("Invalid " + field + " in " + base);
      }
    }
    if (page.spec && page.spec !== spec)
      throw Error("Only a case preview can export spec: " + file);
    const path = [screen, ...actions, ...suffix].join("/");
    if (found.has(path)) throw Error("Duplicate URL /" + path);
    found.set(path, {
      path,
      screen,
      title: [...actions, ...suffix].join(" / ") || "Initial screen",
      Layout,
      Preview: page.default,
      spec,
    });
  }
  for (const key of Object.keys(layouts))
    if (!previews[key.replace("/Layout.astro", "/Preview.astro")])
      throw Error("Orphan layout " + key);
  return [...found.values()].sort(
    (a, b) => a.screen.localeCompare(b.screen) || a.path.localeCompare(b.path),
  );
}
