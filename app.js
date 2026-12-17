// Rendering + tab logic. Content lives in data.js.
(function () {
  const D = window.SITE;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Dates are "YYYY-MM-DD" (single digits like "2026-9-5" are fine too); parse as local dates so they don't shift by timezone.
  // Anything else (e.g. "TBD") counts as a future date that isn't set yet.
  const parse = (s) => {
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(s || "").trim());
    return m ? new Date(+m[1], m[2] - 1, +m[3]) : null;
  };
  const when = (s) => { const d = parse(s); return d ? d.getTime() : Infinity; }; // TBD sorts last
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const isPast = (s) => when(s) < today.getTime();
  const fmt = (s, opts, fallback) => { const d = parse(s); return d ? d.toLocaleDateString("en-US", opts) : fallback; };
  const fmtDate = (s) => fmt(s, { weekday: "short", year: "numeric", month: "short", day: "numeric" }, "Date TBD");
  const fmtMonth = (s) => fmt(s, { year: "numeric", month: "short" }, "TBD");
  const fmtDay = (s) => fmt(s, { month: "short", day: "numeric" }, "");
  const showTime = (t) => t && !/^tbd$/i.test(String(t).trim());

  // Photos for an event: list from galleries.js (made by update_galleries.py).
  const photosOf = (e) => {
    const dir = (e.gallery || "").replace(/\/+$/, "");
    return ((window.GALLERIES || {})[dir] || []).map((f) => dir + "/" + f);
  };
  const src = (path) => esc(encodeURI(path)); // filenames may contain spaces
  const coverOf = (e) => e.image || photosOf(e)[0] || "images/placeholder.svg";

  // ---------- About ----------
  $("about-lead").textContent = D.about.lead;
  $("about-contact").innerHTML = D.about.contactHtml || "";

  // ---------- Offline events ----------
  const events = [...D.events].sort((a, b) => when(a.date) - when(b.date));
  const upcoming = events.filter((e) => !isPast(e.date));
  const past = events.filter((e) => isPast(e.date)).reverse();
  const next = upcoming[0];

  // "Panels & Speakers" and "Sponsors" (both optional on any event)
  const linkIf = (url, html) => url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${html}</a>` : html;
  const speakersBlock = (e) => (e.speakers || []).length ? `
    <div class="extra">
      <h4>Panels &amp; Speakers</h4>
      <ul class="speakers">${e.speakers.map((p) => `
        <li>
          <span class="who">${linkIf(p.link, esc(p.name))}</span>${p.affiliation ? ` <span class="aff">${esc(p.affiliation)}</span>` : ""}
          ${p.role ? `<span class="role">${esc(p.role)}</span>` : ""}
        </li>`).join("")}
      </ul>
    </div>` : "";
  const sponsorsBlock = (e) => (e.sponsors || []).length ? `
    <div class="extra">
      <h4>Sponsors</h4>
      <div class="sponsors">${e.sponsors.map((sp) => linkIf(sp.link, sp.logo
        ? `<img class="sponsor-logo" src="${src(sp.logo)}" alt="${esc(sp.name)}" title="${esc(sp.name)}">`
        : `<span class="sponsor-name">${esc(sp.name)}</span>`)).join("")}
      </div>
    </div>` : "";

  $("upcoming").innerHTML = next ? `
    <article class="upcoming">
      <img src="${src(coverOf(next))}" alt="${esc(next.title)}">
      <div class="body">
        <span class="badge">UPCOMING</span>
        <h3>${esc(next.title)}</h3>
        <div class="meta">
          <div>📅 ${esc(fmtDate(next.date))}${showTime(next.time) ? " · " + esc(next.time) : ""}</div>
          ${next.location ? `<div>📍 ${esc(next.location)}</div>` : ""}
        </div>
        ${next.description ? `<p>${esc(next.description)}</p>` : ""}
        ${speakersBlock(next)}
        ${sponsorsBlock(next)}
        ${next.link ? `<a class="button" href="${esc(next.link)}" target="_blank" rel="noopener">RSVP</a>` : ""}
      </div>
    </article>` : `<div class="empty">No upcoming event scheduled yet. Stay tuned!</div>`;

  $("past-events").innerHTML = past.length ? past.map((e, i) => {
    const n = photosOf(e).length;
    const inner = `
      <div class="cover">
        <img src="${src(coverOf(e))}" alt="${esc(e.title)}" loading="lazy">
        ${n ? `<span class="count">🖼 ${n} photo${n > 1 ? "s" : ""}</span>` : ""}
      </div>
      <div class="body">
        <h3>${esc(e.title)}</h3>
        <div class="meta">${esc(fmtDate(e.date))}${e.location ? " · " + esc(e.location) : ""}</div>
        ${(e.speakers || []).length ? `
        <div class="record">
          <h4>Panels &amp; Speakers</h4>
          <ul>${e.speakers.map((p) => `
            <li><span class="who">${esc(p.name)}</span>${p.affiliation ? ` <span class="aff">${esc(p.affiliation)}</span>` : ""}${p.role ? ` <span class="role">${esc(p.role)}</span>` : ""}</li>`).join("")}
          </ul>
        </div>` : ""}
        ${(e.sponsors || []).length ? `
        <div class="record">
          <h4>Sponsors</h4>
          <p>${e.sponsors.map((sp) => esc(sp.name)).join(" · ")}</p>
        </div>` : ""}
      </div>`;
    return n
      ? `<button type="button" class="event clickable" data-past="${i}" aria-label="View photos: ${esc(e.title)}">${inner}</button>`
      : `<article class="event">${inner}</article>`;
  }).join("") : `<div class="empty">Past events will appear here.</div>`;

  // ---------- Gallery viewer ----------
  const G = { photos: [], i: 0, opener: null };
  const galleryEl = $("gallery");
  function showPhoto(i) {
    G.i = (i + G.photos.length) % G.photos.length;
    $("gallery-img").src = encodeURI(G.photos[G.i]);
    $("gallery-count").textContent = `${G.i + 1} / ${G.photos.length}`;
    $("gallery-thumbs").querySelectorAll("button").forEach((b, k) => {
      b.classList.toggle("active", k === G.i);
      if (k === G.i) b.scrollIntoView({ block: "nearest", inline: "center" });
    });
  }
  function openGallery(e, opener) {
    G.photos = photosOf(e); G.opener = opener;
    $("gallery-title").textContent = e.title;
    $("gallery-img").alt = e.title;
    $("gallery-thumbs").innerHTML = G.photos.map((p, k) =>
      `<button type="button" data-k="${k}" aria-label="Photo ${k + 1}"><img src="${src(p)}" alt="" loading="lazy"></button>`).join("");
    galleryEl.hidden = false;
    document.body.style.overflow = "hidden";
    showPhoto(0);
    $("gallery-close").focus();
  }
  function closeGallery() {
    galleryEl.hidden = true;
    document.body.style.overflow = "";
    $("gallery-img").removeAttribute("src");
    if (G.opener) G.opener.focus();
  }
  $("past-events").addEventListener("click", (ev) => {
    const card = ev.target.closest("[data-past]");
    if (card) openGallery(past[+card.dataset.past], card);
  });
  $("gallery-thumbs").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-k]");
    if (b) showPhoto(+b.dataset.k);
  });
  $("gallery-prev").onclick = () => showPhoto(G.i - 1);
  $("gallery-next").onclick = () => showPhoto(G.i + 1);
  $("gallery-close").onclick = closeGallery;
  galleryEl.addEventListener("click", (ev) => { // click the dark backdrop to close
    if (ev.target === galleryEl || ev.target.classList.contains("gallery-stage")) closeGallery();
  });
  document.addEventListener("keydown", (ev) => {
    if (galleryEl.hidden) return;
    if (ev.key === "Escape") closeGallery();
    else if (ev.key === "ArrowLeft") showPhoto(G.i - 1);
    else if (ev.key === "ArrowRight") showPhoto(G.i + 1);
  });
  // Swipe on touch screens
  let touchX = null;
  $("gallery-img").addEventListener("touchstart", (ev) => { touchX = ev.touches[0].clientX; }, { passive: true });
  $("gallery-img").addEventListener("touchend", (ev) => {
    if (touchX === null) return;
    const dx = ev.changedTouches[0].clientX - touchX; touchX = null;
    if (Math.abs(dx) > 40) showPhoto(G.i + (dx < 0 ? 1 : -1));
  });

  // ---------- Online seminars ----------
  $("seminar-blurb").textContent = D.seminarBlurb || "";
  const seminars = [...D.seminars].sort((a, b) => when(b.date) - when(a.date)); // newest first (TBD on top)
  // Featured talk: the next scheduled one if any, otherwise the most recent past one.
  // (Talks with a "TBD" date are listed but never featured.)
  const dated = seminars.filter((s) => parse(s.date));
  const nextSem = [...dated].reverse().find((s) => !isPast(s.date));
  const featured = nextSem || dated.find((s) => isPast(s.date));
  const speakerHtml = (s) => {
    // Link just the name: "Jisang Park (Stanford)" → link "Jisang Park", keep "(Stanford)" plain.
    const [, name, rest] = /^(.*?)(\s*\([^()]*\))?$/.exec(String(s.speaker || ""));
    const who = s.link
      ? `<a href="${esc(s.link)}" target="_blank" rel="noopener">${esc(name)}</a>${esc(rest || "")}`
      : esc(s.speaker);
    return who + (s.affiliation ? " · " + esc(s.affiliation) : "");
  };
  $("seminar-list").innerHTML = seminars.map((s) => {
    const wasHeld = isPast(s.date);
    const isFeatured = s === featured;
    let tag = "";
    if (!wasHeld && s.join) tag = `<a class="tag next" href="${esc(s.join)}" target="_blank" rel="noopener">Join →</a>`;
    else if (s === nextSem) tag = `<span class="tag next">Next</span>`;
    else if (wasHeld && s.recording) tag = `<a class="tag past" href="${esc(s.recording)}" target="_blank" rel="noopener">Recording</a>`;
    else if (isFeatured) tag = `<span class="tag next">Latest</span>`;
    return `
      <li class="seminar${isFeatured ? " is-next" : ""}">
        <div class="month">${esc(fmtMonth(s.date))}<small>${esc(fmtDay(s.date))}</small></div>
        <div>
          <p class="title">${esc(s.title)}</p>
          <div class="speaker">${speakerHtml(s)}</div>
        </div>
        <div>${tag}</div>
      </li>`;
  }).join("");

  // ---------- Front page: coming up + organizers ----------
  $("home-event").innerHTML = `
    <a class="mini" href="#events">
      <span class="kind">Offline event</span>
      ${next ? `
        <h3>${esc(next.title)}</h3>
        <div class="meta">
          <div>📅 ${esc(fmtDate(next.date))}${showTime(next.time) ? " · " + esc(next.time) : ""}</div>
          ${next.location ? `<div>📍 ${esc(next.location)}</div>` : ""}
        </div>` : `<p class="muted">No upcoming event scheduled yet.</p>`}
      <span class="more">All events →</span>
    </a>`;

  $("home-seminar").innerHTML = `
    <a class="mini" href="#seminars">
      <span class="kind">${nextSem ? "Next online seminar" : "Latest online seminar"}</span>
      ${featured ? `
        <h3>${esc(featured.title)}</h3>
        <div class="meta">
          <div>🎤 ${esc(featured.speaker)}${featured.affiliation ? " · " + esc(featured.affiliation) : ""}</div>
          <div>📅 ${esc(fmtDate(featured.date))}</div>
        </div>` : `<p class="muted">Next seminar to be announced.</p>`}
      <span class="more">All seminars →</span>
    </a>`;

  $("organizers").innerHTML = (D.organizers || []).map((o) => {
    const name = o.link
      ? `<a href="${esc(o.link)}" target="_blank" rel="noopener">${esc(o.name)}</a>`
      : esc(o.name);
    return `
      <div class="person">
        <img src="${esc(o.photo || "images/person.svg")}" alt="${esc(o.name)}" loading="lazy">
        <div class="name">${name}</div>
        <div class="aff">${esc(o.affiliation)}</div>
      </div>`;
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
