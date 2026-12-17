# How does a task become a release?

Planners and designers speak of versions, tasks, saving and the final release. They do not know GitHub. Do the work below for them and answer in their words.

| They say | It means |
| --- | --- |
| Version | The GitHub release `v<version>` that the task goes into |
| Task | One branch `feature/<code>-<name>` from `main`, described in `feature.ts` |
| Saved | One commit for one request, pushed at once |
| Move to another task | Save, then open the other branch |
| Final release | Every task of the version merged into `main`, a tag and a GitHub release |
| Download | The zip file that GitHub adds to the release |

`pnpm tasks` lists the tasks in progress, the open one, what is not saved and the next free code. Run `git fetch --prune --tags` first.

## Rules

- **Version:** three numbers. Read `1.1` as `1.1.0`. A released version is closed, so ask for the next one.
- **Task code:** use the one the user gives. Otherwise take the next free code. Tell them and never change it.
- **`feature.ts`:** it describes only this task. Lasting rules belong in `_spec.ts`, because the next task replaces this file. List undecided points in `questions`.
- **Saving:** one request makes one commit, however many files it changed. Write the message as `<code> <what changed>`. A request that only asks something makes none.
- **When saving online fails:** keep the commit, say that the work is on this computer but not online yet, and say what is needed, such as signing in. Push it together with the next request. When no online storage is connected, say so once.
- Never force a push, rewrite what is already online or change `main` outside a release.

Skills do the rest: start opens a task, switch shows and changes the open task, release publishes a version.

## How does a product's agent read the plan?

- **One task:** read `feature.ts` on its branch for the reason, then compare the branch with `main`. Changes in `_spec.ts` are changes in behavior and wording. Changes in `.astro` files are changes in the drawing.
- **One release:** compare its tag with the last version that the product has. `git log --first-parent` lists its tasks, one merge commit each.

Open a numbered note at `/<screen>/<case>/<no>`. Add `?device=<key>` to choose a device and `&full-screen` to see only the drawing. Never guess an answer to `questions`.
