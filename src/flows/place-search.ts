import type { Flow } from "../lib/types.ts";

export default {
  code: "PLC-F01",
  name: "Search for a place",
  location: "Home > Place search",
  steps: [
    { no: "1", type: "terminal", title: "Start", to: [{ no: "2" }] },
    {
      no: "2",
      type: "page",
      title: "Enter a term",
      page: "/place/search",
      to: [{ no: "3" }],
    },
    {
      no: "3",
      type: "process",
      title: "Search",
      page: "/place/search/submit/loading",
      to: [{ no: "4" }],
    },
    {
      no: "4",
      type: "decision",
      title: "Did the search work?",
      description: ["Fails when there is no answer within 10 seconds."],
      to: [
        { no: "4-1", label: "No" },
        { no: "5", label: "Yes" },
      ],
    },
    {
      no: "4-1",
      type: "page",
      title: "Offer another try",
      page: "/place/search/submit/error",
      to: [{ no: "3" }],
    },
    {
      no: "5",
      type: "decision",
      title: "Does a place match?",
      to: [
        { no: "5-1", label: "No" },
        { no: "6", label: "Yes" },
      ],
    },
    {
      no: "5-1",
      type: "page",
      title: "Suggest another search",
      page: "/place/search/submit/empty",
      to: [{ no: "3" }],
    },
    {
      no: "6",
      type: "page",
      title: "Choose a place",
      page: "/place/search/submit/match",
      to: [{ no: "7" }],
    },
    {
      no: "7",
      type: "page",
      title: "See the place",
      page: "/place/detail",
      to: [{ no: "8" }],
    },
    { no: "8", type: "terminal", title: "End" },
  ],
} satisfies Flow;
