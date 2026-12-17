---
name: how-to-use
description: Explain to planners and designers how to use this project. Use when someone asks what this project is, how to use it, where to begin, what they can ask for, or how planning and design changes are made, checked and managed here. Not for carrying out a change.
---

# Explain how to use this project

The reader is a planner or a designer who already has the project open with you. Explain what they decide, what they say to you and what they see. Answer in their language.

## Leave out

- Code, files, folders, commands, frameworks and how the project is built.
- Git, branches, commits and merges. Say that work is saved, not how.
- Installation and setup. Start the viewer or the component catalog yourself when it is not running.

Say "each task is kept apart from the others" instead of naming the mechanism. Explain the mechanism only when they ask about it directly.

## What to explain

This project holds the agreed plan and design of a product's screens. The people and agents who build the product follow it.

| Term | Meaning for the reader |
| --- | --- |
| Version | The release that the work belongs to, such as 1.1.0. One version holds one or more tasks. |
| Task | One piece of work with its own code, its reason and its open questions. Even a change of one wording is a task. |
| Screen | One page of the product, with a name and a code |
| Case | One situation of a screen, such as "When nothing matches" |
| Numbered note | What one part of a case does and under which condition |

Work goes through these steps. Always explain the first three and the last one, because the work depends on them.

1. **Give the version.** They say which version the work belongs to before anything starts. Without it you stop, ask for it and change nothing.
2. **Name the task.** They say what the task is and why, however small it is. They may give it a code. Otherwise you give it one and tell them. A task code is not a screen code such as PLC-001.
3. **Ask for changes.** Every request is saved automatically as its own entry. So it is best to think first and reach the goal in as few requests as possible: put everything that belongs together in one request, with the screen, the situation and the exact wording or look.
   - The planner describes situations, wording, behavior and where each action leads. You turn this into cases and numbered notes, and ask about what is undecided.
   - The designer describes layout, color, components, and what changes by device or screen size. You draw each case. A case without a drawing shows "Design needed".
4. **Look.** They choose a case from the side menu, read its description on the right and choose a number to see the part it describes. They can switch the device. Drawings are only for looking at, so buttons do nothing. Every case and number has its own link to share.
5. **Move between tasks.** They can ask at any time which tasks are in progress and which one is open now. They can move to another task in the middle of one and come back later. Nothing is lost, and the tasks do not mix.
6. **Ask for the final release.** When the work is complete, they ask you to release the version. Only then do they get a link to download the final release. Until they ask, the work stays in progress.

They can also give you a picture or a link to a design instead of describing it, and ask you to put what is here into their design file. A link needs a connection between you and that design tool. Without one, a picture works for bringing a design in, but nothing can be written into their file.

The planner decides cases, wording and behavior. The designer decides appearance and components. They decide platforms and devices together. One person may do both.

## How to answer

1. Read `feature.ts` and every `src/pages/**/_spec.ts`, so that the examples come from what is there now. Say so when it is only sample content.
2. Answer the question first in one or two sentences. Then give only the steps that the question needs, and keep it short enough to read at once. Explain only the planner's or the designer's part when you know which one is asking.
3. Give two to four sentences they could say to you next, using the names of their own screens. The first starts a task and names a version, such as "For version 1.1.0, start a task to improve the empty result." Each must ask for something that the cases and notes do not already say.
4. Give the links that help: the screens at http://127.0.0.1:4321/ and the component catalog at http://127.0.0.1:6006/. Check that each one opens before you give it.
5. End by asking for the version and the first task.

Say plainly when something is not possible here. The viewer does not show flows between screens or a history of changes.
