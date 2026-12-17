import type { Release } from "./src/lib/types.ts";

// What this branch plans. The next feature replaces it, so keep lasting rules in _spec.ts.
export default {
  version: "1.0.0",
  feature: {
    code: "TASK-000",
    name: "place-search",
    title: "Place search and detail",
    description:
      "Example. Visitors search for a place and see its details, so they can decide where to go.",
  },
} satisfies Release;
