# How do we hand off a page?

1. Start with `src/ui/<screen>/page.md` if present. Read the approved scope, pending choices, current cases and shared layout. Preserve decisions made by the planner. Reuse the existing approval for unchanged scope.
2. Propose new screens and changed behavior before implementing them. Save a requested proposal as a draft using [the page template](../templates/page.md). Mark scope approved only when the planner explicitly approves it. Never treat sample content as product approval.
3. Implement within the approved scope. Create the screen with `pnpm new-page <screen>` when it has no code yet. Replace all sample content.
4. Compare each approved outcome with its URL, specification and preview. Open each URL directly and run `pnpm check`. For a handoff, update the page record with changed paths, verified outcomes and unresolved questions. Keep case propositions in the case previews. A new agent can resume from this record.
5. Do version work only when requested. Get the planner's confirmation before merging, tagging or publishing a release.
