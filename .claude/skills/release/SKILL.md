---
name: release
description: Publish a development or final version through a pull request, so that the product can see what changed. Use when someone says the work is complete, asks to release, publish, deploy or finish a version, or wants the link of a release.
---

# Release a version

Follow the [feature workflow](../../../.agents/workflows/feature.md) and the [version rules](../../../.agents/rules/versions.md). Their request for the release is the permission to open and merge its pull request, tag and publish that version. Do not ask again unless a step below says so.

If they only want the link of a version that is already released, give it and stop.

## 1. Check what goes in

Find the version. When they did not name it, use the version of the open task and say so. Save the open task, then run `git fetch --prune --tags` and `pnpm tasks`.

Stop and ask before anything is merged when one of these is true:

- It is a final version and does not meet every condition for one in the version rules. Go through them one by one, also in the screens that this version did not change. Name what is missing, and offer to finish it or to release the next development version instead. Never release it as final anyway.
- It is a development version and one of its cases has no drawing. Undecided questions do not stop it; list them in the notes.
- The number does not fit what changed since the last final version.
- The version is already released, or is lower than the last release. Only an urgent fix of the public version may be lower than a development version.
- No task belongs to the version.
- No online storage is connected, or you are not signed in to GitHub. Say what is needed. Start nothing that you cannot finish.

## 2. Put the tasks together

Update `main` and create `release/<version>` from it. Then for each task of this version, in the order of their codes:

1. `git merge --no-ff --no-commit <branch>`
2. Take `feature.ts` from that branch: `git checkout <branch> -- feature.ts`
3. When two tasks changed the same thing, show both in plain words and ask which is right. When two new screens have the same code, give the later one the next free code and say so.
4. Run `pnpm check` and commit as `<code> <title>`.

For an urgent fix that started from the public version, create `release/<version>` from the tag of that version instead of `main`.

Push `release/<version>`. If it cannot be completed, delete `release/<version>` and say that nothing was released.

## 3. Publish

1. Write the notes in English: first a `Removed` list when a screen, flow or behavior was removed, then one entry for each task with its code, title, reason and the screens it changed, by code and name, then what is still undecided and before which version. Read them from the merge commits on `release/<version>`. The notes of a final version cover everything since the last final version, so that nobody has to read the development versions.
2. `gh pr create --base main --head release/<version> --title "v<version>" --body-file <notes>`, then `gh pr merge <number> --merge --delete-branch`. Never close it without merging.
3. Update `main`, tag its merge commit `v<version>` and push the tag.
4. Add `Plan changes: <pull request link>` to the end of the notes. A final version lists the pull request of every version since the last final one. Then run `gh release create v<version> --verify-tag --title "v<version>" --notes-file <notes>`, with `--prerelease` for a development version and `--latest` for a final one.
5. Open the release once to confirm that it exists and links the pull request.
6. Delete every task branch, here and online, except the branches of the version just released. Delete only a branch whose work is already in `main`, and name any other one instead of deleting it.

For an urgent fix that started from the public version, `main` must not become part of it. Push a branch `public/<version>` from the tag of the public version and use it instead of `main` as the base of the pull request and for the new tag. Then merge the tag into `main`, keeping `feature.ts` of `main`, run `pnpm check`, push, and delete `public/<version>`.

If publishing stops partway, say which part is done, and continue from there instead of starting over.

## 4. Report

Give the link to the release, say whether it is a development version or may go to real users, and for a development version what is still needed for the final one. Say that the link is what to hand to the product: its notes say what changed and why, and the pull request they link shows exactly which lines changed. The product reads only that change, not a download, and opens the files of this project at the tag when it needs more detail. List what is in the version by task, say which branches were deleted, and name the tasks that are still in progress for other versions. When the design file has the version's screens, remind them to keep a fixed copy of its sheets, such as a PDF named `<project> screen specification v<version>.pdf`, because the file itself keeps only the latest plan. Leave `main` open, so that the next work starts with a new task.
