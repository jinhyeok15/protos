import type { Spec } from "../../../lib/types.ts";

export default {
  code: "PLC-002",
  name: "Place detail",
  platforms: ["pc", "ios", "android"],
  breadcrumb: ["Home", "Place search", "Place detail"],
  copy: {
    back: "Back",
    name: "Cedar Park",
    type: "City park · 0.8 km away",
    directions: "Directions",
    save: "Save",
    addressLabel: "Address",
    address: "12 Cedar Road",
    hoursLabel: "Hours",
    hours: "6 AM to 10 PM",
    reviews: "Reviews",
  },
  cases: {
    initial: {
      name: "When the place is open",
      description: "The visitor opens a place during its opening hours.",
      copy: {
        status: "Open until 10 PM",
        rating: "4.8 from 126 reviews",
        firstReview: "Wide paths and plenty of shade.",
        firstAuthor: "Mina, 2 days ago",
        secondReview: "Quiet in the morning. The pond is lovely.",
        secondAuthor: "Leo, last week",
      },
      annotations: [
        {
          no: "1",
          target: "back",
          title: "Back",
          description: ["Returns to the results and keeps their position."],
          to: ["/place/search/submit/match"],
        },
        {
          no: "2",
          target: "directions",
          title: "Directions",
          description: ["Opens the map app of the device with the address."],
        },
        {
          no: "3",
          target: "save",
          title: "Save",
          description: ["Adds the place to the visitor's saved places."],
          to: ["/place/detail/saved"],
        },
        {
          no: "4",
          target: "reviews",
          title: "Reviews",
          description: ["Shows the two newest reviews."],
        },
      ],
    },
    saved: {
      name: "After saving the place",
      description: "The visitor chose Save.",
      copy: {
        status: "Open until 10 PM",
        rating: "4.8 from 126 reviews",
        message: "Saved to your places.",
        saved: "Saved",
        firstReview: "Wide paths and plenty of shade.",
        firstAuthor: "Mina, 2 days ago",
      },
      annotations: [
        {
          no: "1",
          target: "message",
          title: "Message",
          description: ["Disappears after four seconds."],
        },
        {
          no: "2",
          target: "save",
          title: "Saved",
          description: ["Choosing it again removes the place."],
          to: ["/place/detail"],
        },
      ],
    },
    closed: {
      name: "When the place is closed",
      description: "The visitor opens a place outside its opening hours.",
      copy: {
        status: "Closed",
        rating: "4.8 from 126 reviews",
        message: "Closed now. Opens tomorrow at 6 AM.",
        firstReview: "Wide paths and plenty of shade.",
        firstAuthor: "Mina, 2 days ago",
      },
      annotations: [
        {
          no: "1",
          target: "message",
          title: "Next opening",
          description: [
            "Shows the next opening time.",
            "Directions and Save stay available.",
          ],
        },
      ],
    },
    "reviews/empty": {
      name: "When there are no reviews",
      description: "Nobody has reviewed the place yet.",
      copy: {
        status: "Open until 10 PM",
        rating: "No rating yet",
        guidance: "Nobody has reviewed this place yet.",
        write: "Write the first review",
      },
      annotations: [
        {
          no: "1",
          target: "rating",
          title: "Rating",
          description: ["Appears from the first review."],
        },
        {
          no: "2",
          target: "write",
          title: "Write a review",
          description: ["Asks visitors to sign in first if they have not."],
        },
      ],
    },
    unavailable: {
      name: "When the place no longer exists",
      description: "The place was removed after the visitor saved or shared it.",
      copy: {
        heading: "This place is no longer available",
        guidance: "It may have closed for good or moved.",
        find: "Find another place",
      },
      annotations: [
        {
          no: "1",
          target: "find",
          title: "Find another place",
          description: ["Opens an empty search."],
          to: ["/place/search"],
        },
      ],
    },
  },
} satisfies Spec;
