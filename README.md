# UP PCS J, Station by Station

Study notes for the UP Civil Judge (Junior Division) exam, as an installable offline app.

**Live app (once Pages is on):** https://akashjoshi650.github.io/pcs-j-app/

Open: the exam guide, syllabus map, Law of Evidence (7 stations), a 30-question mock test and links to previous papers.

## Run
Double-click `index.html`, or serve it to install it: `python -m http.server 5193`.

## Add a station
Write `content/<id>.md` (ids are in `route.json`), then `python build.py`.

## Publish
Push to GitHub, then set Settings → Pages → Source: GitHub Actions.
