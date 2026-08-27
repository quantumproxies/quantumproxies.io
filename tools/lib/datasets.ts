import type { IconKey } from "@/components/icons";

export interface DatasetField {
  key: string;
  label: string;
  /** Included by default in the builder. */
  default?: boolean;
}

export interface DatasetSource {
  id: string;
  name: string;
  icon: IconKey;
  /** Advertised inventory, for social proof. */
  inventory: string;
  blurb: string;
  fields: DatasetField[];
  /** Sample rows rendered in the live preview (keys match field keys). */
  sample: Record<string, string>[];
}

export const PRICE_PER_1K = 2.5; // USD per 1,000 records (market rate)

export const RECORD_TIERS = [10_000, 100_000, 500_000, 1_000_000, 5_000_000];

export interface RefreshOption {
  id: string;
  label: string;
  /** Discount multiplier applied to base price (1 = no discount). */
  factor: number;
  note: string;
}

export const REFRESH_OPTIONS: RefreshOption[] = [
  { id: "once", label: "One-time", factor: 1, note: "Single snapshot" },
  { id: "biannual", label: "Bi-annual", factor: 0.75, note: "Refreshed 2×/year · 25% off" },
  { id: "quarterly", label: "Quarterly", factor: 0.5, note: "Refreshed 4×/year · 50% off" },
  { id: "monthly", label: "Monthly", factor: 0.2, note: "Refreshed monthly · 80% off" },
];

export const EXPORT_FORMATS = ["JSON", "CSV", "XLSX", "Parquet"] as const;

export const datasetSources: DatasetSource[] = [
  {
    id: "amazon",
    name: "Amazon Products",
    icon: "shoppingCart",
    inventory: "1.5B+ records",
    blurb: "Products, prices, ratings & stock across marketplaces.",
    fields: [
      { key: "title", label: "Title", default: true },
      { key: "price", label: "Price", default: true },
      { key: "rating", label: "Rating", default: true },
      { key: "reviews", label: "Reviews", default: true },
      { key: "brand", label: "Brand" },
      { key: "asin", label: "ASIN" },
      { key: "seller", label: "Buy-box seller" },
      { key: "in_stock", label: "In stock" },
    ],
    sample: [
      { title: "Aurora NC Headphones", price: "$199.99", rating: "4.5", reviews: "8,241", brand: "Aurora", asin: "B0CX23V2ZK", seller: "Aurora Audio", in_stock: "Yes" },
      { title: "Nimbus Mechanical Keyboard", price: "$89.00", rating: "4.7", reviews: "3,910", brand: "Nimbus", asin: "B0BQ7Y1L2P", seller: "Nimbus", in_stock: "Yes" },
      { title: "Vertex 4K Webcam", price: "$64.50", rating: "4.3", reviews: "1,204", brand: "Vertex", asin: "B0C9F3M8QD", seller: "Vertex Direct", in_stock: "No" },
    ],
  },
  {
    id: "maps",
    name: "Google Maps Places",
    icon: "mapPin",
    inventory: "298M+ records",
    blurb: "Local businesses with ratings, contacts & reviews.",
    fields: [
      { key: "name", label: "Name", default: true },
      { key: "category", label: "Category", default: true },
      { key: "rating", label: "Rating", default: true },
      { key: "reviews", label: "Reviews", default: true },
      { key: "phone", label: "Phone" },
      { key: "address", label: "Address" },
      { key: "website", label: "Website" },
    ],
    sample: [
      { name: "Bayview Dental", category: "Dentist", rating: "4.8", reviews: "512", phone: "+1 305-555-0142", address: "120 Ocean Dr, Miami", website: "bayviewdental.com" },
      { name: "Coral Smile Studio", category: "Dentist", rating: "4.6", reviews: "318", phone: "+1 305-555-0177", address: "88 Biscayne Blvd", website: "coralsmile.com" },
      { name: "Sunrise Orthodontics", category: "Orthodontist", rating: "4.9", reviews: "740", phone: "+1 305-555-0190", address: "12 Palm Ave", website: "sunriseortho.com" },
    ],
  },
  {
    id: "jobs",
    name: "Job Postings",
    icon: "briefcase",
    inventory: "124M+ records",
    blurb: "Live postings from Indeed, LinkedIn & job boards.",
    fields: [
      { key: "title", label: "Title", default: true },
      { key: "company", label: "Company", default: true },
      { key: "location", label: "Location", default: true },
      { key: "salary", label: "Salary", default: true },
      { key: "remote", label: "Remote" },
      { key: "posted", label: "Posted" },
    ],
    sample: [
      { title: "Senior Software Engineer", company: "Northwind", location: "Austin, TX", salary: "$160k–$190k", remote: "Yes", posted: "2d ago" },
      { title: "Data Analyst", company: "BrightLabs", location: "Remote (US)", salary: "$95k–$120k", remote: "Yes", posted: "5d ago" },
      { title: "Product Manager", company: "Helio", location: "New York, NY", salary: "$140k–$170k", remote: "Hybrid", posted: "1d ago" },
    ],
  },
  {
    id: "realestate",
    name: "Real Estate Listings",
    icon: "home",
    inventory: "80M+ records",
    blurb: "For-sale & rental listings with price and specs.",
    fields: [
      { key: "address", label: "Address", default: true },
      { key: "price", label: "Price", default: true },
      { key: "beds", label: "Beds", default: true },
      { key: "baths", label: "Baths", default: true },
      { key: "sqft", label: "Sq ft" },
      { key: "type", label: "Type" },
    ],
    sample: [
      { address: "24 Larch St, Denver, CO", price: "$540,000", beds: "3", baths: "2", sqft: "1,820", type: "Single-family" },
      { address: "1200 Pine Ave #4B", price: "$2,300/mo", beds: "2", baths: "1", sqft: "960", type: "Rental" },
      { address: "88 Grove Ln, Boulder, CO", price: "$775,000", beds: "4", baths: "3", sqft: "2,540", type: "Single-family" },
    ],
  },
  {
    id: "reviews",
    name: "Product & Place Reviews",
    icon: "star",
    inventory: "42M+ records",
    blurb: "Reviews from Amazon, Trustpilot, Yelp & Tripadvisor.",
    fields: [
      { key: "subject", label: "Subject", default: true },
      { key: "rating", label: "Rating", default: true },
      { key: "author", label: "Author", default: true },
      { key: "text", label: "Review text", default: true },
      { key: "date", label: "Date" },
      { key: "verified", label: "Verified" },
    ],
    sample: [
      { subject: "Aurora Headphones", rating: "5", author: "M. Torres", text: "Best noise cancelling under $200.", date: "2026-08-10", verified: "Yes" },
      { subject: "Coral Smile Studio", rating: "4", author: "J. Kim", text: "Friendly staff, short wait.", date: "2026-08-08", verified: "Yes" },
      { subject: "Nimbus Keyboard", rating: "5", author: "A. Rossi", text: "Crisp switches, great value.", date: "2026-08-02", verified: "No" },
    ],
  },
  {
    id: "news",
    name: "News & Media",
    icon: "newspaper",
    inventory: "200M+ records",
    blurb: "Articles & headlines for brand and media monitoring.",
    fields: [
      { key: "headline", label: "Headline", default: true },
      { key: "source", label: "Source", default: true },
      { key: "published", label: "Published", default: true },
      { key: "url", label: "URL", default: true },
      { key: "sentiment", label: "Sentiment" },
    ],
    sample: [
      { headline: "Retail prices dip as demand cools", source: "Wire Daily", published: "2026-08-27", url: "wiredaily.com/retail", sentiment: "Neutral" },
      { headline: "New residential proxy rules proposed", source: "TechBeat", published: "2026-08-26", url: "techbeat.io/proxy", sentiment: "Negative" },
      { headline: "E-commerce margins rebound in Q3", source: "MarketLine", published: "2026-08-25", url: "marketline.com/q3", sentiment: "Positive" },
    ],
  },
];

export interface Estimate {
  records: number;
  base: number;
  total: number;
  perRecord: number;
  saved: number;
}

/** Compute the price estimate for the current builder selection. */
export function estimate(records: number, refreshFactor: number): Estimate {
  const base = (records / 1000) * PRICE_PER_1K;
  const total = base * refreshFactor;
  return {
    records,
    base,
    total,
    perRecord: total / records,
    saved: base - total,
  };
}

export function getSource(id: string): DatasetSource {
  return datasetSources.find((s) => s.id === id) ?? datasetSources[0];
}
