---
name: switch
description: Show which tasks are in progress and move between them. Use when someone asks what they are working on now, what is in progress, what is left in a version or whether something is saved, or wants to go to, return to, pause or continue another task.
---

# Show and change the open task

Follow the [feature workflow](../../../.agents/workflows/feature.md). Run `git fetch --prune --tags`, then `pnpm tasks`.

## Show

Group the tasks by version. For each, give its code, title, last change and undecided points, and mark the open one. Mention work that is not saved. Change nothing. Say it plainly when no task is in progress.

## Change

1. Find the task by its code or by what they call it. Ask when more than one fits. When none fits, offer to start it.
2. Save the open task first: run `pnpm check`, commit and push what is not saved yet. If the check fails, say what is unfinished and save it anyway with a message that says so. Nothing may be lost.
3. Switch to the branch of the other task and bring it up to date. Never carry unsaved changes over.
4. Tell them which task is open now, its version, what was done last, what is undecided, and the links to its screens. The viewer shows the open task only.
