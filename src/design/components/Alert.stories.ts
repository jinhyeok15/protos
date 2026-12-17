import type { Meta, StoryObj } from "@storybook/html-vite";
import type { VariantProps } from "tailwind-variants/lite";
import { alertVariants } from "./alert.ts";
import { svg } from "./icons.ts";

interface Args {
  message: string;
  severity: VariantProps<typeof alertVariants>["severity"];
}

const story = (
  description: string,
  args?: Partial<Args>,
): StoryObj<Args> => ({
  args,
  parameters: { docs: { description: { story: description } } },
});

export default {
  title: "Components/Alert",
  parameters: {
    docs: {
      description: {
        component:
          "A message about what just happened or needs attention. Keep it to one or two sentences.",
      },
    },
  },
  argTypes: {
    message: { control: "text", description: "The visible text." },
    severity: {
      control: "select",
      options: Object.keys(alertVariants.variants.severity),
      description: "The kind of message.",
    },
  },
  args: { message: "Results may be out of date.", severity: "info" },
  render({ message, severity }) {
    const alert = document.createElement("div");
    alert.setAttribute("role", severity === "error" ? "alert" : "status");
    alert.className = alertVariants({ severity });
    alert.innerHTML = svg("info") + "<p></p>";
    alert.querySelector("p")!.textContent = message;
    return alert;
  },
} satisfies Meta<Args>;
export const Info = story(
  "Use for background information.",
);
export const Success = story(
  "Use after an action is complete.",
  { message: "Saved to your places.", severity: "success" },
);
export const Warning = story(
  "Use when the visitor should know something before going on.",
  { message: "Closed today.", severity: "warning" },
);
export const Error = story(
  "Use when something failed. Say what to do next.",
  { message: "The search did not work. Try again.", severity: "error" },
);
