# Enterprise page (`/enterprise`)

Standalone, dependency-free draft of the enterprise pricing page for quantumproxies.io.
Open `index.html` in a browser to preview. It is written in the site's visual language
(black background, Montserrat, violet `#7c3aed` → cyan `#22d3ee` gradient) so it can be
ported into the React app as a route with minimal restyling.

Today `https://quantumproxies.io/enterprise` falls through to the homepage; this page is
meant to replace that.

## Why an enterprise page

- **The lead-gen target is teams already on Bright Data / Oxylabs / Decodo.** They are
  used to a "contact sales" motion and to volume tiers. A page that speaks that language
  (SLA, DPA, invoicing, named engineer, dedicated pools) is what gets past procurement.
- **Price anchor.** Competitors' $2.50/GB floor sits behind a $2,000–$2,500/month
  commitment. Our 1 TB tier undercuts that floor at $1.90 premium / $0.70 Basic and the
  page says so with a comparison table sourced from the existing pricing index.
- **Three products, one balance.** Proxies, SERP/Scraper APIs and the 74 collectors are
  all billed from the same balance, so a proxy commitment can discount API usage. This is
  a differentiator the current pricing page doesn't surface.
- **Concrete numbers convert better than "custom".** Every tier shows per-unit rates and a
  "from $X/month" figure. The estimator turns sliders into a dollar amount and a savings
  percentage against pay-as-you-go.

## Proposed tiers (to validate against margin)

Names continue the physics theme of the existing plans (Photon, Quark, Neutrino, Boson,
Core, Scale → **Fusion, Collider, Singularity**).

### Proxy bandwidth (monthly committed volume)

| Tier | Commit | Premium /GB | Basic /GB | Datacenter /GB | Mobile /GB | From /month |
|---|---|---|---|---|---|---|
| List (100 GB) | — | $2.50 | $1.00 | $0.50 | $2.50 | — |
| Fusion | 1 TB | $1.90 | $0.70 | $0.40 | $2.10 | $700 (Basic) / $1,900 (Premium) |
| Collider | 5 TB | $1.65 | $0.60 | $0.32 | $1.90 | $3,000 / $8,250 |
| Singularity | 20 TB+ | $1.40 | $0.50 | $0.25 | $1.70 | $10,000+ |

Reference points: the current 500 GB "Scale" plan is $1,100 ($2.20/GB), so $1.90 at 1 TB
is a continuation of the existing curve. Bright Data and Oxylabs bottom out at $2.50/GB;
Webshare reaches $1.40/GB on multi-TB subscriptions; DataImpulse advertises $0.50/GB at
volume. Singularity Basic at $0.50 matches the cheapest competitor floor; Singularity
Premium at $1.40 matches Webshare's floor while staying on the premium pool.

### Web Data APIs (SERP + Extract + AI extraction), monthly committed requests

| Tier | Commit | Discount on credits | Concurrency | Batch size |
|---|---|---|---|---|
| Fusion | 5M requests | 20% | 200 | 5,000 URLs |
| Collider | 25M requests | 35% | 1,000 | 50,000 URLs |
| Singularity | 100M+ requests | 50% | unlimited (fair use) | unlimited |

Expressed as a discount because the per-request credit price is set in the app, not on
the marketing site. Replace with absolute per-1,000-request prices once confirmed.

### Datasets & ready-made scraper APIs (per delivered record)

| Tier | Commit | Discount | Custom collectors | Delivery |
|---|---|---|---|---|
| Fusion | 10M records | 25% | — | webhook, S3, GCS |
| Collider | 50M records | 40% | 2 built & maintained | + BigQuery, Snowflake, Postgres, Parquet |
| Singularity | 250M+ records | 55% | unlimited (fair use) | + backfills, change-data feeds, licensing |

List prices per delivered record run $0.0002 (keywords) to $0.005 (LinkedIn profiles).
The "from $X" figures on the page use the Amazon product rate ($0.001) as the blended
example.

### Cross-product perks by tier

- **Fusion:** rollover of unused volume for one month, sub-accounts, priority support.
- **Collider:** + dedicated residential sub-pool, 99.9% SLA with credits, named engineer
  on shared Slack/Telegram, 30% off API credits, net-30 invoicing, DPA.
- **Singularity:** + dedicated gateway endpoints / IP ranges, custom rotation & geo
  policies, 50% off API credits, quarterly capacity planning, 12-month price lock.

## Things to confirm before publishing

1. **Margin at Singularity Basic ($0.50/GB) and Datacenter ($0.25/GB).** These are
   competitor-floor prices; make sure the pool cost supports them at 20 TB+.
2. **SLA credits, DPA and net-30.** The page promises them on Collider and up. If legal
   isn't ready, move those bullets to Singularity or soften the wording.
3. **Custom collectors.** "2 built and maintained" on Data Collider assumes engineering
   capacity. Adjust the count or make it "on request".
4. **API credit price.** Swap the percentage discounts for absolute per-1k prices once the
   list price is fixed; the estimator currently excludes the API track for that reason.
5. **Rollover.** One-month rollover of unused committed volume is stated on the page and in
   the FAQ; confirm billing can do it.

All numbers live in one place in `index.html`: the `PRICING` object at the top of the
inline script drives the estimator, and the plan cards carry the same figures in markup.
Change both when repricing.

## Porting into the React app

- Add a `/enterprise` route and a nav entry (header "Enterprise" link next to Pricing, and
  the footer "Special Solutions" link could point here or be merged).
- Hook the quote form to the real contact endpoint. The draft falls back to a pre-filled
  `mailto:support@quantumproxies.io`; replace the `submit` handler in the inline script.
  Keep the `plan` and `spend` fields: they are the qualification data sales needs.
- Keep the JSON-LD (`BreadcrumbList`, `Service` with offers, `FAQPage`) and the meta tags;
  they follow the pattern already used on the product pages.
- Add the page to the SEO prerender script so no-JS crawlers get the content, and to
  `llms.txt`.
- i18n: copy is English only. The `it` locale is the obvious first translation given the
  target market.
- Track the CTA clicks (`Get a volume quote`, plan buttons, estimator CTA) in PostHog the
  same way the pricing page does.
