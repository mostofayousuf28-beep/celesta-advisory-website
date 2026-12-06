# Celesta Advisory website

Pitch website for [Celesta Advisory](https://celestaadvisory.com), formerly Ontik Advisory. It is built with Next.js 15 (App Router) and Tailwind CSS v4.

## What's inside

**Pages**
- Home
- About
- Services hub plus four audience pages
- Case studies: Tipsoi, FitMate, LazyChat
- Insights: 3 articles
- Contact
- Privacy
- 404

**Six free business tools** (`/tools`)
- Each tool runs entirely in the browser, with live calculations and BDT/USD switching.
- The tools are: Startup Idea Generator, Balance Sheet Generator, Cash Flow Forecaster, Valuation Calculator, Resource Planner and P&L Calculator.

**Theme**
- Light/dark toggle, with light as the default.
- The visitor's choice is saved in `localStorage`, and a pre-paint script prevents a flash of the wrong theme.

**Brand**
- Satoshi, with Cormorant Garamond italic accents.
- Celesta purple palette.
- Triangle mark and pattern.
- A slow drifting ambient light and grain behind the whole site.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (all pages are static)
```

## Where to edit content

| What | File |
|---|---|
| Contact details, Calendly link, nav | `src/lib/site.ts` |
| Services and audience pages, process, values | `src/content/services.ts` |
| Stats, clients, testimonials, team, FAQ, engagement models | `src/content/company.ts` |
| Case studies | `src/content/caseStudies.ts` |
| Insights articles | `src/content/posts.ts` |
| Tool names and descriptions | `src/content/tools.ts` |
| Tool maths | `src/lib/calc.ts` |
| Colours (light and dark) | `src/app/globals.css` (`:root` and `[data-theme="dark"]`) |

## Deploy

Import the repo into [Vercel](https://vercel.com/new). It needs no environment variables.
