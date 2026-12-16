// ============================================================
//  EDIT THIS FILE to update the site. No build step needed.
//  Everything below is SAMPLE content — replace it with real info.
//
//  Dates use "YYYY-MM-DD". The site sorts automatically:
//   - Offline Events: the soonest future event is highlighted on top;
//     everything before today shows under "Past events".
//   - Online Seminar: newest first; the next upcoming talk is highlighted.
//  Put event photos in images/ and reference them like "images/2026-11-meetup.jpg".
// ============================================================

window.SITE = {
  about: {
    lead:
      "Bay Area Robotics Korean is a community of Korean and Korean-American researchers, " +
      "engineers, and students working in robotics across academia and industry in the " +
      "San Francisco Bay Area. We meet in person, host a monthly online seminar, and help " +
      "each other grow.",
    cards: [
      { title: "Connect", text: "Meet people working on robotics at universities, startups, and big tech around the Bay." },
      { title: "Learn", text: "A monthly online seminar where members and guests share their research and products." },
      { title: "Grow", text: "Career advice, mentoring for students, and a friendly place to talk shop in Korean or English." },
    ],
    // Plain HTML is allowed here (links, etc.)
    contactHtml:
      'Want to join or give a talk? Email us at <a href="mailto:contact@example.com">contact@example.com</a>.',
  },

  events: [
    {
      title: "New Year Robotics Meetup",
      date: "2027-01-23",
      time: "6:00–9:00 PM",
      location: "Palo Alto, CA",
      description: "Kick off 2027 with food, lightning talks, and lab demos.",
      image: "images/placeholder.svg",
      link: "", // RSVP link (e.g. Luma, Google Form). Leave "" to hide the button.
    },
    { title: "Fall Networking Night", date: "2026-10-17", location: "San Francisco, CA", image: "images/placeholder.svg" },
    { title: "Summer BBQ & Demo Day", date: "2026-07-11", location: "Mountain View, CA", image: "images/placeholder.svg" },
    { title: "Spring Lab Tour", date: "2026-04-18", location: "Berkeley, CA", image: "images/placeholder.svg" },
  ],

  seminarBlurb: "We host an online seminar once a month. Talks are about 40 minutes followed by Q&A.",

  seminars: [
    // link: join link for the upcoming talk; recording: link for past talks (both optional)
    { date: "2027-01-14", speaker: "Speaker Name", affiliation: "Affiliation", title: "Talk title goes here", link: "" },
    { date: "2026-12-10", speaker: "Speaker Name", affiliation: "Affiliation", title: "Talk title goes here", recording: "" },
    { date: "2026-11-12", speaker: "Speaker Name", affiliation: "Affiliation", title: "Talk title goes here" },
    { date: "2026-10-08", speaker: "Speaker Name", affiliation: "Affiliation", title: "Talk title goes here" },
    { date: "2026-09-10", speaker: "Speaker Name", affiliation: "Affiliation", title: "Talk title goes here" },
  ],
};
