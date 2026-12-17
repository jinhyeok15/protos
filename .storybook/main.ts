import tailwindcss from "@tailwindcss/vite";
import type { StorybookConfig } from "@storybook/html-vite";

export default {
  framework: "@storybook/html-vite",
  stories: [
    "../src/design/**/*.mdx",
    "../src/design/**/*.stories.ts",
    "../src/pages/**/_*.stories.ts",
  ],
  addons: ["@storybook/addon-docs"],
  viteFinal: (config) => ({
    ...config,
    plugins: [...(config.plugins ?? []), tailwindcss()],
  }),
  storySorts: [{ order: ["Foundations", "Components", "Screens"] }],
} satisfies StorybookConfig;
