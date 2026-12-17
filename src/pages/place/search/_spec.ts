import type { Spec } from "../../../lib/types.ts";

export default {
  code: "PLC-001",
  name: "Place search",
  platforms: ["pc", "ios", "android"],
  breadcrumb: ["Home", "Place search"],
  copy: {
    brand: "Wayfinder",
    title: "Find a place",
    label: "Place",
    placeholder: "Park, trail or garden",
    search: "Search",
    clear: "Clear search",
    all: "All",
    parks: "Parks",
    trails: "Trails",
    gardens: "Gardens",
  },
  cases: {
    initial: {
      name: "Before searching",
      description: "The visitor opens the screen and has not searched yet.",
      copy: {
        introduction: "Explore parks, trails and nearby green spaces.",
        browse: "Browse by type",
        recent: "Recent searches",
        firstRecent: "Riverside trail",
        secondRecent: "Rose garden",
      },
      annotations: [
        {
          no: "1",
          target: "search-input",
          title: "Search term",
          description: [
            "Accepts the name of a place.",
            "Spaces alone do not count as a term.",
          ],
        },
        {
          no: "1-1",
          target: "search",
          title: "Search",
          description: [
            "Available once there is a term.",
            "Clear search appears at the same time and empties the term.",
          ],
          to: ["/place/search/submit/loading"],
        },
        {
          no: "2",
          target: "types",
          title: "Types",
          description: ["Searches for every place of the chosen type."],
          to: ["/place/search/submit/loading"],
        },
        {
          no: "3",
          target: "recent",
          title: "Recent searches",
          description: [
            "Shows up to five terms, newest first.",
            "Hidden when the visitor has never searched.",
          ],
          to: ["/place/search/submit/loading"],
        },
      ],
    },
    typing: {
      name: "While typing a term",
      description: "The term has at least two characters.",
      copy: {
        term: "par",
        suggestions: "Suggestions",
        firstSuggestion: "Cedar Park",
        secondSuggestion: "Parkside Trail",
        thirdSuggestion: "Old Park Garden",
        keyboard: "Use ↑ and ↓ to move, and Enter to choose.",
      },
      annotations: [
        {
          no: "1",
          target: "suggestions",
          title: "Suggestions",
          description: [
            "Shows up to five places that contain the term.",
            "Choosing one opens the place without searching.",
          ],
          to: ["/place/detail"],
        },
        {
          no: "2",
          target: "keyboard",
          title: "Keyboard",
          description: [
            "The arrow keys move through the suggestions.",
            "Escape closes them and keeps the term.",
          ],
          platforms: ["pc"],
        },
      ],
    },
    "submit/loading": {
      name: "While searching",
      description: "The search takes longer than 0.3 seconds.",
      copy: { term: "park", loading: "Searching for “park”" },
      annotations: [
        {
          no: "1",
          target: "loading",
          title: "Loading",
          description: [
            "Holds the place of the results.",
            "Stops after 10 seconds and counts as a failed search.",
          ],
          to: [
            "/place/search/submit/match",
            "/place/search/submit/empty",
            "/place/search/submit/error",
          ],
        },
      ],
    },
    "submit/match": {
      name: "When places match",
      description: "At least one place contains the term.",
      copy: {
        term: "park",
        summary: "3 places for “park”",
        firstName: "Cedar Park",
        firstDetail: "Park · 0.8 km away",
        firstRating: "4.8",
        secondName: "Parkside Trail",
        secondDetail: "Trail · 1.4 km away",
        secondRating: "4.6",
        thirdName: "Old Park Garden",
        thirdDetail: "Garden · 2.1 km away",
        thirdRating: "4.3",
        map: "Map of the results",
      },
      annotations: [
        {
          no: "1",
          target: "filters",
          title: "Filter",
          description: [
            "Keeps only the places of the chosen type.",
            "All is chosen after every new search.",
          ],
        },
        {
          no: "2",
          target: "results",
          title: "Results",
          description: [
            "Shows the closest place first, 20 at a time.",
            "Each one shows its name, type, distance and rating.",
          ],
          to: ["/place/detail"],
        },
        {
          no: "3",
          target: "map",
          title: "Map",
          description: ["Shows a pin for every place in the list."],
          sizes: ["medium", "expanded"],
        },
      ],
    },
    "submit/empty": {
      name: "When nothing matches",
      description: "No place contains the term.",
      copy: {
        term: "lighthouse",
        heading: "No places found",
        guidance: "Nothing matches “lighthouse”. Try another name or a type.",
      },
      annotations: [
        {
          no: "1",
          target: "guidance",
          title: "Guidance",
          description: ["Repeats the term so that a typing mistake is visible."],
        },
        {
          no: "2",
          target: "types",
          title: "Types",
          description: ["Searches for every place of the chosen type."],
          to: ["/place/search/submit/loading"],
        },
      ],
    },
    "submit/error": {
      name: "When the search fails",
      description: "The connection is lost or the search takes too long.",
      copy: {
        term: "park",
        message: "The search did not work. Check your connection.",
        retry: "Try again",
      },
      annotations: [
        {
          no: "1",
          target: "message",
          title: "Message",
          description: ["Keeps the term so that it need not be typed again."],
        },
        {
          no: "2",
          target: "retry",
          title: "Try again",
          description: ["Repeats the search with the same term."],
          to: ["/place/search/submit/loading"],
        },
      ],
    },
    "location/ask": {
      name: "When asking for the location",
      description: "The visitor opens the screen for the first time.",
      platforms: ["ios", "android"],
      copy: {
        heading: "Use your location?",
        reason: "See the places closest to you first.",
        allowIos: "Continue",
        allowAndroid: "Allow while using the app",
        later: "Not now",
      },
      annotations: [
        {
          no: "1",
          target: "allow-ios",
          title: "Continue",
          description: ["Opens the iOS permission request."],
          platforms: ["ios"],
          to: ["/place/search"],
        },
        {
          no: "2",
          target: "allow-android",
          title: "Allow",
          description: ["Opens the Android permission request."],
          platforms: ["android"],
          to: ["/place/search"],
        },
        {
          no: "3",
          target: "later",
          title: "Not now",
          description: ["Results are ordered by name instead of distance."],
          to: ["/place/search"],
        },
      ],
    },
  },
} satisfies Spec;
