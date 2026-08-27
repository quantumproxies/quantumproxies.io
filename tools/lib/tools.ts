import type { IconKey } from "@/components/icons";

export type ToolCategory =
  | "Datasets"
  | "Scrapers"
  | "SERP & Maps"
  | "Monitoring"
  | "AI";

export interface ToolField {
  key: string;
  label: string;
}

export interface Tool {
  slug: string;
  name: string;
  category: ToolCategory;
  icon: IconKey;
  tagline: string;
  description: string;
  /** Featured on the hub grid / flagship. */
  featured?: boolean;
  /** The input the playground asks for. */
  input: {
    label: string;
    placeholder: string;
    sample: string;
    kind?: "url" | "text";
  };
  /** Endpoint shown in the request preview. */
  endpoint: string;
  /** Compact cURL-style request preview. */
  request: string;
  /** Sample structured response rendered in the live preview. */
  response: unknown;
  /** Bullet highlights shown on the tool page. */
  highlights: string[];
}

export const tools: Tool[] = [
  {
    slug: "dataset-builder",
    name: "Dataset Builder",
    category: "Datasets",
    icon: "database",
    featured: true,
    tagline: "Point, filter, export. Ready-made web data at $2.50 / 1K records.",
    description:
      "Assemble a fresh dataset visually — pick a source, choose fields, apply geo & category filters, and get a live cost estimate before you export to JSON, CSV or Parquet.",
    input: {
      label: "Source",
      placeholder: "amazon.com/best-sellers",
      sample: "amazon.com/best-sellers/electronics",
    },
    endpoint: "POST https://api.quantumproxies.io/v1/datasets",
    request: `curl -X POST https://api.quantumproxies.io/v1/datasets \\
  -H "Authorization: Bearer $QP_KEY" \\
  -d '{ "source": "amazon:products", "filters": { "country": "US" } }'`,
    response: { snapshot_id: "ds_9f2a", records: 100000, format: "json", price_usd: 250 },
    highlights: [
      "12+ ready sources: Amazon, Google Maps, Jobs, Real Estate & more",
      "Filter by geo, category & timeframe — pay only for what you keep",
      "Export to JSON, CSV, XLSX, Parquet or stream to S3 / Snowflake",
    ],
  },
  {
    slug: "scraper-api",
    name: "Universal Scraper API",
    category: "Scrapers",
    icon: "globe",
    featured: true,
    tagline: "Any URL to clean markdown or JSON with one POST.",
    description:
      "Send a URL, get back rendered, anti-bot-cleared content as markdown or structured JSON. Headless rendering, retries and proxy rotation happen server-side.",
    input: {
      label: "Target URL",
      placeholder: "https://example.com/product/123",
      sample: "https://news.ycombinator.com",
      kind: "url",
    },
    endpoint: "POST https://api.quantumproxies.io/v1/scrape",
    request: `curl -X POST https://api.quantumproxies.io/v1/scrape \\
  -H "Authorization: Bearer $QP_KEY" \\
  -d '{ "url": "https://news.ycombinator.com", "format": "markdown", "render": true }'`,
    response: {
      url: "https://news.ycombinator.com",
      status: 200,
      format: "markdown",
      title: "Hacker News",
      content: "# Hacker News\n\n1. Show HN: We built...\n2. Ask HN: How do you...",
      meta: { rendered: true, proxy_country: "US", ms: 812 },
    },
    highlights: [
      "JavaScript rendering & automatic anti-bot bypass",
      "Markdown, HTML or structured JSON output",
      "Automatic retries with residential IP rotation",
    ],
  },
  {
    slug: "serp-api",
    name: "SERP API",
    category: "SERP & Maps",
    icon: "search",
    featured: true,
    tagline: "Google & Bing results as structured JSON.",
    description:
      "Query any search engine and receive organic ranks, snippets, ads and localized results as clean JSON — no CAPTCHAs, no parsing.",
    input: {
      label: "Search query",
      placeholder: "best running shoes",
      sample: "best wireless earbuds",
    },
    endpoint: "GET https://api.quantumproxies.io/v1/serp",
    request: `curl "https://api.quantumproxies.io/v1/serp?q=best+wireless+earbuds&gl=us&hl=en" \\
  -H "Authorization: Bearer $QP_KEY"`,
    response: {
      query: "best wireless earbuds",
      location: "United States",
      organic: [
        { rank: 1, title: "10 Best Wireless Earbuds (2026)", url: "https://example.com/best", snippet: "Our top picks after 60 hours of testing..." },
        { rank: 2, title: "Wireless Earbuds Buying Guide", url: "https://review.example/guide", snippet: "Everything to know before you buy..." },
      ],
      related: ["best budget earbuds", "earbuds for running"],
    },
    highlights: [
      "Organic ranks, ads, People Also Ask & related searches",
      "City-level localization via uule",
      "Google, Bing, DuckDuckGo & Yandex",
    ],
  },
  {
    slug: "google-maps",
    name: "Google Maps Collector",
    category: "SERP & Maps",
    icon: "mapPin",
    tagline: "Local pack, places & reviews to JSON.",
    description:
      "Scrape the local pack, place details, ratings and reviews for any query and location — perfect for lead-gen and local SEO.",
    input: {
      label: "Query · location",
      placeholder: "coffee shops in Austin, TX",
      sample: "dentists in Miami, FL",
    },
    endpoint: "GET https://api.quantumproxies.io/v1/maps",
    request: `curl "https://api.quantumproxies.io/v1/maps?q=dentists&near=Miami,FL" \\
  -H "Authorization: Bearer $QP_KEY"`,
    response: {
      query: "dentists in Miami, FL",
      places: [
        { name: "Bayview Dental", rating: 4.8, reviews: 512, phone: "+1 305-555-0142", address: "120 Ocean Dr" },
        { name: "Coral Smile Studio", rating: 4.6, reviews: 318, phone: "+1 305-555-0177", address: "88 Biscayne Blvd" },
      ],
    },
    highlights: [
      "Place details: rating, reviews, phone, hours, website",
      "Local pack ranking by keyword & location",
      "Bulk export for lead lists",
    ],
  },
  {
    slug: "amazon-product",
    name: "Amazon Product Collector",
    category: "Scrapers",
    icon: "shoppingCart",
    tagline: "ASIN or URL to full product JSON.",
    description:
      "Turn any Amazon product page into structured JSON — title, price, rating, stock, variations and buy-box seller — with geo-true pricing.",
    input: {
      label: "ASIN or product URL",
      placeholder: "B0CX23V2ZK",
      sample: "B0CX23V2ZK",
    },
    endpoint: "GET https://api.quantumproxies.io/v1/amazon/product",
    request: `curl "https://api.quantumproxies.io/v1/amazon/product?asin=B0CX23V2ZK&country=us" \\
  -H "Authorization: Bearer $QP_KEY"`,
    response: {
      asin: "B0CX23V2ZK",
      title: "Aurora Wireless Noise-Cancelling Headphones",
      price: { current: 199.99, list: 249.99, currency: "USD" },
      rating: 4.5,
      reviews: 8241,
      in_stock: true,
      buybox_seller: "Aurora Audio",
    },
    highlights: [
      "Geo-true pricing from 200+ countries",
      "Price, rating, stock, variations & buy-box",
      "Also: Walmart, eBay, Etsy & AliExpress",
    ],
  },
  {
    slug: "price-monitor",
    name: "Price Monitor",
    category: "Monitoring",
    icon: "lineChart",
    featured: true,
    tagline: "Track any product price and get alerts when it drops.",
    description:
      "Watch prices across retailers, keep a full history, and trigger a webhook or email the moment a price crosses your threshold. The engine behind repricing & arbitrage.",
    input: {
      label: "Product URL",
      placeholder: "https://www.amazon.com/dp/B0CX23V2ZK",
      sample: "https://www.amazon.com/dp/B0CX23V2ZK",
      kind: "url",
    },
    endpoint: "POST https://api.quantumproxies.io/v1/monitor/price",
    request: `curl -X POST https://api.quantumproxies.io/v1/monitor/price \\
  -H "Authorization: Bearer $QP_KEY" \\
  -d '{ "url": "https://www.amazon.com/dp/B0CX23V2ZK", "notify_below": 180 }'`,
    response: {
      product: "Aurora Wireless Headphones",
      current: 199.99,
      lowest_30d: 179.99,
      history: [229.99, 219.99, 199.99, 189.99, 199.99],
      alert: { active: true, notify_below: 180 },
    },
    highlights: [
      "Full price history per product & retailer",
      "Webhook / email alerts on threshold crossing",
      "Cross-retailer margin & arbitrage signals",
    ],
  },
  {
    slug: "change-monitor",
    name: "Website Change Monitor",
    category: "Monitoring",
    icon: "bellRing",
    tagline: "Diff any page and get notified on change.",
    description:
      "Snapshot any page on a schedule and get a clean diff plus an alert whenever the content changes — content, price, stock or availability.",
    input: {
      label: "Page URL",
      placeholder: "https://example.com/pricing",
      sample: "https://example.com/pricing",
      kind: "url",
    },
    endpoint: "POST https://api.quantumproxies.io/v1/monitor/change",
    request: `curl -X POST https://api.quantumproxies.io/v1/monitor/change \\
  -H "Authorization: Bearer $QP_KEY" \\
  -d '{ "url": "https://example.com/pricing", "selector": ".plan-price", "every": "1h" }'`,
    response: {
      url: "https://example.com/pricing",
      changed: true,
      diff: [{ field: "Pro plan", from: "$49/mo", to: "$59/mo" }],
      checked_at: "2026-08-27T14:02:00Z",
    },
    highlights: [
      "CSS-selector or full-page monitoring",
      "Schedule from 1 minute to daily",
      "Slack, webhook & email alerts",
    ],
  },
  {
    slug: "ai-extract",
    name: "AI Extract",
    category: "AI",
    icon: "sparkles",
    tagline: "Describe a schema, get structured data — no selectors.",
    description:
      "Give a URL and a JSON schema; the AI extractor returns clean, typed fields without you writing a single CSS selector. Ideal for feeding agents and RAG pipelines.",
    input: {
      label: "URL to extract from",
      placeholder: "https://example.com/job/123",
      sample: "https://example.com/job/senior-engineer",
      kind: "url",
    },
    endpoint: "POST https://api.quantumproxies.io/v1/ai/extract",
    request: `curl -X POST https://api.quantumproxies.io/v1/ai/extract \\
  -H "Authorization: Bearer $QP_KEY" \\
  -d '{ "url": "https://example.com/job/senior-engineer",
        "schema": { "title": "string", "salary": "string", "remote": "boolean" } }'`,
    response: {
      title: "Senior Software Engineer",
      salary: "$160,000 – $190,000",
      remote: true,
      location: "Remote (US)",
      posted: "2026-08-20",
    },
    highlights: [
      "Schema-based extraction, zero selectors",
      "Typed, validated JSON output",
      "RAG-ready markdown for LLMs",
    ],
  },
  {
    slug: "screenshot-api",
    name: "Screenshot API",
    category: "Scrapers",
    icon: "camera",
    tagline: "Pixel-perfect full-page screenshots at scale.",
    description:
      "Capture any page as a full-height PNG from a residential IP in any country — great for visual monitoring, previews and evidence.",
    input: {
      label: "URL to capture",
      placeholder: "https://example.com",
      sample: "https://example.com",
      kind: "url",
    },
    endpoint: "GET https://api.quantumproxies.io/v1/screenshot",
    request: `curl "https://api.quantumproxies.io/v1/screenshot?url=https://example.com&full_page=true&country=de" \\
  -H "Authorization: Bearer $QP_KEY" -o shot.png`,
    response: {
      url: "https://example.com",
      image: "shot.png",
      width: 1440,
      height: 3820,
      full_page: true,
      proxy_country: "DE",
    },
    highlights: [
      "Full-page or viewport capture",
      "Geo-located rendering from 200+ countries",
      "PNG, JPEG or PDF output",
    ],
  },
];

export const categories: ToolCategory[] = [
  "Datasets",
  "Scrapers",
  "SERP & Maps",
  "Monitoring",
  "AI",
];

export function getTool(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}

export function toolSlugs(): string[] {
  return tools.filter((t) => t.slug !== "dataset-builder").map((t) => t.slug);
}
