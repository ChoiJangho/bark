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
    { title: "Fall Gathering", date: "2026-10-10", location: "Mountain View, CA", image: "images/placeholder.svg" },
    { title: "Summer Gathering", date: "2026-07-11", location: "Mountain View, CA", image: "images/placeholder.svg" },
  ],

  seminarBlurb: "We host an online seminar once a month.",

  seminars: [
    // Optional: link = speaker's page (name becomes a link), join = Zoom/Meet link for an
    // upcoming talk (shows a Join button), recording = video link for a past talk.
    // The next talk is highlighted; if none is scheduled, the most recent one is.
    { date: "2026-11-23", speaker: "Seungjae Lee (NVIDIA GEAR & Univ. of Maryland)", title: "Beyond Action Labels: Learning Robot Manipulation from Human Demonstrations", link: "https://scholar.google.com/citations?user=hpR9h74AAAAJ&hl=en&oi=ao" },
    { date: "2026-10-10", speaker: "Jisang Park (Stanford)", title: "Better Representations, Better Policies: Learning Bimanual Mobile Manipulation", link: "https://scholar.google.com/citations?hl=en&user=YXjaSZoAAAAJ" },
    { date: "2026-09-10", speaker: "Suhan Kim (Stanford), Jason Choi (UCLA), Yelin Kim (Amazon)", title: "Robotics Faculty Job Applications"},
    { date: "2026-08-27", speaker: "Hojune Kim (Stanford)", title: "Photorealism at Scale: Breaking the Robot Data Bottleneck for Humanoid VLA", link: "https://scholar.google.com/citations?hl=en&user=C6-Y7OcAAAAJ" },
    { date: "2026-02-05", speaker: "Joohwan Seo (UC Berkeley)", title: "Geometric Control and Learning on SE(3) for Robotic Manipulations", link:"https://scholar.google.com/citations?user=fiTeDm0AAAAJ&hl=en&oi=ao" },
  ],
};
