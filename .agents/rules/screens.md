# How are screens planned and drawn?

Each screen is a folder in `src/pages/`, and its path is the address. Files that start with `_` get no address.

- **Content and behavior:** `_spec.ts` holds the cases, wording and numbered notes. `src/flows/` holds processes that span screens.
- **Appearance:** `index.astro` draws the initial case, and `submit/empty.astro` draws the case `submit/empty`. `_viewports.ts` sets the content width and the device a screen opens with. `src/design/` holds what screens share.
- **Where the product runs:** `src/platforms.ts` holds the platforms, each with its devices. It applies to both.

Keep content and appearance in their own files, so that a product can tell a change in behavior from a change in looks.

Change only the area that the request belongs to. Ask when a drawing has no definition.

## Plan

- Name a screen by what it is, such as "Place search", and a case by its situation, such as "When nothing matches".
- Use the screen code you are given. Otherwise `pnpm new-page` continues the pattern of the same area, such as PLC-003 after PLC-002, or starts one from three letters. Say which code it got and never change it, because design files find their sheets by it.
- Write notes about behavior and conditions, not appearance. Never renumber them.
- List every platform that has the screen in `platforms` of its `_spec.ts`. In a case or a note, set `platforms` and `sizes` only where they make a difference.
- Register a new platform in `src/platforms.ts` with at least one device. Ask which existing screens it needs, because they do not get it by themselves.

## Drawing

- Take wording from `copyOf` and styles from Tailwind classes. Register new values in `src/design/foundations/base.css` with their purpose.
- Keep a component's classes in one `tv()` definition that its drawing and story share.
- Drawings are only for looking at. Add the class `interactive` only when the request needs an element to work.
