# Bay Area Robotics Korean — website

Plain HTML/CSS/JS, no build step. Hosted on GitHub Pages.

## Updating content
Edit **`data.js`** only:
- `about` — intro text, three cards, contact line
- `events` — offline events. The soonest future date is highlighted at the top automatically; older ones move to "Past events". Put photos in `images/`.
- Event photo galleries: put photos in a folder like `images/events/2026-winter/`, set `gallery: "images/events/2026-winter"` on the event, then run `python3 update_galleries.py` (GitHub Pages can't list folders, so this writes the photo list to `galleries.js`). Past events with photos become clickable.
- `seminars` — monthly online seminar (date, speaker, affiliation, title, optional join/recording link)

## Publishing to `<username>.github.io`
1. Create a repo on GitHub named exactly `<username>.github.io`.
2. Push this folder:
   ```
   git remote add origin git@github.com:<username>/<username>.github.io.git
   git add . && git commit -m "Initial site" && git push -u origin main
   ```
3. Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.

To host under an existing user site instead, push to any repo (e.g. `bark`) and enable Pages; it will be at `https://ChoiJangho.github.io/bark/`.

## Local preview
```
python3 -m http.server 8000
```
then open http://localhost:8000
