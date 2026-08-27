import Link from "next/link";
import { Logo } from "./Logo";
import { site } from "@/lib/site";
import { tools } from "@/lib/tools";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-slate-400">
              {site.tagline} Every tool runs on QuantumProxies&rsquo; residential
              network across 200+ countries.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white">Tools</h4>
            <ul className="mt-4 space-y-2.5">
              {tools.slice(0, 6).map((t) => (
                <li key={t.slug}>
                  <Link
                    href={t.slug === "dataset-builder" ? "/dataset-builder" : `/tools/${t.slug}`}
                    className="text-sm text-slate-400 transition hover:text-azure-400"
                  >
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white">Product</h4>
            <ul className="mt-4 space-y-2.5">
              <li><a href={site.urls.scraperApi} className="text-sm text-slate-400 transition hover:text-azure-400">Scraper API</a></li>
              <li><a href={site.urls.serpApi} className="text-sm text-slate-400 transition hover:text-azure-400">SERP API</a></li>
              <li><a href={site.urls.pricing} className="text-sm text-slate-400 transition hover:text-azure-400">Pricing</a></li>
              <li><a href={site.urls.register} className="text-sm text-slate-400 transition hover:text-azure-400">Start free</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} QuantumProxies. Demos use sample data.</p>
          <p>
            Use responsibly — public data only.{" "}
            <a href={site.urls.home} className="text-slate-400 hover:text-azure-400">
              {site.domain}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
