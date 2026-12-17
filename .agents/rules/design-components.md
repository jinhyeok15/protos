# How do components here match components in a design tool?

Both sides hold the same components with the same names, options and measurements. Screens are put together from them. This works in any tool that has components and auto layout, which means a frame that places its children by direction, gap and padding.

## What becomes what

| protos | Design tool |
| --- | --- |
| A color, corner or spacing in `src/design/foundations/base.css` | A variable named `<group>/<name>`, such as `Color/brand`, with the comment as its description. Use a shared style when the tool has no variables. |
| `--text-<name>` with its line height, spacing and weight | A text style with that name |
| `src/design/components/<name>.ts` and `<Name>.astro` | A component named `<Name>`, such as `Button` |
| Each key under `variants` in `tv()` | An option of the component with the same values, such as `variant` = `primary`, `secondary`. Start with `defaultVariants`. |
| A state in the stories, such as Disabled | An option named `state` |
| The text inside a component | A text property named after the story's argument, such as `label` |
| An icon in `icons.ts` | A component `Icon/<name>`, placed through a swappable icon property |
| A part file such as `src/pages/place/search/_Result.astro` | A component `Place search/Result`, built from the components above |
| A file in `src/design/replacements/` | A component `Replacement/<Name>`, with what it leaves out as its description |

The classes in `tv()` are the measurements. Read them and the variables, not a picture.

## Auto layout

| Classes | Auto layout |
| --- | --- |
| `flex`, or `grid` with one column | Direction: horizontal for `flex`, vertical for `grid` and `flex-col` |
| `grid-cols-2` and other column counts | A horizontal frame whose children fill equally, or the tool's grid |
| `flex-wrap` | Wrap |
| `gap-gap`, `gap-2` | Gap. Numbers multiply `--spacing`, so `2` is 8. |
| `p-pad`, `px-gap`, `py-3` | Padding on those sides |
| `items-*`, `justify-*`, `content-start` | Alignment on the two axes |
| No width | Hug the content. A child of `grid` fills the width instead. |
| `w-full`, `grow` | Fill |
| `size-12`, `h-80`, `w-40` without `grow` | Fixed |
| `min-h-12`, `max-w-full` | Minimum or maximum size |
| `m-auto` with a `maxWidth` from `_viewports.ts` | A frame that fills up to that width, centered in its parent |
| `mt-2` and other margins | Auto layout has no margin. Wrap the element in a frame with padding on that side. |
| `border-2` | A stroke inside the frame. It takes up space here, so count it in the layout or add its width to the padding. |
| `absolute inset-0` | A layer above the content that fills the frame, such as the background of a dialog |
| `hidden` with `@medium:`, `ios:` and similar | Show or hide for the device being drawn: 600 and wider is medium, 840 and wider is expanded |

Line height is the number times the text size. For a size that grows with the screen, such as `--text-title`, work out the value at the width being drawn. `system-ui` has no file to load, so use the platform's own font when the tool has it and one complete family for everything otherwise. Say which one you used.

## Rules for both directions

- Build foundations first, then components, then parts, then screens.
- Place a component as an instance. Never redraw it inside a screen, detach it or copy its layers.
- Change an instance only through its options, text and width. When a screen needs something else, add an option to the component.
- Position children by direction, gap and padding. Use coordinates only for sheets, number badges, flow symbols and layers above the content.
- Bind colors, corners, gaps, padding and text to variables and styles wherever a name exists.
- Keep real text as text and icons as shapes. Never place a picture of a screen.
