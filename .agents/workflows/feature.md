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
| Development version | A release such as `1.0.0-dev.1`, marked as a pre-release, that may leave questions open |
| Final version | A release such as `1.0.0` that may go to real users |
| Hand over to the product | Issues in the product's repository that list what changed |

`pnpm tasks` lists the tasks in progress, the open one, what is not saved and the next free code. Run `git fetch --prune --tags` first.

## Rules

- **Version:** the [version rules](../rules/versions.md) decide the number. Read `1.1` as `1.1.0`. A released version is closed, so propose the next one.
- **Task code:** use the one the user gives. Otherwise take the next free code. Tell them and never change it.
- **`feature.ts`:** it describes only this task. Lasting rules belong in `_spec.ts`, because the next task replaces this file. List undecided points in `questions`, each with the final version that needs the answer in `before`.
- **Saving:** one request makes one commit, however many files it changed. Write the message as `<code> <what changed>`. A request that only asks something makes none.
- **When saving online fails:** keep the commit, say that the work is on this computer but not online yet, and say what is needed, such as signing in. Push it together with the next request. When no online storage is connected, say so once.
- Never force a push, rewrite what is already online or change `main` outside a release. Operations changes are the only exception.

## Plan or operations?

A version holds only the plan: screens, cases, wording, notes, flows, components, design values, platforms and questions. Everything about how this project works is operations: the rules and skills, the scripts and checks, the viewer, the form of the design file, and how releases and branches are kept.

An operations change needs no task and no version. Save it on `main` as one commit named `Ops: <what changed>`, after `pnpm check`, and push it. When a task is open, save its work first, change operations on `main`, then bring the change into the task branch with a merge. Release notes and release pull requests leave operations out.

Skills do the rest: start opens a task, switch shows and changes the open task, release publishes a version.

## How does a product receive a release?

As GitHub issues in the repositories that `product.ts` names. The release skill creates them, and the product needs no setup or knowledge of this project. `pnpm changes <version>` shows their text without sending anything.

- One issue lists everything that changed since the release before, by screen. The first release gets one issue for the shared parts and one for each screen.
- The issue stays open until the product has the change, so it is also the record of what is applied.
- Screens are matched by code and notes by number. This is why neither may change.
