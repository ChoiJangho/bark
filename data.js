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
    // Plain HTML is allowed here (links, etc.)
    // contactHtml:
    //   'Want to join or give a talk? Email us at <a href="mailto:contact@example.com">contact@example.com</a>.',
  },

  // Shown on the front page. Put photos in images/ (square crops look best).
  // link (optional): personal website; the name becomes a link.
  organizers: [
    { name: "Jongwoo Lee", affiliation: "Tesla", photo: "images/organizers/jongwoo.jpeg", link: "" },
    { name: "Jason Choi", affiliation: "UCLA", photo: "images/organizers/jason.jpg", link: "" },
    { name: "Yuna Yoo", affiliation: "UC Berkeley", photo: "images/organizers/yuna.jpg", link: "" },
    { name: "Hojune Kim", affiliation: "Stanford", photo: "images/organizers/hojune.jpg", link: "" },
    { name: "Jin Ryu", affiliation: "Tesla", photo: "images/organizers/jin.jpeg", link: "" },
  ],

  events: [
    {
      title: "New Year Robotics Meetup",
      date: "TBD",
      time: "TBD",
      location: "TBD",
      description: "New Year Robotics Meetup",
      image: "images/placeholder.svg",
      link: "", // RSVP link (e.g. Luma, Google Form). Leave "" to hide the button.
    },
    // gallery: a folder under images/events/. Clicking the card opens its photos.
    // After adding photos, run: python3 update_galleries.py
    // image is the cover photo; leave it out to use the first gallery photo.
    { title: "2026 End-of-Year Party", date: "2026-12-05", location: "Mountain View, CA", gallery: "images/events/2026-winter" },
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
