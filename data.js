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
      "Robot Moim is a community of Korean and Korean-American researchers, " +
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
    { name: "Jongwoo Lee", affiliation: "", photo: "images/organizers/jongwoo.jpeg", link: "" },
    { name: "Jason Choi", affiliation: "", photo: "images/organizers/jason.jpg", link: "" },
    { name: "Yuna Yoo", affiliation: "", photo: "images/organizers/yuna.jpg", link: "" },
    { name: "Hojune Kim", affiliation: "", photo: "images/organizers/hojune.jpg", link: "" },
    { name: "Jin Ryu", affiliation: "", photo: "images/organizers/jin.jpeg", link: "" },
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
      // Optional on any event (upcoming or past). Leave out or [] to hide the section.
      //  speakers: role (e.g. "Keynote", "Panelist", "Moderator") and link are optional.
      //  sponsors: logo (put files in images/sponsors/) and link are optional;
      //            without a logo the sponsor's name is shown instead.
      // speakers: [
      //   { name: "Speaker Name", affiliation: "Affiliation", role: "Keynote", link: "" },
      //   { name: "Panelist Name", affiliation: "Affiliation", role: "Panelist", link: "" },
      //   { name: "Panelist Name", affiliation: "Affiliation", role: "Panelist", link: "" },
      // ],
      // sponsors: [
      //   { name: "Sponsor Name", logo: "", link: "" },
      //   { name: "Sponsor Name", logo: "", link: "" },
      // ],
    },
    // Past events: fill speakers/sponsors the same way as above, e.g.
    //   speakers: [{ name: "…", affiliation: "…", role: "Panelist" }],
    //   sponsors: [{ name: "…" }],   (past events show sponsors as text, no logo)
    // gallery: a folder under images/events/. Clicking the card opens its photos.
    // After adding photos, run: python3 update_galleries.py
    // image is the cover photo; leave it out to use the first gallery photo.
    { title: "2026 End-of-Year Party", date: "2026-12-05", location: "Mountain View, CA", gallery: "images/events/2026-winter",
      speakers: [{name: "Joel Jang"}, {name: "Seungjae Lee"}, {name: "Youngsun Wi"}], sponsors: [{ name: "LG Electronics"}, { name: "DivZero", link: "https://d1v0.com/" }, { name: "SVC Silicon Valley", link: "https://k-startupcenter.org/svc-eng/CMS/Contents/Contents.do?mCode=MN011" }] },
    { title: "2026 Fall Gathering", date: "2026-10-10", location: "Mountain View, CA", image: "images/placeholder.svg",
      speakers: [], sponsors: [{ name: "DivZero", link: "https://d1v0.com/" }, { name: "SVC Silicon Valley", link: "https://k-startupcenter.org/svc-eng/CMS/Contents/Contents.do?mCode=MN011" }] },
    { title: "2026 Summer Gathering", date: "2026-07-11", location: "Mountain View, CA", image: "images/placeholder.svg",
      speakers: [], sponsors: [{ name: "LG CNS"}, { name: "DivZero", link: "https://d1v0.com/" }, { name: "SVC Silicon Valley", link: "https://k-startupcenter.org/svc-eng/CMS/Contents/Contents.do?mCode=MN011" }] },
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
