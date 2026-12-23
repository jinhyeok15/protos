# What does the design file look like?

The design file is the screen specification that people read. It has a page of sheets, named Wireframe, and a page of components, named Component. Follow the layout of the file or template the user gives. Use the measurements below when there is none, or when it leaves something open. All values are in pixels.

## Where does each piece of information go?

Read this table from left to right for an export and from right to left for an import.

| protos | Design file |
| --- | --- |
| `feature.ts` `version` | Version on every sheet and on the cover |
| `feature.ts` `title`, `description` | Content of this feature's row in the history |
| `feature.ts` `code` | Note in the same row |
| `feature.ts` `questions` | The Check panel, in blue, ending with `Before <version>` |
| `_spec.ts` `code` | Page code |
| `_spec.ts` `name` and the case `name` | Page name, as `Place search: When nothing matches` |
| `_spec.ts` `breadcrumb` | Page path, joined with ` > ` |
| `platforms` of the case, or the platform drawn | Users, by the name in `src/platforms.ts`, such as `iOS` |
| The case `description` | The first lines of the Description panel, without a number |
| `annotations[].no` | The number in the panel and on the red badge |
| `annotations[].title` | The line that starts with ■ |
| `annotations[].description` | The lines under ▣, one for each entry |
| `annotations[].to` | A last line, as `Leads to PLC-002 Place detail: When the place is open` |
| `annotations[].platforms`, `sizes` | A line such as `iOS only`. Leave the note out where it does not apply. |
| `annotations[].target` | The part that the badge points at |
| `copy` | The text inside the screen |
| The screen of the case, from its `.astro` file | The screen area |
| `src/flows/*.ts` | One workflow sheet for each flow |
| `src/design/` and the part files | The Component page |

A design file also shows facts that protos does not keep: the project's name and subtitle, the organization, the author and the date. Ask for them once before an export, and never invent them. On an import, report them instead of storing them.

## Sheets

Every sheet is 1920 × 1080 and white, with a 1 px black border of 1880 × 1040 at 20, 20. Text is 14 px, bold in labels and regular in values. Labels have a #f1f1f1 background, values are white, and lines are 1 px black at 50%. Neighboring cells share one line.

The design file keeps only the latest plan. Earlier versions are not kept in it, because its screens are built from shared components that change with each version. A fixed copy of each release, such as a PDF of its sheets, is the record of that version and is kept outside the file.

The Wireframe page reads as one document from top to bottom. Put its sheets in one column, 100 px apart, and keep nothing else between them:

1. The cover sheet.
2. The history sheet.
3. The contents sheet: each workflow and each screen with its code and name, each case of a screen, and the page where it starts.
4. The workflow sheets.
5. For each screen by code, a chapter sheet with its code, name and cases, then its sheets: each case in the order of its `_spec.ts`, and inside a case each platform in the order of `src/platforms.ts`.

Page numbers count the whole document, as `12 / 49`, and the cover is page 1. Name a sheet by its code, case, platform and its number within that case, such as `PLC-001 submit/empty PC 1`, not by its page. The name stays the same when the wording or the pages change, so a later export finds the sheet again.

### Screen sheet

| Part | Position | Size |
| --- | --- | --- |
| Page information | 20, 20 | 1465 × 71, two rows of 36 |
| Screen area, PC | 43, 107 | 1304 × up to 927 |
| Screen area, phone or tablet | 43, 108, the next one 40 px to the right | The device's width × up to 910 |
| Description panel | 1484, 20 | 416 wide, as high as its content |
| Check panel | Directly below the Description panel | 416 wide |

**Page information** has label cells 110 wide and these value widths:

| Row | Cells |
| --- | --- |
| 1 | Version 175, Page code 150, Page name 595, Users 112 |
| 2 | Author 175, Date 150, Page path 595, Page 112 |

**Description panel** has a title row of 36 with centered bold text. Each row below has a number cell 45 wide with a bold #ff0000 number in its center, and a text cell 371 wide with padding 12 and 10. The text is `■ title`, then `▣ Description`, then one line for each entry. The row grows with its text. The **Check panel** is the same with #0500ff numbers and one row for each question.

**Screen area.** Put the screen in a frame with a 1 px black outline. Lay a PC screen out at 1304 wide instead of shrinking a wider one, so that components keep their real size. Draw a phone or tablet at its own width from `src/platforms.ts`. When a case differs between iOS and Android, put both side by side, each with its name above it. A dialog stays inside the frame, above the screen.

**Number badges** are 35 × 34: a #ff0000 circle at 75% with a small tail and a centered bold white number. Put the badge so that the tail touches the top left corner of the part it describes. Mirror it to the top right corner when there is no room or another badge is there. Badges lie above the screen, never inside its frames, and have the same numbers as the panel. A blue #0500ff badge marks a part that a question is about.

**When it does not fit.** Show the next part of the screen on another sheet with the page number raised by one, and write `▼ continued ▼` centered below the first part and above the next. Move only whole rows of the panel to the next sheet.

### Workflow sheet

The page information is the same, with Code, Flow name and Location instead of Page code, Page name and Page path. The Description panel starts with a legend of the symbols and then lists the numbered steps that have a description.

| `type` | Symbol |
| --- | --- |
| `terminal` | Rounded on both ends, 148 × 60 |
| `process` | Rectangle, 148 × 60 |
| `action` | Circle, 60 × 60 |
| `input` | Parallelogram, 148 × 60 |
| `page` | Rectangle with a waved bottom edge, 148 × 60 |
| `pages` | Three of those, stacked |
| `data` | Cylinder, 148 × 60 |
| `decision` | Diamond, 148 × 60 |

Symbols are white with a 1 px black line and the step's title inside. Put the steps from left to right in the area 43, 107 to 1464, 1040, at least 80 px apart, with branches above and below. Connect them with arrows that follow `to`, stay attached to both symbols and carry the branch's label. A `page` step also shows the code of its screen. Each step has a red badge with its number.

### History sheet

The top row at 20, 20 is 1880 × 40: project name, then history page. A title bar follows at 60, 100, 1800 × 55, #f1f1f1, with bold 20 px text. The table starts at 60, 172 with a header of 44, rows of at least 84 and these columns:

| Number | Date | Type | Page | Content | Note | Author |
| --- | --- | --- | --- | --- | --- | --- |
| 150 | 150 | 150 | 150 | 771 | 284 | 150 |

Write one row for each released feature, the newest last, then one for the current feature. Take the date from the release or from its merge, and the pages from the screens it changed. Type is New, Changed or Removed.

### Cover sheet

The background is the product's main color. It shows the project's name in bold 101 px, the subtitle in bold 58 px, the version, the date, the organization and the author.

### Contents and chapter sheets

White, with the same border as a screen sheet and the title in bold 40 px at 60, 60. The contents sheet lists each workflow and screen in bold 20 px and the cases of a screen under it in 16 px, with the page number on the right. A chapter sheet shows the screen's code and name in bold 58 px, then its cases with their pages.

## Component page

Make one section for foundations, one for each component, one for each screen's parts and one for replacements, in that order. Each section is a vertical auto layout frame with the name in bold 20 px, its description, and every option side by side, 24 px apart. Sections are 1999 wide and 200 px apart. The sheets' own parts, such as page information, panels and badges, are components in a last section named Sheet.
