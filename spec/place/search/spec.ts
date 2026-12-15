import type { Spec } from "../../../src/lib/types.ts";

export default {
  copy: {
    brand: "Wayfinder",
    title: "Find a place",
  },
  initial: {
    copy: {
      introduction: "Explore parks, trails and nearby green spaces.",
      label: "Place",
      placeholder: "Park, trail or garden",
      search: "Search",
      clear: "Clear search",
    },
  },
  cases: {
    "submit/match": {
      description:
        'The search field contains "park". The sample catalog contains Cedar Park.',
      usecase: 'When the user submits "park", the results list shows Cedar Park.',
      copy: {
        summary: "Results for “park”",
        name: "Cedar Park",
        detail: "City park · 0.8 km away",
        restart: "New search",
      },
    },
    "submit/empty": {
      description:
        'The search field contains "park". The sample catalog contains no matching places.',
      usecase:
        'When the user submits "park", the screen displays "No places found".',
      copy: {
        summary: "Results for “park”",
        heading: "No places found",
        guidance: "Try another name or a broader area.",
        restart: "New search",
      },
    },
  },
} satisfies Spec;
