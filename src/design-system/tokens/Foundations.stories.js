import css from "./base.css?raw";

const tokens = [
  ...css.matchAll(/(--[\w-]+): ([^;]+); \/\* (\w+): (.+?) \*\//g),
].map(([, name, value, group, purpose]) => ({ name, value, group, purpose }));

const samples = {
  Color: (name) =>
    `width:72px;height:48px;border-radius:8px;border:1px solid #0002;background:var(${name})`,
  Spacing: (name) => `width:var(${name});height:24px;background:var(--brand)`,
  Corner: (name) =>
    `width:72px;height:72px;border:2px solid var(--brand);border-radius:var(${name})`,
  Typography: (name) => `font:var(${name})`,
};

const show = (group, description) => ({
  render() {
    const list = document.createElement("div");
    list.style.cssText = "display:grid;gap:20px";
    for (const { name, value, purpose } of tokens.filter(
      (token) => token.group === group,
    )) {
      const row = document.createElement("div");
      row.style.cssText =
        "display:grid;grid-template-columns:160px 1fr;gap:20px;align-items:center";
      const sample = document.createElement("div");
      sample.style.cssText = samples[group](name);
      if (group === "Typography") sample.textContent = "Find a place";
      const text = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = name;
      const detail = document.createElement("div");
      detail.textContent = `${value} · ${purpose}`;
      detail.style.cssText = "color:var(--muted);font-size:14px";
      text.append(title, detail);
      row.append(sample, text);
      list.append(row);
    }
    return list;
  },
  parameters: { docs: { description: { story: description } } },
});

export default {
  title: "Foundations/Tokens",
  tags: ["!autodocs"],
  parameters: {
    controls: { disable: true },
    docs: { canvas: { sourceState: "none" } },
  },
};
export const Colors = show("Color", "Choose a color by its purpose.");
export const Spacing = show("Spacing", "The bar shows the actual distance.");
export const Corners = show("Corner", "The outline shows the actual curve.");
export const Typography = show("Typography", "Size, line height and typeface.");
