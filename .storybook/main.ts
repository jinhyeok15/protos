import type { StorybookConfig } from "@storybook/html-vite";

export default {
  framework: "@storybook/html-vite",
  stories: ["../design/**/*.mdx", "../design/**/*.stories.ts"],
  addons: ["@storybook/addon-docs"],
  storySorts: [{ order: ["Foundations", "Components", "Screens"] }],
} satisfies StorybookConfig;
