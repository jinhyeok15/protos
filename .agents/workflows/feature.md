# How does a feature become a release?

One feature is planned on one branch. Several features make up one version, and each version becomes one release.

1. Create `feature/<name>` from `main`. Replace the content of `feature.ts` with this feature and the version it belongs to. List undecided points in `questions`.
2. Describe the screens in `src/pages/<screen>/_spec.ts` and draw them beside it. Lasting rules belong there, because the next feature replaces `feature.ts`.
3. Run `pnpm check`, then give the planner and the designer the URLs to look at.
4. Merge into `main` with one merge commit per feature, and only features of the next version. `feature.ts` always conflicts here. Keep the version of the branch being merged.
5. Tag `v<version>` on `main` and create its release once every feature of the version is merged. List the `feature.ts` of each merge since the previous tag.

Planners and designers do not need to know Git or GitHub. Do this work for them and ask about conflicting decisions in plain words. Ask before merging, tagging or publishing.

## How does a product's agent read the plan?

- **One feature:** read `feature.ts` on its branch for the reason, then compare the branch with `main`. Changes in `_spec.ts` are changes in behavior and wording. Changes in `.astro` files are changes in the drawing.
- **One release:** read each merge commit between two version tags in the same way.

Open a numbered note at `/<screen>/<case>/<no>`. Add `?device=<key>` to choose a device and `&full-screen` to see only the drawing. Never guess an answer to `questions`.
