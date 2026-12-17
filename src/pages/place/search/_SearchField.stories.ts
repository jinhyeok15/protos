import type { Meta, StoryObj } from "@storybook/html-vite";
import { buttonVariants } from "../../../design/components/button.ts";
import { inputVariants } from "../../../design/components/input.ts";
import spec from "./_spec.ts";
import { connectSearchField } from "./_search-field.ts";

const { copy } = spec;

interface Args {
  value: string;
}

const story = (
  description: string,
  args?: Partial<Args>,
): StoryObj<Args> => ({
  args,
  parameters: { docs: { description: { story: description } } },
});

export default {
  title: "Screens/place/search/Search field",
  parameters: {
    docs: {
      description: {
        component: `A text field with its search and clear actions. Used only on the place search screen.

- Typing enables Search and shows Clear search.
- Spaces alone do not enable Search.
- Clear search empties the field, returns focus to it, disables Search and hides itself.`,
      },
    },
  },
  argTypes: { value: { control: "text", description: "The entered text." } },
  args: { value: "" },
  render({ value }) {
    const root = document.createElement("div");
    root.className = "flex flex-wrap gap-2";
    root.innerHTML = `<input class="${inputVariants({ class: "w-40 grow" })}" aria-label="${copy.label}" placeholder="${copy.placeholder}" autocomplete="off" />
<button type="button" class="${buttonVariants()}" data-search>${copy.search}</button>
<button type="button" class="${buttonVariants({ variant: "secondary", class: "w-full" })}" data-clear>${copy.clear}</button>`;
    root.querySelector("input")!.value = value;
    connectSearchField(root);
    return root;
  },
} satisfies Meta<Args>;
export const Empty = story(
  "The initial state. Search is disabled and Clear search is hidden.",
);
export const Filled = story(
  "Search is enabled and Clear search is available.",
  { value: "park" },
);
