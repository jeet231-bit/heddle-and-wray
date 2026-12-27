# Heddle & Wray

A concept website for a fictional advisory firm with offices in Mumbai, Dubai and New York. Designed and built by [Jeet Panchaal](https://jeet-panchaal-portfolio.web.app). It is not a real business: the people, engagements and contact details are invented, and nothing typed into the forms leaves the browser.

A heddle is the part of a loom that lifts each thread so the others can pass through. The identity follows from that: photographs tinted with madder, the red dye used on cloth for centuries, and a single gold thread that runs through the homepage.

## What to look at

- **The hero** is Marine Drive in Mumbai at dusk. The gold thread is an SVG path traced along the seafront, and it stays on the seafront at every screen size. People who prefer reduced motion see it already drawn.
- **The photos** come from many photographers and share one look, because a script tints them all the same way.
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

The photos are listed in `scripts/photos.json`, with their descriptions and credits. `npm run photos` downloads, crops, tints and compresses them to AVIF and WebP, then updates the credits below.

## Built with

React, TypeScript, Vite, Tailwind CSS and React Router. Forms, tabs, dialogs and the admin screens use shadcn/ui, restyled in `src/components/ui`. Small transitions use Motion, and the clock digits are adapted from the Counter on React Bits. Typefaces are Libre Caslon Condensed for headlines, Anek Latin for the interface and Source Serif 4 for reading, all self-hosted.

## Photo credits

All photos are free to use under the [Unsplash licence](https://unsplash.com/license). They are cropped and tinted here.

<!-- photos -->
- [Marine Drive, Mumbai, at dusk](https://unsplash.com/photos/a-body-of-water-with-a-city-in-the-background-nsunJX3Q9lg) by Nishith Parikh
- [The Bandra-Worli Sea Link in Mumbai at dusk](https://unsplash.com/photos/a-long-suspension-bridge-over-the-ocean-at-sunset-PkWaGNTWbcE) by Ishaan Sen
- [Dubai’s towers under heavy cloud at dusk](https://unsplash.com/photos/burj-khalifa-skyline-in-dubai-aKj9uDanF18) by Ahmed Aldaie
- [Midtown Manhattan as the lights come on](https://unsplash.com/photos/aerial-view-of-city-buildings-during-night-time-g5av3rkhbT4) by Marcelo Cidrack
- [An empty boardroom with sun across the table](https://unsplash.com/photos/pink-dining-table-with-four-chairs-inside-room-J1rNS2qv8BQ) by Nastuh Abootalebi
- [A fountain pen resting on a sheet of paper under a lamp](https://unsplash.com/photos/a-pen-sitting-on-top-of-a-table-next-to-a-light-dyFnG8xZi3s) by Sunrise King
- [Tall stone columns with daylight between them](https://unsplash.com/photos/tall-marble-columns-leading-to-bright-light-tY6wwBNNar0) by Margaret Giatras
- [A cargo ship on the horizon at sunset](https://unsplash.com/photos/brown-and-black-cruise-on-sea-E-Zl0aLRQK8) by JF Martin
- [Three laboratory flasks casting long shadows](https://unsplash.com/photos/three-glass-flasks-on-cork-stands-iMe4s65BJmQ) by Brecht Corbeel
- [Cardboard cartons seen from above](https://unsplash.com/photos/a-lot-of-brown-boxes-that-are-open-gthSas4oYC0) by Luke Heibert
- [A long warehouse aisle with full shelves](https://unsplash.com/photos/a-large-warehouse-filled-with-lots-of-shelves-h3pVxOIpnzk) by Lance Chang
- [Bowls of ground spices heaped into cones](https://unsplash.com/photos/a-variety-of-different-colored-spices-in-bowls-ob3t8XVTWF4) by loli mass
- [Harbour cranes lit up at night](https://unsplash.com/photos/cargo-ship-on-dock-during-night-time-lkf7R1hMF7Y) by Razvan Mirel
- [An old handwritten ledger](https://unsplash.com/photos/a-close-up-of-an-old-open-ledger-with-handwritten-notes-rvVhr2LngP4) by camera obscura
- [A row of stone arches lit from below](https://unsplash.com/photos/arches-are-lit-up-in-a-dimly-lit-hallway-rcTjqfCTuas) by Aram Ramazyan
- [A long empty table in front of tall windows](https://unsplash.com/photos/brown-wooden-table-with-chairs-gp4dCvu6_m0) by THE 9TH
- [Hands working at a loom](https://unsplash.com/photos/person-holding-white-paper-towel-OQ1LDghuOEk) by Chris Chow
- [Figures in silhouette looking out over a city](https://unsplash.com/photos/people-standing-inside-city-building-3fPXt37X6UQ) by Charles Forerunner
- [Lit windows in a dark office building](https://unsplash.com/photos/illuminated-office-windows-on-skyscraper-facade-YG5DI8OPAME) by HYEWON HWANG
- [Concrete columns stepping up against the sky](https://unsplash.com/photos/grayscale-photography-of-concrete-wall-under-cloudy-sky-ZCfQYGEkhJA) by Stephane YAICH
<!-- /photos -->
