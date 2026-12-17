import type { Meta, StoryObj } from "@storybook/html-vite";
import { buttonVariants } from "./button.ts";
import { dialogVariants } from "./dialog.ts";

interface Args {
  title: string;
  description: string;
}

const story = (
  description: string,
  args?: Partial<Args>,
): StoryObj<Args> => ({
  args,
  parameters: { docs: { description: { story: description } } },
});

export default {
  title: "Components/Dialog",
  parameters: {
    docs: {
      description: {
        component:
          "Asks for a decision before the visitor goes on. Use it sparingly and always offer a way out.",
      },
    },
  },
  argTypes: {
    title: { control: "text", description: "The question or request." },
    description: { control: "text", description: "Why it matters." },
  },
  args: {
    title: "Use your location?",
    description: "See the places closest to you first.",
  },
  render({ title, description }) {
    const classes = dialogVariants();
    const root = document.createElement("div");
    root.className = "relative h-80";
    root.innerHTML = `<div class="${classes.overlay()}"><div role="dialog" class="${classes.content()}">
<h2 class="${classes.title()}"></h2><p class="${classes.description()}"></p>
<div class="${classes.actions()}"><button type="button" class="${buttonVariants()}">Allow</button><button type="button" class="${buttonVariants({ variant: "secondary" })}">Not now</button></div></div></div>`;
    root.querySelector("h2")!.textContent = title;
    root.querySelector("p")!.textContent = description;
    root.querySelector("[role=dialog]")!.setAttribute("aria-label", title);
    return root;
  },
} satisfies Meta<Args>;
export const Default = story(
  "The main action comes first, followed by the way out.",
);
