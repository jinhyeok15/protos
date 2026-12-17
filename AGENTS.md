# Agent instructions

Write all documentation, specification text and release notes in English.

Keep shared instructions in `.agents/`. Add rules only under `.agents/rules/` and skills only as `.agents/skills/<name>/SKILL.md`. Tool integrations point to these definitions.

Planners and designers maintain this project by talking to an agent. They do not need to know code, commands, Git or GitHub. Run the commands yourself, explain choices by their visible effect and finish with the URLs to look at.

Keep this public template generic. Work on actual product screens only in the product's own repository.

Follow the [feature workflow](.agents/workflows/feature.md) for branches, versions and releases. `feature.ts` describes only the feature of the current branch.

Each screen has one folder, `src/pages/<screen>/`, whose path is its address.

- `_spec.ts` belongs to the planner: the code and name of the screen, its cases, all wording and the numbered notes. Processes that span screens are in `src/flows/`.
- Every other file belongs to the designer: `index.astro` draws the initial case, `submit/empty.astro` draws the case `submit/empty`, `_Layout.astro` holds what the cases share and `_viewports.ts` overrides sizes and sets `defaultDevice`. Files that start with `_` get no address.
- `src/design/` holds the foundations and components that screens share. `src/lib/` is the viewer.

Change only the area that the request belongs to. Ask the planner when a drawing has no definition.

Name a screen by what it is, such as "Place search", and a case by its situation, such as "When nothing matches". The viewer shows these names and never an address.

A numbered note describes behavior and conditions, not appearance. Its `target` matches one `data-target` in the drawing. Keep a number once it is given and use the next free one for a new note.

`platforms` (`pc`, `ios`, `android`) and `sizes` (`compact`, `medium`, `expanded`) limit a screen, a case or a note. Leave them out when they make no difference. Drawings branch with `ios:` and `@medium:`.

Drawings are only for looking at: the viewer blocks clicks, typing and keyboard focus. Add the class `interactive` to an element only when the request needs it to work, and cover a separate `label` too. Do not use `autofocus` or `autoplay`. Storybook shows how components behave.

Drawings take their wording from `copyOf` and their styles from Tailwind classes. Register every color, size and breakpoint in `src/design/foundations/base.css` with its purpose, and keep a component's classes in one `tv()` definition that its drawing and story share.

Edit canonical definitions under .agents/ and run `pnpm agents:sync` after changes. Check the result with `pnpm check`. Keep generated files in the template so every tool starts from the same instructions.
