# 🎆 USA July 4th Fireworks Finder — America's 250th

A public web app to find Independence Day fireworks anywhere in the USA. Enter a
ZIP code and get the closest shows, ranked by distance, with:

- 📍 **Exact launch locations** for shows across all 50 states + DC
- 🧭 **One-tap Google Maps directions** to each show and each viewing spot
- 👥 **Crowd levels & last-year attendance** so you know what to expect
- 🏆 **Top 3 best-view spots** for every show, each with directions
- 🎯 **Radius filter** (25 / 50 / 100 / 250 mi) so results stay local
- 🇺🇸 A patriotic **250th-anniversary (1776–2026)** theme

## Tech

- **Next.js** (App Router) + React + TypeScript
- ZIP → coordinates via the free, key-less [Zippopotam.us](https://zippopotam.us) API
- Distance ranking with the haversine formula
- Curated dataset of ~105 major U.S. fireworks displays (`data/fireworks.ts`)
- Zero required environment variables — deploys as-is

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Build

```bash
npm run build && npm run start
```

## Deploy

Deploys to [Vercel](https://vercel.com) with no configuration:

```bash
vercel --prod
```

## Note

Show times, locations, and crowd figures are estimates based on prior years.
Always confirm with the official organizer before you go. Have a safe and happy
Independence Day! 🎆
