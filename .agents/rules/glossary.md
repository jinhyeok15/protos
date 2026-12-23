# What do we call each part?

Use these names when you talk with people and when you write. Read the other names in the last column as the same thing. Only the parts below are defined here; every other word keeps its usual meaning. Names inside the code, such as `catalog.ts` or `stage`, are not for people.

| Name | What it is | Also called |
| --- | --- | --- |
| Viewer | The site at http://127.0.0.1:4321/ that shows the screens of the open task | |
| Side menu | The list on the left of the viewer: each screen with its cases. Choosing a case opens it at its first note | menu, left side |
| Screen | What the viewer shows in the middle: one case as it looks, drawn by the case's `.astro` file. Buttons on it do nothing. A screen, such as "Place search", also groups its cases. When it is unclear whether a request means one case or every case of a screen, ask | drawing |
| Description panel | The panel on the right of the viewer, with the device choice, the case description and the notes | right side, specification |
| Case description | The top of the description panel: the case name, the screen code and path, when the case is shown and where it is available. It comes from the case's `name` and `description` | |
| Note | One numbered entry in the description panel: what one part of the screen does and when. `annotations` in `_spec.ts` | numbered note, annotation |
| Number | The number of a note, in the description panel and on the screen. `no` of the note. The design file shows it as a badge | badge |
| Highlight | The mark on the screen around the part that a chosen number points to. That part carries the note's `target` as `data-target` | marker |
| Design system | The site at http://127.0.0.1:6006/ with what screens share: foundations, components, screen parts and replacements, from `src/design/` and the parts' stories | Style guide, Storybook, component catalog |
