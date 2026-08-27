# QuanticData

The web-data tools suite for [QuantumProxies](https://quantumproxies.io). Three surfaces,
one funnel to **5,000 free credits**:

1. **Free tools** (`/free-tools`) — genuinely free, 100%-client-side utilities built to
   earn citations & backlinks: proxy format converter, user-agent generator, cURL-to-code,
   Google UULE generator, JSON⇄CSV converter, robots.txt tester. No account, no backend,
   nothing leaves the browser.
2. **Live playgrounds** (`/tools/<slug>`) — one per collector/scraper; real output shape on
   **sample data**, gated to registration after a couple of demo runs.
3. **Dataset Builder** (`/dataset-builder`) — flagship visual builder with live pricing.

No API keys are ever exposed and the playgrounds make no live external requests (the "Run"
is a scripted demo), so the whole app is safe to host publicly while it acquires customers
via SEO and product-led try-before-you-buy.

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

## Adding a playground

Append an entry to `tools` in `lib/tools.ts` (icon is a string key resolved via
`components/icons.ts`). The hub card and its `/tools/<slug>` playground are generated
automatically. Ship the most-requested collectors first as demand grows.

## Adding a free tool

1. Add metadata to `freeTools` in `lib/freetools.ts` (slug, name, icon key, tagline,
   description, SEO keywords).
2. Build the interactive component in `components/freetools/<Name>.tsx` (client, using the
   shared `ui.tsx` primitives and `CopyButton`). Keep it 100% client-side.
3. Register it by slug in `components/freetools/registry.tsx`.

The `/free-tools` index, the `/free-tools/<slug>` page, the home showcase and the footer
all pick it up automatically.

## Rebranding the suite

Product name, domain, free-credit amount and every CTA URL live in `lib/site.ts`.
Change them in one place (e.g. to rename the suite) and the whole app follows.

## Pricing model

The Dataset Builder uses the market rate of **$2.50 / 1,000 records** ($250 / 100K),
with refresh-cadence discounts (bi-annual −25%, quarterly −50%, monthly −80%),
matching how incumbents price ready-made datasets. Numbers live in `lib/datasets.ts`.

> Demos use sample data. Use responsibly — public data only.
