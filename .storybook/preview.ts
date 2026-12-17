import type { Preview } from "@storybook/html-vite";
import "../src/design/foundations/base.css";
import viewports from "../src/design/foundations/viewports.ts";

const options = Object.fromEntries(
  Object.entries(viewports.devices).map(([key, { name, width, height }]) => [
    key,
    { name, styles: { width: width + "px", height: height + "px" } },
  ]),
);
export default {
  tags: ["autodocs"],
  parameters: { viewport: { options } },
  // Container units and queries resolve here as they do in the case viewer.
  decorators: [
    (story) => {
      const container = document.createElement("div");
      container.style.containerType = "inline-size";
      container.append(story());
      return container;
    },
  ],
} satisfies Preview;
