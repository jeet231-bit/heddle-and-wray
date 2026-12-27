# Heddle & Wray

A concept website for a fictional advisory firm with offices in Mumbai, Dubai and New York. Designed and built by [Jeet Panchaal](https://jeet-panchaal-portfolio.web.app). It is not a real business: the people, engagements and contact details are invented, and nothing typed into the forms leaves the browser.

A heddle is the part of a loom that lifts each thread so the others can pass through. The identity follows from that: sections of madder, the red dye used on cloth for centuries, set between light ones, and a single gold thread that runs through the homepage.

## What to look at

- **The hero** is Marine Drive in Mumbai at dusk. The gold thread is an SVG path traced along the seafront, and it stays on the seafront at every screen size. People who prefer reduced motion see it already drawn.
- **The photos** come from many photographers. A script gives them the same light, cool grade so they sit well together; only the hero is tinted.
- **The admin demo** at `/admin` accepts any sign-in. Edit an article, preview it and save, and it changes across the site, in your browser only.
- **The offices page** shows live local times and the hours each pair of offices shares, including daylight saving.

## Run it

Needs Node 22 or later.

```
npm install
npm run dev
```

`npm run build` type-checks the site and writes one finished HTML file per page to `dist`. `npm run preview` then serves it the way Vercel does, including real 404s.

## Change the content

All the words, people, offices, roles and articles are in `src/content.ts`. Adding an article, role or practice area there creates its page. Run `npm run routes` afterwards to add the new address to `vercel.json`; the build stops if you forget.

## Change the photos

The photos are listed in `scripts/photos.json`, with their descriptions and credits. `npm run photos` downloads, crops, grades and compresses them to AVIF and WebP, then updates the credits below.

## Built with

React, TypeScript, Vite, Tailwind CSS and React Router. Forms, tabs, dialogs and the admin screens use shadcn/ui, restyled in `src/components/ui`. Small transitions use Motion, and the clock digits are adapted from the Counter on React Bits. Typefaces are Manrope throughout and Source Serif 4 for the text of articles, both self-hosted.

## Photo credits

All photos are free to use under the [Unsplash licence](https://unsplash.com/license). They are cropped and lightly graded here.

<!-- photos -->
- [Marine Drive, Mumbai, at dusk](https://unsplash.com/photos/a-body-of-water-with-a-city-in-the-background-nsunJX3Q9lg) by Nishith Parikh
- [South Mumbai’s towers and rooftops on a clear day](https://unsplash.com/photos/a-view-of-a-city-with-tall-buildings-b539ebDym90) by Ameya Khandekar
- [The Burj Khalifa and downtown Dubai under a blue sky](https://unsplash.com/photos/a-view-of-a-city-with-tall-buildings-v3F5gFBRwCA) by Nick Fewings
- [Lower Manhattan from the water on a bright day](https://unsplash.com/photos/new-york-city-skyline-with-one-world-trade-center-_ZEk8iXVWyI) by Massimiliano Morosinotto
- [A bright boardroom with white chairs along a long table](https://unsplash.com/photos/white-and-gray-office-rolling-chairs-bIZJRVBLfOM) by Danielle Cerullo
- [A hand holding a pen over a printed agreement](https://unsplash.com/photos/person-writing-on-white-paper-GJao3ZTX9gU) by Cytonn Photography
- [Pale stone columns seen from below](https://unsplash.com/photos/gray-stone-columns-worms-eye-view-photo-ICXMkhRdquA) by Jesse Collins
- [Containers and cranes at a port beside a blue sea](https://unsplash.com/photos/aerial-view-photo-of-freight-containers-Zuxxq0iHkN4) by Olga Subach
- [A wooden meeting table beside a sunny window](https://unsplash.com/photos/beige-wooden-conference-table-_-KLkj7on_c) by Dane Deaner
- [A long warehouse aisle with full shelves](https://unsplash.com/photos/a-large-warehouse-filled-with-lots-of-shelves-h3pVxOIpnzk) by Lance Chang
- [The Chicago River and downtown towers in daylight](https://unsplash.com/photos/a-river-running-through-a-city-next-to-tall-buildings-6zciovKug3Q) by Acool rocket
- [A floating dry dock with cranes](https://unsplash.com/photos/floating-dry-dock-with-harbor-cranes-nfpXt_5OLIA) by Rasmus Andersen
- [Printed charts, a notebook and a calculator on a desk](https://unsplash.com/photos/a-person-holding-a-piece-of-paper-over-a-laptop-9PwLeZA-RGc) by Jakub Żerdzicki
- [A pale stone facade with tall columns against a blue sky](https://unsplash.com/photos/a-tall-building-with-a-clock-on-the-top-of-it-6wteX_V2gpQ) by Jakub Pabis
- [A large, nearly empty office with sun on the floor](https://unsplash.com/photos/a-room-with-a-lot-of-chairs-and-tables-SNJKJqKL8ps) by JIRAN FAMILY
- [Hands working at a loom](https://unsplash.com/photos/person-holding-white-paper-towel-OQ1LDghuOEk) by Chris Chow
- [A bright lobby with floor-to-ceiling windows](https://unsplash.com/photos/a-large-room-with-a-lot-of-windows-and-chairs-TCoEDIg2hcY) by JIRAN FAMILY
- [The corner of a white building against a pale sky](https://unsplash.com/photos/white-pyramid-structure-RRshxnCn8Lk) by Andre Benz
- [Concrete columns stepping up against the sky](https://unsplash.com/photos/grayscale-photography-of-concrete-wall-under-cloudy-sky-ZCfQYGEkhJA) by Stephane YAICH
<!-- /photos -->
