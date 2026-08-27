import type { IconKey } from "@/components/icons";

/**
 * Free, 100%-client-side utilities. No API key, no backend, no external
 * calls — pure browser tools built to earn citations & backlinks from the
 * scraping / SEO crowd, each funnelling to QuantumProxies.
 *
 * Metadata only. The interactive component for each slug lives in
 * components/freetools/ and is wired in components/freetools/registry.tsx.
 */
export interface FreeTool {
  slug: string;
  name: string;
  icon: IconKey;
  tagline: string;
  description: string;
  /** SEO keyword cluster this tool targets. */
  keywords: string[];
}

export const freeTools: FreeTool[] = [
  {
    slug: "proxy-format-converter",
    name: "Proxy Format Converter",
    icon: "shuffle",
    tagline: "Convert proxy lists between every format instantly.",
    description:
      "Paste proxies in any format — ip:port, ip:port:user:pass, user:pass@ip:port — and convert the whole list to URL, cURL, Python or JSON in one click. Runs entirely in your browser.",
    keywords: ["proxy format converter", "ip port to url", "proxy list converter"],
  },
  {
    slug: "user-agent-generator",
    name: "User-Agent Generator",
    icon: "bot",
    tagline: "Generate realistic, up-to-date user-agent strings.",
    description:
      "Build a list of realistic browser user-agents by platform and browser — Chrome, Firefox, Safari and Edge across Windows, macOS, Android and iOS. Copy one or a whole batch.",
    keywords: ["user agent generator", "random user agent", "user agent list for scraping"],
  },
  {
    slug: "curl-converter",
    name: "cURL to Code Converter",
    icon: "terminal",
    tagline: "Turn a cURL command into Python, Node or PHP.",
    description:
      "Paste a cURL command and get ready-to-run request code — Python requests, Node fetch or PHP cURL — including headers, body and proxy flags. Perfect for turning a copied request into a scraper.",
    keywords: ["curl to python", "curl converter", "curl to javascript fetch"],
  },
  {
    slug: "uule-generator",
    name: "Google UULE Generator",
    icon: "mapPin",
    tagline: "Encode any location into a Google uule parameter.",
    description:
      "Generate the uule= parameter Google uses for geo-located search. Enter a canonical location and get the encoded string to append to a search URL for accurate local SERPs.",
    keywords: ["uule generator", "google uule", "local serp location parameter"],
  },
  {
    slug: "json-csv-converter",
    name: "JSON ⇄ CSV Converter",
    icon: "braces",
    tagline: "Convert scraped JSON to CSV and back, in-browser.",
    description:
      "Paste a JSON array of objects to get clean CSV, or paste CSV to get JSON. Handles nested values, custom delimiters and quoting — all locally, nothing leaves your browser.",
    keywords: ["json to csv", "csv to json", "convert scraped data"],
  },
  {
    slug: "robots-tester",
    name: "Robots.txt Tester",
    icon: "shield",
    tagline: "Check whether a URL is allowed by robots.txt.",
    description:
      "Paste a site's robots.txt, a path and a user-agent to see whether crawling is allowed or disallowed, and which rule decides it. A quick way to scrape politely and stay compliant.",
    keywords: ["robots.txt tester", "robots.txt checker", "is scraping allowed"],
  },
];

export function getFreeTool(slug: string): FreeTool | undefined {
  return freeTools.find((t) => t.slug === slug);
}

export function freeToolSlugs(): string[] {
  return freeTools.map((t) => t.slug);
}
