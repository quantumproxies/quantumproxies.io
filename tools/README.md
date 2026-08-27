# QuantumProxies Tools

Interactive, top-of-funnel web-data tools for [quantumproxies.io](https://quantumproxies.io) —
a **Dataset Builder** plus a live playground for every collector/scraper. Each tool
demonstrates real output on **sample data**, then funnels the visitor to register with
**5,000 free credits** to run it for real.

This is a marketing / lead-gen surface: it never exposes API keys and makes no live
external requests — the "Run" action is a scripted demo. That keeps it safe to host
publicly while it acquires customers via SEO and product-led try-before-you-buy.

## Stack

- **Next.js 14** (App Router, static export–friendly) + **TypeScript**
- **Tailwind CSS** with the QuantumProxies brand palette (sampled from the banner)
- **Framer Motion** for the animations and page transitions
- **lucide-react** icons

## Getting started

```bash
cd tools
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (all pages prerender to static HTML)
npm start
```

## Structure

```
app/
  page.tsx                 Hub — hero + filterable tool grid + CTA
  dataset-builder/         Flagship: source → fields → volume/geo → live price
  tools/[slug]/            Generic playground, one page per collector/scraper
components/                UI, motion primitives, playground, CTA band
lib/
  tools.ts                 Registry that drives the hub + every tool page
  datasets.ts              Dataset Builder sources, fields, sample rows, pricing
  site.ts                  Brand + funnel config (all CTAs point here)
```

## Adding a tool

Append an entry to `tools` in `lib/tools.ts` (icon is a string key resolved via
`components/icons.ts`). The hub card and its `/tools/<slug>` playground are generated
automatically. Ship the most-requested collectors first as demand grows.

## Rebranding the suite

Product name, domain, free-credit amount and every CTA URL live in `lib/site.ts`.
Change them in one place (e.g. to rename the suite) and the whole app follows.

## Pricing model

The Dataset Builder uses the market rate of **$2.50 / 1,000 records** ($250 / 100K),
with refresh-cadence discounts (bi-annual −25%, quarterly −50%, monthly −80%),
matching how incumbents price ready-made datasets. Numbers live in `lib/datasets.ts`.

> Demos use sample data. Use responsibly — public data only.
