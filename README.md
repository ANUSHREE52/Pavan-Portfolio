# Pavan Kalyan G — Portfolio

Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion.

## Design system
- Palette: deep charcoal-green (`--bg #0d1410`), warm ink (`--ink`), gold accent (`--gold #e2b15a`), moss green (`--moss`) — a finance-ledger feel instead of a generic dark/acid-accent template.
- Type: Fraunces (display, italic for emphasis) + IBM Plex Sans (body) + IBM Plex Mono (labels, stats, eyebrows) — fetched via `next/font/google`, so they need network access at build time (works automatically on Vercel).
- Signature element: the "ledger" motif — tick-marked horizontal rules (`.ledger-rule` in `globals.css`) and an animated growth-line SVG in the hero, echoing financial charts.
- All copy lives in `content.ts` at the project root — edit text there, never inside components.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Deploy to Vercel under pavankalyang.vercel.app
1. Push this project to a GitHub repo.
2. Go to vercel.com → New Project → import the repo.
3. In the project settings, set the **Project Name** to `pavankalyang` (Settings → General → Project Name). This determines the subdomain: `pavankalyang.vercel.app`.
4. Deploy. If `pavankalyang` is taken, try `pavankalyang-g` or `pavan-kalyan-g`.
5. Once live, put the confirmed URL on your resume.

## Before sending the resume link live
- [ ] Replace `content.meta.resumeUrl` and `content.meta.linkedin` with real links
- [ ] Add a real photo if you want one (use `next/image` in `About.tsx`)
- [ ] Swap placeholder testimonials for real quotes once you have them
- [ ] Test the deployed link on mobile and desktop before sharing
