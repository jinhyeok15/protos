---
name: export
description: Write the plan and design of this project into a design tool. Use when someone asks to apply, send, sync or update what is here, or what changed, in their design file, template, wireframe, storyboard, screen specification or component library, or gives a link to fill in.
---

# Export to a design file

The result is a screen specification that people can keep editing: real components with auto layout, and sheets put together from them. Read [how components match](../../../.agents/rules/design-components.md) and [the design file](../../../.agents/rules/design-file.md) first. They decide every size, place and field.

## 1. Find a way to write

Look at the tools you have now and choose by what they can do, not by their name. Read a tool's own instructions before you use it. An export needs a tool that can create components, frames with auto layout and text in the file the user means, and read them back.

Say what is missing when no tool can do this, and stop. Some design tools can only be read from outside. Never hand over pictures or loose shapes as if they were the export.

## 2. Agree on the target

Find out, from the conversation or by asking once:

- **Where:** the link to the file, or a new file.
- **What:** everything, one feature, or certain screens. "What changed" means the difference between the file and protos.
- **What protos does not keep:** project name, subtitle, organization, author and date.

Look at the file before you plan. When it is a template, its own sheets, panels, badges and labels are the standard: place instances or copies of them, and keep its language. Never change the template's originals, guides or samples. When its parts cannot be used in the target file, rebuild them once as components with the same sizes.

Then tell the user what will be added, changed and removed, and where. Write only after they agree.

## 3. Build in this order

Save a version of the file first when the tool can, and again when the export is done, named after the task code and title, such as `TASK-001 Place search`.

1. **Foundations:** variables and text styles from `base.css`, only the ones in use.
2. **Components:** every component that the chosen screens use, with all options, on the Component page. Compare each with the component catalog before going on.
3. **Screen parts**, built from those components.
4. **Sheet parts:** page information, panels, badges and flow symbols.
5. **Screens:** for each case and platform, one vertical auto layout frame, put together in the order of its `.astro` file from instances, with wording from `copy`.
6. **Sheets:** place the screens, fill in the fields, then set the badges. Work out a badge's place from where its part really is after the layout is done.
7. **Workflows, history and cover.**

Work in small steps and read each one back. After an error, look at what was already made before you try again, so that nothing appears twice.

## 4. When the file already has an earlier export

Find sheets and components by their names and change them in place, so that links, comments and instances survive. Compare field by field and touch only what differs.

- Change a component once on the Component page. Its instances follow.
- A difference that did not come from protos is someone's own edit. Show it and ask which one is right. It may need an import instead.
- For a case that no longer exists, ask before you remove its sheet.
- Do not move sheets that people have arranged.

## 5. Check the result

- Each component has the same size, padding, gap, corner and text as here, within 1 px. The text property and every option work.
- Each screen looks like the viewer at the same width with `?device=<key>&full-screen`. Compare the two pictures.
- Every shared element in a screen is an instance, and no frame in a drawing is placed by coordinates except layers above the content.
- Widen one screen by 100 px and put it back. Its content must follow.
- Every number in a panel has one badge at the right part. No text is cut off and nothing overlaps.
- Every screen, case, note and question in scope is there once.

Fix what fails and check it again.

## 6. Report

Give the link and say in the user's words what was added, changed and left alone, which font was used, and what needs their decision.
