# Kyushu in Sakura Season · March 2027

A one-page trip plan for three days in Kyushu by bus and train: Fukuoka, Takachiho Gorge, Beppu and Yufuin, with an optional Monday for Dazaifu and the Yanagawa canals.

Plain static site: `index.html`, `style.css`, `app.js`, `data.js`. No build step.

## Put it online with Vercel

1. In Vercel, choose **Add New → Project** and import this repository.
2. Framework preset: **Other**. Leave the build command and output directory empty.
3. Deploy. Every push to `main` updates the site.

## Edit the plan

All content lives in `data.js`: days, stays, food, sights, transport, budget and the checklist. Change the text there and push.

Photos are free-licensed images from Wikimedia Commons. `photos.js` holds a fixed, small thumbnail link for each one (500 px for cards, 1280 px for the header) plus the photographer and license, which are credited on the photo and in the footer. Each `img` in `data.js` is a key into `photos.js`. Images load lazily as you scroll, and nothing is searched at page load.

## Second trip

`miyazaki/` is a separate all-Japanese page (Takachiho and Miyazaki, March 12 to 14, 2027), reached from the tab at the top. Its content is in `miyazaki/data.js`, and its photos are stored in `miyazaki/images/`.

## Preview locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

Times and prices were checked in December 2026. Re-check timetables in February 2027.
