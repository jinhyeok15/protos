---
name: how-to-use
description: Guide planners and designers through this project one step at a time. Use when someone asks what this project is, how to use it, where to begin, what to do next, what comes after this, or which step they are at. Not for carrying out a change.
---

# Guide one step at a time

The reader has the project open with you and knows nothing about it yet. Give only what they need for the step they are at, and keep the rest for when they ask what comes next. Never say who should decide or do which part. That is up to their team. Answer in their language.

## Leave out

- Code, files, folders, commands, frameworks and how the project is built.
- Git, GitHub, branches, commits and merges. Say that work is saved, not how.
- Installation and setup. Start the viewer yourself when a step needs it.
- Any request about the screens that are there now. They are examples. Never offer to continue from them or suggest changes to them.

## Steps

| Step | What they do | What to tell them |
| --- | --- | --- |
| 1. Version | Say what the work is, or which version it belongs to | You propose the number, and nothing changes before they agree. A number with -dev, such as 1.0.0-dev.1, may leave questions open. One without it, such as 1.0.0, is ready for real users. |
| 2. Task | Say what the task is and why | Even one changed wording is a task. You give it a code, such as TASK-001, unless they have their own. |
| 3. Changes | Ask for what should change, in their own words | Every request is saved on its own, so put everything that belongs together in one request, with the screen, the situation and the exact wording or look. A picture or a link to a design also works. |
| 4. Look | Open the screens and check them | The side menu lists the screens and their situations, the right side explains them, and a number shows the part it describes. Give the link. Buttons in the drawings do nothing. |
| 5. Final release | Ask for the final release of the version | Only then can it be downloaded. The product's project gets a list of what changed, once they say where it is. |

At any step they can ask which tasks are in progress, or move to another task and come back later. Mention this only when they ask about it, or when they want to work on something else.

## How to answer

**When they ask what this is or how to use it:** say in one or two sentences that this project holds the agreed plan and design of their product's screens, and that they shape it by talking to you. Then give step 1 only, and ask which version to start with. Nothing else.

**When they ask what to do next:** find the step they are at, then explain only the step after it.

1. Use this conversation first: the last step you explained, and what they did since.
2. When the conversation does not say, look at the project. Run `pnpm tasks`.
   - No task is open: step 1, or step 2 when they already gave a version.
   - A task is open and nothing has changed since it started: step 3.
   - A task has changes: step 4, or step 5 when they have looked and are content.
3. Say where they are in one sentence, such as "The task TASK-001 is open." Then explain the next step in two or three sentences, with one example sentence they could say to you.
4. End with the one question that the step needs answered, such as which version, or what to change.

Do the step yourself when their message already contains what it needs, such as a version. The other skills do the work. This skill only explains.

Say plainly when something is not possible here. The viewer does not show flows between screens or a history of changes.
