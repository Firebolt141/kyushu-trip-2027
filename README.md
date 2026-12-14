# Kyushu in Sakura Season · March 2027

A one-page trip plan for four days in Kyushu by train and bus: Fukuoka, Dazaifu, Yufuin, Beppu, Aso and Kumamoto, with an optional Monday in Nagasaki or Yanagawa.

Plain static site: `index.html`, `style.css`, `app.js`, `data.js`. No build step.

## Put it online with Vercel

1. In Vercel, choose **Add New → Project** and import this repository.
2. Framework preset: **Other**. Leave the build command and output directory empty.
3. Deploy. Every push to `main` updates the site.

## Edit the plan

All content lives in `data.js`: days, stays, food, sights, transport, budget and the checklist. Change the text there and push.

Each card's photo is looked up live from Wikimedia Commons using its `img` search words, and the photographer and license are credited on the photo and in the footer. Change the `img` words to get a different picture.

## Preview locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

Times and prices were checked in December 2026. Re-check timetables in February 2027.
