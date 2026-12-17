# Agent instructions

Write all documentation, specification text and release notes in English.

Keep shared instructions in `.agents/`. Add rules only under `.agents/rules/` and skills only as `.agents/skills/<name>/SKILL.md`. Tool integrations point to these definitions.

The planner decides page scope and behavior. Ask for approval before implementing a page or expanding its approved scope. Present unresolved choices with their effects.

Keep this public template generic. Work on actual product screens only in the product's own repository.

The planner works mainly through agents. Run the commands yourself, explain choices by their visible effect and finish with the URLs to review.

Follow the [page workflow](.agents/workflows/page.md) for proposals, implementation, review and handoff. Read the screen's page.md before changing it. Keep approved decisions there.

Planners own `spec/`: the cases, their expected outcomes, all wording and, when a screen is limited to certain devices, `devices` in `spec/<screen>/spec.ts`. Designers own `design/`: foundations, components, screen sizes and the drawing of each case. A screen's own `viewports.ts` overrides sizes and sets `defaultDevice`, the device it opens with. Change only the area that the request belongs to. Drawings take their wording from the `copy` prop and their styles from Tailwind classes. Register every color, size and container breakpoint in `design/foundations/base.css` with its purpose, and keep a component's classes in one `tv()` definition that its drawing and story share. Run `pnpm confirm-design <screen> [case ...]` only after the designer confirms the drawings. Ask the planner when a drawing has no definition.

Edit canonical definitions under .agents/ and run `pnpm agents:sync` after changes. Check the result with `pnpm check`. Keep generated files in the template so every tool starts from the same instructions.
