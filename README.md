# Vraydian — Brand Growth Strategy

Marketing site for Vraydian, built with Next.js (App Router) and TypeScript.

The hero, services, and case-study sections share a single canvas-driven background that scans an organic "aircraft" of particle rings as you scroll. The services section uses a sticky scroll-pinned panel sequence (DTC Websites → Crowdfunding → Paid Advertising → Events & PR).

## Stack

- Next.js 16 (App Router, Turbopack)
- React 19
- TypeScript
- Vanilla CSS (no Tailwind)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run start` — serve the production build

## Project layout

```
app/
  layout.tsx          Root layout + metadata
  page.tsx            Server-rendered markup for the full landing page
  ClientScripts.tsx   Client-only: canvas animation, scroll, carousel, reveal
  globals.css         All styles
```

The page is a server component; everything interactive (canvas particles, scroll-driven camera, carousel, intersection-observer reveals, form submit guard) lives in `app/ClientScripts.tsx` and runs once on mount with proper cleanup.
