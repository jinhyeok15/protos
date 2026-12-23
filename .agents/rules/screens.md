# How are screens planned and drawn?

Each screen is a folder in `src/pages/`, and its path is the address. Files that start with `_` get no address.

- **Content and behavior:** `_spec.ts` holds the cases, wording and notes. `src/flows/` holds processes that span screens.
- **Appearance:** `index.astro` draws the initial case, and `submit/empty.astro` draws the case `submit/empty`. `_viewports.ts` sets the content width and the device a screen opens with. `src/design/` holds what screens share.
- **Where the product runs:** `src/platforms.ts` holds the platforms, each with its devices. It applies to both.

Keep content and appearance in their own files, so that a product can tell a change in behavior from a change in looks.

Change only the area that the request belongs to. Ask when a screen file has no case defined for it.

## Plan

- Name a screen by what it is, such as "Place search", and a case by its situation, such as "When nothing matches".
- Use the screen code you are given. Otherwise `pnpm new-page` continues the pattern of the same area, such as PLC-003 after PLC-002, or starts one from three letters. Say which code it got and never change it, because design files find their sheets by it.
- Write notes about behavior and conditions, not appearance. Never renumber them.
- Screens do nothing, so a product learns behavior only from notes. Give every part that people act on, such as a button, a field, tabs or a menu, a note on what acting on it does with a pointer and with the keyboard, and the state it leaves behind. A shared component says this in its description, and a note can point to it.
- Plan an exact detail, such as a time, a limit or a size, only when another value would make people understand or act differently, when several products must agree on it, or when it is a promise or a policy. Write what people notice, such as "about a second", and leave the exact value and its name in the code to the product. A promise or a policy, such as how long data is kept, gets its exact value. Say when a value belongs only to a demo, so that nobody reads it as the speed of the product.
- List every platform that has the screen in `platforms` of its `_spec.ts`. In a case or a note, set `platforms` and `sizes` only where they make a difference.
- Register a new platform in `src/platforms.ts` with at least one device. Ask which existing screens it needs, because they do not get it by themselves.

## Appearance

- Take wording from `copyOf` and styles from Tailwind classes. Register new values in `src/design/foundations/base.css` with their purpose.
- Keep a component's classes in one `tv()` definition that its `.astro` file and story share.
- Screens are only for looking at. Add the class `interactive` only when the request needs an element to work.
