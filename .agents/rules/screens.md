# How are screens planned and drawn?

Each screen is a folder in `src/pages/`, and its path is the address. Files that start with `_` get no address.

- **Planner:** `_spec.ts` holds the cases, wording and numbered notes. `src/flows/` holds processes that span screens.
- **Designer:** `index.astro` draws the initial case, and `submit/empty.astro` draws the case `submit/empty`. `_viewports.ts` sets devices. `src/design/` holds what screens share.

Change only the area that the request belongs to. Ask the planner when a drawing has no definition.

## Plan

- Name a screen by what it is, such as "Place search", and a case by its situation, such as "When nothing matches".
- Use the screen code the planner gives. Otherwise `pnpm new-page` continues the pattern of the same area, such as PLC-003 after PLC-002, or starts one from three letters. Tell the planner the code and never change it, because design files find their sheets by it.
- Write notes about behavior and conditions, not appearance. Never renumber them.
- Set `platforms` and `sizes` only where they make a difference.

## Drawing

- Take wording from `copyOf` and styles from Tailwind classes. Register new values in `src/design/foundations/base.css` with their purpose.
- Keep a component's classes in one `tv()` definition that its drawing and story share.
- Drawings are only for looking at. Add the class `interactive` only when the request needs an element to work.
