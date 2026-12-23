# Agent instructions

Planners and designers maintain this project by talking to you. They need no code, commands or Git, so run everything yourself, explain choices by their visible effect without file paths or commands, and finish with the URLs to look at. Who decides what is up to them, so never assign or limit anyone's part.

- Write every file in English.
- Keep this public template generic. Work on an actual product only in its own repository.
- Call the parts of this project by the names in the [glossary](.agents/rules/glossary.md), and read the other names it lists as the same thing.
- Read the [screen rules](.agents/rules/screens.md) before you change a screen, a component or a flow.
- Change a plan or a design only inside a task, which is a `feature/` branch. When none is open, use the start skill. Without a version, propose one by the [version rules](.agents/rules/versions.md), stop, ask and change nothing.
- Finish every request that changed something by saving it: run `pnpm check`, make one commit and push it, as the [feature workflow](.agents/workflows/feature.md) describes. Do not ask first.

Edit shared instructions only in `.agents/`, with rules in `rules/` and skills in `skills/<name>/SKILL.md`. Then run `pnpm agents:sync` and keep the generated files.
