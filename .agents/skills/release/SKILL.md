---
name: release
description: Publish the final release of a version so that it can be downloaded, and hand it over to the product. Use when someone says the work is complete, asks to release, publish, deploy or finish a version, wants the final release or its download, or wants a release handed over or registered as an issue again.
---

# Release a version

Follow the [feature workflow](../../../.agents/workflows/feature.md). Their request for the final release is the permission to merge, tag and publish that version. Do not ask again unless a step below says so.

If they only want to download a version that is already released, give its link and stop. If they only want it handed over, go to step 4.

## 1. Check what goes in

Find the version. When they did not name it, use the version of the open task and say so. Save the open task, then run `git fetch --prune --tags` and `pnpm tasks`.

Stop and ask before anything is merged when one of these is true:

- A task of this version has undecided points, or one of its cases has no drawing. Name them, and ask whether to finish them, release anyway or move the task to a later version.
- The version is already released, or is lower than the last release.
- No task belongs to the version.
- No online storage is connected, or you are not signed in to GitHub. Say what is needed. Start nothing that you cannot finish.

## 2. Put the tasks together

Update `main`. Then for each task of this version, in the order of their codes:

1. `git merge --no-ff --no-commit <branch>`
2. Take `feature.ts` from that branch: `git checkout <branch> -- feature.ts`
3. When two tasks changed the same thing, show both in plain words and ask which is right. When two new screens have the same code, give the later one the next free code and say so.
4. Run `pnpm check` and commit as `<code> <title>`.

If it cannot be completed, put `main` back to what is online and say that nothing was released.

## 3. Publish

1. Write the notes in English: one entry for each task with its code, title, reason and the screens it changed, by code and name. Read them from the merge commits since the last tag.
2. Tag `v<version>` and push `main` and the tag together with `git push --atomic origin main v<version>`.
3. `gh release create v<version> --verify-tag --title "v<version>" --notes-file <file>`
4. Open the release once to confirm that it exists.

If publishing stops after the push, say which part is done, and continue from there instead of starting over.

## 4. Hand it over to the product

The product's repository gets an issue that lists what changed. The release stands even when this step fails or is left out.

1. Read `repositories` in `product.ts` on `main`. When it is `null`, ask once where the product is built, and say that they can also leave it out. Write the answer there, or an empty list, and save it on `main` as its own commit. When the list is empty, skip the rest.
2. For each repository, run `gh repo view <repository> --json visibility,hasIssuesEnabled`, and check the visibility of this one too. When more people can see the product's repository than this one, stop and ask, because the plan would become visible to them.
3. `pnpm changes <version> <new temporary folder> <repository>` writes the issues that the repository does not have yet, and lists each file with its title. Never shorten, reword or translate them. When nothing changed for the product, say so.
4. `gh issue create -R <repository> --title "<title>" --body-file <file>` for each listed file, in order. Stop at the first failure. To try again, repeat step 3 with a new folder, so that no issue is created twice.

When something fails, say which issues exist and which do not, what is needed, and that they can ask to hand the version over again. Start from 1 then.

## 5. Report

Give the link to the release and tell them to choose "Source code (zip)" under Assets to download it. Say that it asks them to sign in when the project is private. Give the links of the issues as what the product will work from. List what is in the version by task, and name the tasks that are still in progress for other versions. Leave `main` open, so that the next work starts with a new task.
