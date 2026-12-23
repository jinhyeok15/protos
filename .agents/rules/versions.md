# Which version number does a plan get?

This is the only place that decides it. The form and the order of the numbers follow [Semantic Versioning](https://semver.org/); what each place means is decided here for plans. Propose the number with its reason when a task starts, and use it once the user agrees.

## Is it ready for real users?

A plan that may still change while it is built is a development version, `1.0.0-dev.1`. A final version, `1.0.0`, may go to real users. It is final only when all of this is true:

- No question has to be answered before this version or an earlier one. Each question in `feature.ts` names in `before` the final version that needs its answer.
- Every case has a drawing and notes.
- No text that users will read is a placeholder, such as "(to be decided)", or a draft that still waits for a review.
- Every gap found while building the development versions is closed.

Final says that the plan is ready. The product goes public only after it is built and checked too.

## Which place goes up?

Compare with the last final version. The largest change decides, and the places after it start at 0 again.

| Place | Goes up when |
| --- | --- |
| First | A big goal is reached: what users can do with the product enters a new stage |
| Middle | A screen, flow or behavior is added, changed or removed |
| Last | The intent stays, and a bug, a mistake in the plan, a missing explanation, wording or spacing is fixed |

The first place goes up only when the goal was written below beforehand, everything it needs is planned, and the user approves that number explicitly. Many or large changes are no reason. When in doubt between the middle and the last place, take the middle one. The middle place may grow as far as it needs, such as 1.25.0.

| Version | Goal |
| --- | --- |
| 1.0.0 | Not written yet |

Semantic Versioning raises the first place when something is removed. Here that raises the middle place, so the release notes start with a `Removed` list.

## What about bugs?

| Problem | Where it is fixed | Plan version |
| --- | --- | --- |
| The plan is right and the product differs | Only in the product | None |
| The plan is wrong or misses something, so it does not work as intended | In the plan, then in the product | Last place |
| The fix needs another intent | In the plan, then in the product | Middle place |

Ask whether the fix restores what was intended or changes it. A fix that restores it stays in the last place, even when users see another behavior.

- **Urgent:** it harms users of the public version, such as a signup that fails, a privacy or security problem, or wrong guidance. Fix it at once in the public version.
- **Small:** collect it for the next version.
- **Found in a development version:** fix it in the next one, `-dev.1` to `-dev.2`.

## What happens next to a number?

- **Another development version is needed:** only its last number goes up, from `1.0.0-dev.1` to `1.0.0-dev.2`.
- **The change grows while it is developed:** aim at the higher version and start again at 1, from `1.0.1-dev.2` to `1.1.0-dev.1`.
- **The public version needs an urgent fix while the next one is in development:** start from the public version, so that nothing unfinished gets in, and bring the fix into the next version too.
- **A released version** never changes. Release the correction under a new number.

## And the product's own number?

A product has its own number, because it also releases fixes that need no plan. The places mean the same there. The two numbers need not match: the product records which plan version it has applied, such as product 1.0.3 with plan 1.0.0.
