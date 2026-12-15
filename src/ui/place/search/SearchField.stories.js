import "../../../design-system/components/button.css";
import "../../../design-system/components/input.css";
import "./search-field.css";
import { connectSearchField } from "./search-field.js";

const story = (description, args) => ({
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
    root.className = "search-field";
    root.innerHTML = `<input class="input" aria-label="Place" placeholder="Park, trail or garden" autocomplete="off" />
<button type="button" class="button button-primary" data-search>Search</button>
<button type="button" class="button button-secondary" data-clear>Clear search</button>`;
    root.querySelector("input").value = value;
    connectSearchField(root);
    return root;
  },
};
export const Empty = story(
  "The initial state. Search is disabled and Clear search is hidden.",
);
export const Filled = story(
  "Search is enabled and Clear search is available.",
  { value: "park" },
);
