# Heddle & Wray

A concept website for a fictional advisory firm with offices in Mumbai, Dubai and New York. Designed and built by [Jeet Panchaal](https://jeet-panchaal-portfolio.web.app). It is not a real business: the people, engagements and contact details are invented, and nothing typed into the forms leaves the browser.

A heddle is the part of a loom that lifts each thread so the others can pass through. The identity follows from that: colours from textile dyes, a different weave for each practice area, and a hero where loose threads are drawn into cloth.

## What to look at

- **The hero** is drawn in WebGL2 without a 3D library, and loads after the text. People who prefer reduced motion get a still image.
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

## Built with

React, TypeScript, Vite, Tailwind CSS and React Router. Forms, tabs, dialogs and the admin screens use shadcn/ui, restyled in `src/components/ui`. Small transitions use Motion, and the clock digits are adapted from the Counter on React Bits. Typefaces are Anek Latin and Source Serif 4, both self-hosted.
