# Agent instructions

Write all documentation, specification text and release notes in English.

Keep shared instructions in `.agents/`. Add rules only under `.agents/rules/` and skills only as `.agents/skills/<name>/SKILL.md`. Tool integrations point to these definitions.

The planner decides page scope and behavior. Ask for approval before implementing a page or expanding its approved scope. Present unresolved choices with their effects.

Keep this public template generic. Work on actual product screens only in the product's own repository.

The planner works mainly through agents. Run the commands yourself, explain choices by their visible effect and finish with the URLs to review.

Follow the [page workflow](.agents/workflows/page.md) for proposals, implementation, review and handoff. Read the screen's page.md before changing it. Keep approved decisions there and case behavior in the `spec` export of each case preview.

Edit canonical definitions under .agents/ and run `pnpm agents:sync` after changes. Check the result with `pnpm check`. Keep generated files in the template so every tool starts from the same instructions.
