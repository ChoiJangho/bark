// Rendering + tab logic. Content lives in data.js.
(function () {
  const D = window.SITE;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Dates are "YYYY-MM-DD"; parse as local dates so they don't shift by timezone.
  const parse = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d || 1); };
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const fmtDate = (s) => parse(s).toLocaleDateString("en-US", { weekday: "short", year: "numeric", month: "short", day: "numeric" });
  const fmtMonth = (s) => parse(s).toLocaleDateString("en-US", { year: "numeric", month: "short" });

  // ---------- About ----------
  $("about-lead").textContent = D.about.lead;
  $("about-cards").innerHTML = D.about.cards.map((c) =>
    `<div class="card"><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>`).join("");
  $("about-contact").innerHTML = D.about.contactHtml || "";

  // ---------- Offline events ----------
  const events = [...D.events].sort((a, b) => parse(a.date) - parse(b.date));
  const upcoming = events.filter((e) => parse(e.date) >= today);
  const past = events.filter((e) => parse(e.date) < today).reverse();
  const next = upcoming[0];

  $("upcoming").innerHTML = next ? `
    <article class="upcoming">
      <img src="${esc(next.image || "images/placeholder.svg")}" alt="${esc(next.title)}">
      <div class="body">
        <span class="badge">UPCOMING</span>
        <h3>${esc(next.title)}</h3>
        <div class="meta">
          <div>📅 ${esc(fmtDate(next.date))}${next.time ? " · " + esc(next.time) : ""}</div>
          ${next.location ? `<div>📍 ${esc(next.location)}</div>` : ""}
        </div>
        ${next.description ? `<p>${esc(next.description)}</p>` : ""}
        ${next.link ? `<a class="button" href="${esc(next.link)}" target="_blank" rel="noopener">RSVP</a>` : ""}
      </div>
    </article>` : `<div class="empty">No upcoming event scheduled yet. Stay tuned!</div>`;

  $("past-events").innerHTML = past.length ? past.map((e) => `
    <article class="event">
      <img src="${esc(e.image || "images/placeholder.svg")}" alt="${esc(e.title)}" loading="lazy">
      <div class="body">
        <h3>${esc(e.title)}</h3>
        <div class="meta">${esc(fmtDate(e.date))}${e.location ? " · " + esc(e.location) : ""}</div>
      </div>
    </article>`).join("") : `<div class="empty">Past events will appear here.</div>`;

  // ---------- Online seminars ----------
  $("seminar-blurb").textContent = D.seminarBlurb || "";
  const seminars = [...D.seminars].sort((a, b) => parse(b.date) - parse(a.date)); // newest first
  const nextSem = [...seminars].reverse().find((s) => parse(s.date) >= today);
  $("seminar-list").innerHTML = seminars.map((s) => {
    const isPast = parse(s.date) < today;
    const isNext = s === nextSem;
    let tag = "";
    if (isNext) tag = s.link
      ? `<a class="tag next" href="${esc(s.link)}" target="_blank" rel="noopener">Join →</a>`
      : `<span class="tag next">Next</span>`;
    else if (isPast && s.recording) tag = `<a class="tag past" href="${esc(s.recording)}" target="_blank" rel="noopener">Recording</a>`;
    return `
      <li class="seminar${isNext ? " is-next" : ""}">
        <div class="month">${esc(fmtMonth(s.date))}<small>${esc(parse(s.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }))}</small></div>
        <div>
          <p class="title">${esc(s.title)}</p>
          <div class="speaker">${esc(s.speaker)}${s.affiliation ? " · " + esc(s.affiliation) : ""}</div>
        </div>
        <div>${tag}</div>
      </li>`;
  }).join("");

  // ---------- Tabs (hash-based, so links like /#events work) ----------
  const TABS = ["about", "events", "seminars"];
  function show() {
    const id = TABS.includes(location.hash.slice(1)) ? location.hash.slice(1) : "about";
    TABS.forEach((t) => {
      $("tab-" + t).hidden = t !== id;
      document.querySelector(`[data-tab="${t}"]`).setAttribute("aria-selected", t === id);
    });
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", show);
  show();

  $("year").textContent = new Date().getFullYear();
})();
