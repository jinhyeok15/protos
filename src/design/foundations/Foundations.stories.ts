import type { Meta, StoryObj } from "@storybook/html-vite";
import css from "./base.css?raw";
import viewports from "./viewports.ts";
import platforms from "../../platforms.ts";
import {
  describeViewport,
  deviceDetail,
  devicesOf,
  readSizes,
} from "../../lib/viewport.ts";

const tokens = [
  ...css.matchAll(/(--[\w-]+): ([^;]+); \/\* (\w+): (.+?) \*\//g),
].map(([, name = "", value = "", group = "", purpose = ""]) => ({
  name,
  value,
  group,
  purpose,
}));

const typeface = (name: string) =>
  `font-family:var(--font-sans);font-size:var(${name});line-height:var(${name}--line-height);letter-spacing:var(${name}--letter-spacing);font-weight:var(${name}--font-weight)`;
const samples = {
  Color: (name: string) =>
    `width:72px;height:48px;border-radius:8px;border:1px solid #0002;background:var(${name})`,
  Spacing: (name: string) => `width:var(${name});height:24px;background:var(--color-brand)`,
  Corner: (name: string) =>
    `width:72px;height:72px;border:2px solid var(--color-brand);border-radius:var(${name})`,
  Typography: typeface,
  Typeface: (name: string) => `font-family:var(${name})`,
  Weight: (name: string) => `font-weight:var(${name})`,
};

const show = (
  groups: (keyof typeof samples)[],
  description: string,
): StoryObj => ({
  render() {
    const list = document.createElement("div");
    list.style.cssText = "display:grid;gap:20px";
    for (const { name, value, purpose, group } of groups.flatMap((group) =>
      tokens
        .filter((token) => token.group === group)
        .map((token) => ({ ...token, group })),
    )) {
      const row = document.createElement("div");
      row.style.cssText =
        "display:grid;grid-template-columns:160px 1fr;gap:20px;align-items:center";
      const sample = document.createElement("div");
      sample.style.cssText = samples[group](name);
      if (["Typography", "Typeface", "Weight"].includes(group))
        sample.textContent = "Find a place";
      const text = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = name;
      const detail = document.createElement("div");
      detail.textContent = `${value} · ${purpose}`;
      detail.style.cssText = "color:var(--color-muted);font-size:14px";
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
} satisfies Meta;
export const Colors = show(["Color"], "Choose a color by its purpose.");
export const Spacing = show(["Spacing"], "The bar shows the actual distance.");
export const Corners = show(["Corner"], "The outline shows the actual curve.");
export const Typography = show(
  ["Typography", "Typeface", "Weight"],
  "Size, line height, weight and typeface.",
);
export const ScreenSizes: StoryObj = {
  name: "Screen sizes",
  render() {
    const list = document.createElement("dl");
    list.style.cssText =
      "display:grid;grid-template-columns:max-content 1fr;gap:8px 24px;margin:0";
    for (const [term, value] of [
      ...describeViewport(viewports, readSizes(css)),
      ["Devices", Object.values(devicesOf(platforms)).map(deviceDetail).join(" · ")],
    ] as [string, string][]) {
      const dt = document.createElement("dt");
      dt.textContent = term;
      dt.style.color = "var(--color-muted)";
      const dd = document.createElement("dd");
      dd.textContent = value;
      dd.style.margin = "0";
      list.append(dt, dd);
    }
    return list;
  },
  parameters: {
    docs: {
      description: {
        story: "The product default. A screen can override single values.",
      },
    },
  },
};
