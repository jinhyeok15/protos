---
name: start
description: Open a new task before any planning or design change. Use when someone names a version and what they want to work on, begins new work, or asks for a change to wording, behavior, screens, components or looks while no task is open. Also use when a request belongs to a different piece of work than the open task.
---

# Start a task

Follow the [feature workflow](../../../.agents/workflows/feature.md).

1. **Check the version** against the [version rules](../../../.agents/rules/versions.md). When they gave none, or gave one that the rules do not fit, propose the number with its reason, stop here and ask. Change nothing before they agree, not even to prepare. Mention the versions in progress and the last release to help them choose.
2. **Settle the task.** Take the title and the reason from their words. Ask only when you cannot tell what the work is. Even one changed wording is a task.
3. **Look at what is in progress:** `git fetch --prune --tags`, then `pnpm tasks`.
   - If a task for the same work exists, ask whether to continue it. The switch skill opens it.
   - If the version is already released, say so and ask for the next one.
   - If the open task has unsaved changes, save them there first. If there are unsaved changes outside any task, ask what they belong to.
4. **Give the code:** theirs, or the one after `Next code`.
5. **Open it:** update `main`, then create `feature/<code>-<name>` from it. For an urgent fix of the public version while `main` already holds a later development version, create it from the tag of the public version instead. Replace the content of `feature.ts` with the version, code, name, title, description and any `questions`. Carry over the questions of the last version that are still undecided.
6. **Carry out the change** if they already asked for one.
7. **Save once**, with everything from this request in one commit, and push the new branch.

Tell them the version, the task code and the title, then what changed and where to look. If they have not asked for a change yet, ask what to change, and suggest putting everything that belongs together in one request.
