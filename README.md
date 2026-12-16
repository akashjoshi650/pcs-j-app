# UP PCS J, Station by Station

Study notes for the UP Civil Judge (Junior Division) exam, as an installable offline app.

**Live app (once Pages is on):** https://akashjoshi650.github.io/pcs-j-app/

Sections: **Learn** (exam guide, syllabus, Law of Evidence), **Question papers** (our own 150 questions) and **Previous years** (answer sheets for 2012, 2013, 2015, 2016, 2018 and 2022).

## Run
Double-click `index.html`, or serve it to install it: `python -m http.server 5193`.

## Add a station
Write `content/<id>.md` (ids are in `route.json`), then `python build.py`.

## Publish
Push to GitHub, then set Settings → Pages → Source: GitHub Actions.
