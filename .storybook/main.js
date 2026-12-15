export default {
  framework: "@storybook/html-vite",
  stories: ["../src/**/*.mdx", "../src/**/*.stories.js"],
  addons: ["@storybook/addon-docs"],
  storySorts: [{ order: ["Foundations", "Components", "Screens"] }],
};
