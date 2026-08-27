/**
 * Central brand + funnel configuration.
 *
 * QuanticData is the free-tools / web-data suite; it funnels to the parent
 * product, QuantumProxies, whose registration grants the free credits.
 * Change names/URLs here and the whole app follows.
 */

const UTM = "utm_source=quanticdata&utm_medium=tools&utm_campaign=free_credits";

export const site = {
  name: "QuanticData",
  parent: "QuantumProxies",
  domain: "quantumproxies.io",
  tagline: "Free web-data tools, powered by 90M+ residential IPs.",
  freeCredits: "5,000",
  urls: {
    home: `https://quantumproxies.io/?${UTM}`,
    register: `https://quantumproxies.io/register?${UTM}`,
    pricing: `https://quantumproxies.io/pricing?${UTM}`,
    dashboard: `https://quantumproxies.io/dashboard?${UTM}`,
    scraperApi: `https://quantumproxies.io/scraper-api?${UTM}`,
    serpApi: `https://quantumproxies.io/serp-api?${UTM}`,
    aiScraping: `https://quantumproxies.io/ai-web-scraping-service/?${UTM}`,
    docs: `https://quantumproxies.io/?${UTM}`,
  },
} as const;

/** Primary registration CTA copy, reused across tool pages. */
export const registerCta = {
  label: "Start free — 5,000 credits",
  href: site.urls.register,
  sub: "No credit card required",
} as const;
